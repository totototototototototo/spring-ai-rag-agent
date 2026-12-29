/**
 * Bounded context « Identity » (préfigurateur).
 * Gestera à terme les utilisateurs, rôles et profils applicatifs.
 * L'authentification SSO est déléguée à Keycloak (OAuth2/OIDC) ; ce module
 * stockera les données applicatives liées aux identités.
 * <p>
 * Frontière de module prévue pour un futur microservice « identity-service ».
 */
@NullMarked
package com.lumera.rag.identity;

import org.jspecify.annotations.NullMarked;
