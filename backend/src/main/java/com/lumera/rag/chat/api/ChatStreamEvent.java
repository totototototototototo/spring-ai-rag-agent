package com.lumera.rag.chat.api;

import com.lumera.rag.documents.api.SearchResult;
import org.jspecify.annotations.Nullable;

import java.util.List;

/**
 * Événement émis par le flux SSE de chat.
 * Types : sources, delta, done, error.
 * Seuls les champs pertinents pour le type sont renseignés ; les autres sont null.
 */
public record ChatStreamEvent(
        Type type,
        @Nullable List<SearchResult> sources,
        @Nullable String delta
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
