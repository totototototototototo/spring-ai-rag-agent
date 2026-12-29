/**
 * Bounded context « Chat ».
 * Conversation RAG : orchestration de la recherche documents + génération
 * de réponse (LLM en streaming SSE ou mode local extractif).
 * <p>
 * Frontière de module prévue pour une future extraction en microservice
 * « chat-service ».
 */
package com.lumera.rag.chat;
