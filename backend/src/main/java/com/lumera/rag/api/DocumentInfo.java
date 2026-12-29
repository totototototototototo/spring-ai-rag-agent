package com.lumera.rag.api;

import java.time.Instant;

public record DocumentInfo(
        String id,
        String filename,
        int chunks,
        long size,
        Instant uploadedAt
) {
}
