package com.lumera.rag.documents;

import com.lumera.rag.documents.api.DocumentInfo;
import com.lumera.rag.documents.api.SearchResult;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class DocumentService {

    private static final int CHUNK_SIZE = 1000;
    private static final int CHUNK_OVERLAP = 200;

    private final VectorStore vectorStore;
    private final Map<String, DocumentInfo> documents = new ConcurrentHashMap<>();
    private final Map<String, List<String>> chunkIds = new ConcurrentHashMap<>();

    public DocumentService(VectorStore vectorStore) {
        this.vectorStore = vectorStore;
    }

    public DocumentInfo upload(MultipartFile file) {
        String filename = Optional.ofNullable(file.getOriginalFilename()).orElse("document");
        try {
            String text = extractText(file, filename);
            if (text.isBlank()) {
                throw new IllegalArgumentException("The document contains no extractable text");
            }
            String documentId = UUID.randomUUID().toString();
            List<String> chunks = splitText(text);
            List<Document> springDocuments = new ArrayList<>();
            List<String> ids = new ArrayList<>();
            for (int i = 0; i < chunks.size(); i++) {
                String chunkId = documentId + ":" + i;
                ids.add(chunkId);
                Map<String, Object> metadata = new HashMap<>();
                metadata.put("documentId", documentId);
                metadata.put("filename", filename);
                metadata.put("chunkIndex", i);
                springDocuments.add(Document.builder()
                        .id(chunkId)
                        .text(chunks.get(i))
                        .metadata(metadata)
                        .build());
            }
            vectorStore.add(springDocuments);
            DocumentInfo info = new DocumentInfo(
                    documentId,
                    filename,
                    chunks.size(),
                    file.getSize(),
                    Instant.now()
            );
            documents.put(documentId, info);
            chunkIds.put(documentId, ids);
            return info;
        } catch (IOException e) {
            throw new IllegalArgumentException("Unable to read the document", e);
        }
    }

    public List<DocumentInfo> list() {
        return documents.values().stream()
                .sorted(Comparator.comparing(DocumentInfo::uploadedAt))
                .toList();
    }

    public void delete(String documentId) {
        DocumentInfo removed = documents.remove(documentId);
        if (removed == null) {
            throw new NoSuchElementException("Document not found: " + documentId);
        }
        List<String> ids = chunkIds.remove(documentId);
        if (ids != null && !ids.isEmpty()) {
            vectorStore.delete(ids);
        }
    }

    public List<SearchResult> search(String query, int limit) {
        int topK = limit <= 0 ? 5 : Math.min(limit, 20);
        return vectorStore.similaritySearch(SearchRequest.builder()
                        .query(query)
                        .topK(topK)
                        .similarityThresholdAll()
                        .build())
                .stream()
                .map(this::toSearchResult)
                .toList();
    }

    private SearchResult toSearchResult(Document document) {
        Map<String, Object> metadata = document.getMetadata();
        Object chunkIndexObj = metadata.get("chunkIndex");
        int chunkIndex = chunkIndexObj instanceof Number number ? number.intValue() : 0;
        String text = document.getText();
        return new SearchResult(
                String.valueOf(metadata.get("documentId")),
                String.valueOf(metadata.get("filename")),
                chunkIndex,
                text != null ? text : "",
                document.getScore() == null ? 0.0 : document.getScore()
        );
    }

    private String extractText(MultipartFile file, String filename) throws IOException {
        String lowerCaseFilename = filename.toLowerCase(Locale.ROOT);
        if (lowerCaseFilename.endsWith(".pdf")) {
            try (PDDocument document = Loader.loadPDF(file.getBytes())) {
                return new PDFTextStripper().getText(document);
            }
        }
        if (lowerCaseFilename.endsWith(".txt")
                || lowerCaseFilename.endsWith(".md")
                || lowerCaseFilename.endsWith(".text")) {
            return new String(file.getBytes(), StandardCharsets.UTF_8);
        }
        throw new IllegalArgumentException("Unsupported file type. Use PDF, TXT or MD");
    }

    private List<String> splitText(String text) {
        List<String> chunks = new ArrayList<>();
        int start = 0;
        while (start < text.length()) {
            int end = Math.min(start + CHUNK_SIZE, text.length());
            if (end < text.length()) {
                int lastSpace = text.lastIndexOf(' ', end);
                if (lastSpace > start + CHUNK_SIZE / 2) {
                    end = lastSpace;
                }
            }
            String chunk = text.substring(start, end).trim();
            if (!chunk.isEmpty()) {
                chunks.add(chunk);
            }
            if (end >= text.length()) {
                break;
            }
            start = Math.max(0, end - CHUNK_OVERLAP);
        }
        return chunks;
    }
}
