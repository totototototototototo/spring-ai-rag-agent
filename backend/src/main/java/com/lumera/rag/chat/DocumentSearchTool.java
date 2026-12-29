package com.lumera.rag.chat;

import com.lumera.rag.documents.DocumentService;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.ObjectMapper;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

@Component
public class DocumentSearchTool {

    private final DocumentService documentService;
    private final ObjectMapper objectMapper;

    public DocumentSearchTool(DocumentService documentService, ObjectMapper objectMapper) {
        this.documentService = documentService;
        this.objectMapper = objectMapper;
    }

    @Tool(name = "search_documents", description = "Search the uploaded documents for passages relevant to a question")
    public String search(@ToolParam(description = "The search query") String query) {
        try {
            return objectMapper.writeValueAsString(documentService.search(query, 5));
        } catch (JacksonException e) {
            return "[]";
        }
    }
}
