package com.lumera.rag.chat.api;

import com.lumera.rag.documents.api.SearchResult;

import java.util.List;

public record ChatResponse(
        String answer,
        List<SearchResult> sources
) {
}
