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
}
