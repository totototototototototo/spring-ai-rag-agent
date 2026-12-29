package com.lumera.rag.chat.api;

import com.lumera.rag.documents.api.SearchResult;

import java.util.List;

/**
 * Événement émis par le flux SSE de chat.
 * Types : sources, delta, done, error.
 */
public record ChatStreamEvent(
        Type type,
        List<SearchResult> sources,
        String delta
) {
    public enum Type {
        SOURCES, DELTA, DONE, ERROR
    }

    public static ChatStreamEvent sources(List<SearchResult> sources) {
        return new ChatStreamEvent(Type.SOURCES, sources, null);
    }

    public static ChatStreamEvent delta(String delta) {
        return new ChatStreamEvent(Type.DELTA, null, delta);
    }

    public static ChatStreamEvent done() {
        return new ChatStreamEvent(Type.DONE, null, null);
    }

    public static ChatStreamEvent error(String message) {
        return new ChatStreamEvent(Type.ERROR, null, message);
    }
}
