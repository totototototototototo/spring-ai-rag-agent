package com.lumera.rag.api;


public record SearchResult(
        String documentId,
        String filename,
        int chunkIndex,
        String content,
        double score
) {
}
