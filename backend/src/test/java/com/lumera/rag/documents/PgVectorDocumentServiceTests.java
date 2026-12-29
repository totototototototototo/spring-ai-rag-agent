package com.lumera.rag.documents;

import com.lumera.rag.documents.api.DocumentInfo;
import com.lumera.rag.documents.api.SearchResult;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockMultipartFile;

import java.nio.charset.StandardCharsets;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class PgVectorDocumentServiceTests {

    @Autowired
    private DocumentService documentService;

    @Test
    void uploadsSearchesAndDeletesWithPgVector() {
        DocumentInfo info = documentService.upload(new MockMultipartFile(
                "file",
                "pgvector-guide.txt",
                "text/plain",
                "pgvector stocke les embeddings dans PostgreSQL pour la recherche vectorielle."
                        .getBytes(StandardCharsets.UTF_8)
        ));

        List<SearchResult> results = documentService.search(" embeddings PostgreSQL ", 5);

        assertThat(results).anyMatch(result -> result.documentId().equals(info.id()));

        documentService.delete(info.id());
        assertThat(documentService.list()).noneMatch(document -> document.id().equals(info.id()));
    }
}
