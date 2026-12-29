package com.lumera.rag.administration.api;

import java.util.List;

/**
 * Identité de l'utilisateur courant (issu du JWT Keycloak quand la sécurité
 * est activée, sinon identité locale de développement).
 */
public record AdminMeResponse(
        String username,
        List<String> roles,
        boolean authenticated
) {
}
