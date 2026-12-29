/**
 * Bounded context « Documents ».
 * Gestion du cycle de vie des documents : upload, extraction de texte,
 * chunking, embeddings, recherche vectorielle (pgvector).
 * <p>
 * Frontière de module prévue pour une future extraction en microservice
 * « documents-service ».
 */
@NullMarked
package com.lumera.rag.documents;

import org.jspecify.annotations.NullMarked;
