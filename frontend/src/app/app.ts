import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DocumentInfo, RagApiService, SearchResult } from './rag-api.service';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  sources: SearchResult[];
}

@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly api = inject(RagApiService);

  protected readonly documents = signal<DocumentInfo[]>([]);
  protected readonly messages = signal<ChatMessage[]>([]);
  protected draft = '';
  protected selectedFile: File | null = null;
  protected uploading = false;
  protected chatting = false;
  protected error = '';

  ngOnInit(): void {
    this.loadDocuments();
  }

  loadDocuments(): void {
    this.api.listDocuments().subscribe({
      next: documents => this.documents.set(documents),
      error: error => this.showError(error)
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] ?? null;
  }

  upload(): void {
    if (!this.selectedFile || this.uploading) {
      return;
    }
    this.uploading = true;
    this.error = '';
    this.api.uploadDocument(this.selectedFile).subscribe({
      next: document => {
        this.documents.update(documents => [...documents, document]);
        this.selectedFile = null;
        this.uploading = false;
      },
      error: error => {
        this.showError(error);
        this.uploading = false;
      }
    });
  }

  deleteDocument(id: string): void {
    this.api.deleteDocument(id).subscribe({
      next: () => this.documents.update(documents => documents.filter(document => document.id !== id)),
      error: error => this.showError(error)
    });
  }

  clearChat(): void {
    this.messages.set([]);
    this.error = '';
  }

  askSuggestion(question: string): void {
    this.draft = question;
    this.sendMessage();
  }

  sendMessage(): void {
    const message = this.draft.trim();
    if (!message || this.chatting) {
      return;
    }
    this.messages.update(messages => [...messages, { role: 'user', content: message, sources: [] }]);
    this.draft = '';
    this.chatting = true;
    this.error = '';
    this.api.chat(message).subscribe({
      next: response => {
        this.messages.update(messages => [
          ...messages,
          { role: 'assistant', content: response.answer, sources: response.sources }
        ]);
        this.chatting = false;
      },
      error: error => {
        this.showError(error);
        this.chatting = false;
      }
    });
  }

  private showError(error: unknown): void {
    if (typeof error === 'object' && error !== null) {
      const httpError = error as { error?: { error?: string }; message?: string };
      this.error = httpError.error?.error ?? httpError.message ?? 'Erreur réseau';
      return;
    }
    this.error = 'Erreur réseau';
  }
}
