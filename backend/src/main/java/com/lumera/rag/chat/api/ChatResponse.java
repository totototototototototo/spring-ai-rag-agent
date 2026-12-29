package com.lumera.rag.chat.api;

import java.util.List;

public record ChatResponse(
        String answer,
        List<SearchResult> sources
) {
}
