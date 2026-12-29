package com.lumera.rag.administration.api;

/**
 * Statistiques globales exposées par le module administration.
 */
public record AdminStatsResponse(
        long documentsCount,
        String version
) {
}
