package com.lumera.rag.chat.web;

import com.lumera.rag.chat.api.ChatRequest;
import com.lumera.rag.chat.api.ChatResponse;
import com.lumera.rag.chat.api.ChatStreamEvent;
import com.lumera.rag.chat.ChatService;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.codec.ServerSentEvent;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public ChatResponse chat(@Valid @RequestBody ChatRequest request) {
        return chatService.chat(request);
    }

    @PostMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter stream(@Valid @RequestBody ChatRequest request) {
        SseEmitter emitter = new SseEmitter(0L);
        chatService.streamChat(request).subscribe(
                event -> send(emitter, event),
                emitter::completeWithError,
                emitter::complete
        );
        return emitter;
    }

    private void send(SseEmitter emitter, ChatStreamEvent event) {
        try {
            emitter.send(ServerSentEvent.<ChatStreamEvent>builder(event)
                    .event(event.type().name().toLowerCase())
                    .build());
        } catch (IOException | IllegalStateException e) {
            emitter.completeWithError(e);
        }
    }
}
