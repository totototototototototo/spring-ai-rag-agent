package com.lumera.rag.chat;

import com.lumera.rag.api.ChatRequest;
import com.lumera.rag.api.ChatResponse;
import com.lumera.rag.api.SearchResult;
import com.lumera.rag.document.DocumentService;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChatService {

    private final DocumentService documentService;
    private final ChatClient chatClient;
    private final boolean aiEnabled;

    public ChatService(
            DocumentService documentService,
            DocumentSearchTool documentSearchTool,
            ChatModel chatModel,
            @Value("${app.ai.enabled:false}") boolean aiEnabled
    ) {
        this.documentService = documentService;
        this.aiEnabled = aiEnabled;
        this.chatClient = aiEnabled ? ChatClient.builder(chatModel)
                .defaultSystem("Tu es un assistant RAG. Réponds en français à partir des documents disponibles. "
                        + "Utilise l’outil search_documents pour retrouver les passages pertinents. "
                        + "Si la réponse est introuvable, dis-le clairement.")
                .defaultTools(documentSearchTool)
                .build() : null;
    }

    public ChatResponse chat(ChatRequest request) {
        List<SearchResult> sources = documentService.search(request.message(), 4);
        if (!aiEnabled) {
            return new ChatResponse(localAnswer(sources), sources);
        }
        try {
            String answer = chatClient.prompt()
                    .user(request.message())
                    .call()
                    .content();
            return new ChatResponse(answer, sources);
        } catch (RuntimeException e) {
            return new ChatResponse(localAnswer(sources), sources);
        }
    }

    private String localAnswer(List<SearchResult> sources) {
        if (sources.isEmpty()) {
            return "Aucun document pertinent n’a été trouvé. Ajoute un document PDF, TXT ou MD pour poser des questions dessus.";
        }
        StringBuilder answer = new StringBuilder("Mode local sans LLM. Passages les plus pertinents :\n");
        sources.stream().limit(3).forEach(source -> answer.append("\n[")
                .append(source.filename())
                .append("]\n")
                .append(truncate(source.content(), 600))
                .append('\n'));
        return answer.toString();
    }

    private String truncate(String value, int maxLength) {
        if (value.length() <= maxLength) {
            return value;
        }
        return value.substring(0, maxLength) + "…";
    }
}
