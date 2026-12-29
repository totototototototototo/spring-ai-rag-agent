package com.lumera.rag.api;

import jakarta.validation.constraints.NotBlank;

public record SearchDocumentsRequest(
        @NotBlank(message = "query is required") String query,
        int limit
) {
}
