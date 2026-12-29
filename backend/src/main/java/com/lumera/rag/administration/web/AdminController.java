package com.lumera.rag.administration.web;

import com.lumera.rag.administration.api.AdminMeResponse;
import com.lumera.rag.administration.api.AdminStatsResponse;
import com.lumera.rag.documents.DocumentService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Endpoints d'administration, réservés au rôle ADMIN
 * (règle /api/admin/** de SecurityConfig).
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final DocumentService documentService;
    private final String version;

    public AdminController(DocumentService documentService,
                           @Value("${app.version:0.1.0}") String version) {
        this.documentService = documentService;
        this.version = version;
    }

    @GetMapping("/me")
    public AdminMeResponse me(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return new AdminMeResponse("anonymous", List.of(), false);
        }
        List<String> roles = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .toList();
        return new AdminMeResponse(authentication.getName(), roles, true);
    }

    @GetMapping("/stats")
    public AdminStatsResponse stats() {
        return new AdminStatsResponse(documentService.list().size(), version);
    }
}
