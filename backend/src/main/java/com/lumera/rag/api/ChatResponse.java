package com.lumera.rag.api;

import java.util.List;

public record ChatResponse(
        String answer,
        List<SearchResult> sources
) {
}
