import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface DocumentInfo {
  id: string;
  filename: string;
  chunks: number;
  size: number;
  uploadedAt: string;
}

export interface SearchResult {
  documentId: string;
  filename: string;
  chunkIndex: number;
  content: string;
  score: number;
}

export interface ChatResponse {
  answer: string;
  sources: SearchResult[];
}

export type ChatStreamEventType = 'sources' | 'delta' | 'done' | 'error';

export interface ChatStreamEvent {
  type: ChatStreamEventType | string;
  sources?: SearchResult[] | null;
  delta?: string | null;
}

export interface AdminStats {
  documentsCount: number;
  version: string;
}

export interface AdminMe {
  username: string;
  roles: string[];
  authenticated: boolean;
}

@Injectable({ providedIn: 'root' })
export class RagApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  listDocuments(): Observable<DocumentInfo[]> {
    return this.http.get<DocumentInfo[]>(`${this.baseUrl}/documents`);
  }

  uploadDocument(file: File): Observable<DocumentInfo> {
    const body = new FormData();
    body.append('file', file);
    return this.http.post<DocumentInfo>(`${this.baseUrl}/documents`, body);
  }

  deleteDocument(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/documents/${id}`);
  }

  chat(message: string): Observable<ChatResponse> {
    return this.http.post<ChatResponse>(`${this.baseUrl}/chat`, { message });
  }

  adminStats(): Observable<AdminStats> {
    return this.http.get<AdminStats>(`${this.baseUrl}/admin/stats`);
  }

  adminMe(): Observable<AdminMe> {
    return this.http.get<AdminMe>(`${this.baseUrl}/admin/me`);
  }

  /**
   * Chat en streaming SSE via fetch (endpoint POST). Yield les événements
   * sources / delta / done / error au fur et à mesure de la réception.
   */
  async *streamChat(message: string): AsyncGenerator<ChatStreamEvent> {
    const response = await fetch(`${this.baseUrl}/chat/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
      body: JSON.stringify({ message })
    });
    if (!response.ok || !response.body) {
      throw new Error(`Erreur stream HTTP ${response.status}`);
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      buffer += decoder.decode(value, { stream: true });
      let boundary = buffer.indexOf('\n\n');
      while (boundary >= 0) {
        const rawEvent = buffer.slice(0, boundary);
        buffer = buffer.slice(boundary + 2);
        const event = this.parseSseEvent(rawEvent);
        if (event) {
          yield event;
        }
        boundary = buffer.indexOf('\n\n');
      }
    }
  }

  private parseSseEvent(raw: string): ChatStreamEvent | null {
    let data = '';
    for (const line of raw.split('\n')) {
      if (line.startsWith('data:')) {
        data += line.slice(5).trim();
      }
    }
    if (!data) {
      return null;
    }
    try {
      return JSON.parse(data) as ChatStreamEvent;
    } catch {
      return null;
    }
  }
}
