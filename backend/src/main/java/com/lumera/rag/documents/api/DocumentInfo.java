package com.lumera.rag.documents.api;

import java.time.Instant;

public record DocumentInfo(
        String id,
        String filename,
        int chunks,
        long size,
        Instant uploadedAt
) {
}
