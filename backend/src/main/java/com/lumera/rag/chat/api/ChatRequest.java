package com.lumera.rag.chat.api;

import jakarta.validation.constraints.NotBlank;

public record ChatRequest(
        @NotBlank(message = "message is required") String message
) {
}
