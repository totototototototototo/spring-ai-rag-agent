package com.lumera.rag.documents.api;


public record SearchResult(
        String documentId,
        String filename,
        int chunkIndex,
        String content,
        double score
) {
}
