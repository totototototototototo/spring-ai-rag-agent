package com.lumera.rag.chat;

import com.lumera.rag.chat.api.ChatRequest;
import com.lumera.rag.chat.api.ChatResponse;
import com.lumera.rag.chat.api.ChatStreamEvent;
import com.lumera.rag.documents.api.SearchResult;
import com.lumera.rag.documents.DocumentService;
import org.jspecify.annotations.Nullable;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Service
public class ChatService {

    private static final int STREAM_CHUNK_SIZE = 24;

    private final DocumentService documentService;
    @Nullable
    private final ChatClient chatClient;
    private final boolean aiEnabled;

    public ChatService(
            DocumentService documentService,
            DocumentSearchTool documentSearchTool,
            @Nullable ChatModel chatModel,
            @Value("${app.ai.enabled:false}") boolean aiEnabled
    ) {
        this.documentService = documentService;
        this.aiEnabled = aiEnabled;
        this.chatClient = aiEnabled
                ? ChatClient.builder(Objects.requireNonNull(chatModel, "chatModel requis quand AI activé"))
                        .defaultSystem("Tu es un assistant RAG. Réponds en français à partir des documents disponibles. "
                                + "Utilise l’outil search_documents pour retrouver les passages pertinents. "
                                + "Si la réponse est introuvable, dis-le clairement.")
                        .defaultTools(documentSearchTool)
                        .build()
                : null;
    }

    public ChatResponse chat(ChatRequest request) {
        List<SearchResult> sources = documentService.search(request.message(), 4);
        ChatClient client = this.chatClient;
        if (client == null) {
            return new ChatResponse(localAnswer(sources), sources);
        }
        try {
            String answer = client.prompt()
                    .user(request.message())
                    .call()
                    .content();
            if (answer == null) {
                answer = localAnswer(sources);
            }
            return new ChatResponse(answer, sources);
        } catch (RuntimeException e) {
            return new ChatResponse(localAnswer(sources), sources);
        }
    }

    /**
     * Flux SSE du chat : émet les sources détectées, puis les deltas de la
     * réponse (LLM stream ou answer local chunké), puis un événement done.
     */
    public Flux<ChatStreamEvent> streamChat(ChatRequest request) {
        List<SearchResult> sources = documentService.search(request.message(), 4);
        Flux<ChatStreamEvent> sourcesFlux = Flux.just(ChatStreamEvent.sources(sources));

        ChatClient client = this.chatClient;
        Flux<ChatStreamEvent> answerFlux;
        if (client == null) {
            answerFlux = Flux.fromIterable(chunk(localAnswer(sources), STREAM_CHUNK_SIZE))
                    .map(ChatStreamEvent::delta);
        } else {
            answerFlux = client.prompt()
                    .user(request.message())
                    .stream()
                    .content()
                    .map(ChatStreamEvent::delta)
                    .onErrorResume(e -> Flux.just(ChatStreamEvent.error(
                            e.getMessage() != null ? e.getMessage() : "Erreur du modèle")));
        }

        return Flux.concat(sourcesFlux, answerFlux, Flux.just(ChatStreamEvent.done()));
    }

    private List<String> chunk(String value, int size) {
        List<String> chunks = new ArrayList<>();
        for (int i = 0; i < value.length(); i += size) {
            chunks.add(value.substring(i, Math.min(i + size, value.length())));
        }
        return chunks;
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
