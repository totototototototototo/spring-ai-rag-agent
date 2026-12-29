package com.lumera.rag.documents;

import com.lumera.rag.documents.api.DocumentInfo;
import com.lumera.rag.documents.api.SearchResult;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.ai.vectorstore.SimpleVectorStore;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.mock.web.MockMultipartFile;

import java.nio.charset.StandardCharsets;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class DocumentServiceTest {

    private DocumentService documentService;

    @BeforeEach
    void setUp() {
        LocalEmbeddingModel embeddingModel = new LocalEmbeddingModel();
        VectorStore vectorStore = SimpleVectorStore.builder(embeddingModel).build();
        documentService = new DocumentService(vectorStore);
    }

    @Test
    void uploadsSearchesAndDeletesTextDocument() {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "notes.txt",
                "text/plain",
                "Spring AI est un framework pour construire des applications d’IA avec Spring Boot."
                        .getBytes(StandardCharsets.UTF_8)
        );

        DocumentInfo info = documentService.upload(file);
        List<SearchResult> results = documentService.search("Spring AI framework", 5);

        assertThat(info.chunks()).isEqualTo(1);
        assertThat(results).isNotEmpty();
        assertThat(results.getFirst().filename()).isEqualTo("notes.txt");
        assertThat(results.getFirst().content()).contains("Spring AI");

        documentService.delete(info.id());

        assertThat(documentService.list()).isEmpty();
        assertThat(documentService.search("Spring AI", 5)).isEmpty();
    }

    @Test
    void rejectsUnsupportedFileType() {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "image.png",
                "image/png",
                new byte[]{1, 2, 3}
        );

        assertThatThrownBy(() -> documentService.upload(file))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Unsupported file type");
    }
}
