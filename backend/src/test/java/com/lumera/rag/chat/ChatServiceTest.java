package com.lumera.rag.chat;

import com.lumera.rag.chat.api.ChatRequest;
import com.lumera.rag.chat.api.ChatResponse;
import com.lumera.rag.documents.api.DocumentInfo;
import com.lumera.rag.documents.DocumentService;
import com.lumera.rag.documents.LocalEmbeddingModel;
import tools.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.ai.vectorstore.SimpleVectorStore;
import org.springframework.mock.web.MockMultipartFile;

import java.nio.charset.StandardCharsets;

import static org.assertj.core.api.Assertions.assertThat;

class ChatServiceTest {

    @Test
    void localChatReturnsRetrievedPassages() {
        DocumentService documentService = new DocumentService(
                SimpleVectorStore.builder(new LocalEmbeddingModel()).build()
        );
        DocumentInfo info = documentService.upload(new MockMultipartFile(
                "file",
                "guide.txt",
                "text/plain",
                "Angular est un framework JavaScript pour créer des interfaces utilisateur."
                        .getBytes(StandardCharsets.UTF_8)
        ));
        ChatService chatService = new ChatService(
                documentService,
                new DocumentSearchTool(documentService, new ObjectMapper()),
                null,
                false
        );

        ChatResponse response = chatService.chat(new ChatRequest("Quel framework pour le front ?"));

        assertThat(info.id()).isNotBlank();
        assertThat(response.answer()).contains("Mode local");
        assertThat(response.answer()).contains("Angular");
        assertThat(response.sources()).isNotEmpty();
    }
}
