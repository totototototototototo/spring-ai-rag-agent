import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  LsAvatarComponent,
  LsBadgeComponent,
  LsButtonComponent,
  LsCardComponent,
  LsInputComponent
} from '@lumera/design-system';
import { DocumentInfo, RagApiService, SearchResult } from './rag-api.service';
import { Theme, ThemeService } from './theme.service';
import { AuthService } from './auth.service';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  sources: SearchResult[];
  streaming?: boolean;
}

type View = 'chat' | 'documents' | 'admin';

@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    LsAvatarComponent,
    LsBadgeComponent,
    LsButtonComponent,
    LsCardComponent,
    LsInputComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly api = inject(RagApiService);
  protected readonly themeService = inject(ThemeService);
  protected readonly auth = inject(AuthService);

  protected readonly view = signal<View>('chat');
  protected readonly documents = signal<DocumentInfo[]>([]);
  protected readonly messages = signal<ChatMessage[]>([]);
  protected readonly adminStats = signal<{ documentsCount: number; version: string } | null>(null);
  protected readonly adminMe = signal<{ username: string; roles: string[] } | null>(null);

  protected draft = '';
  protected selectedFile: File | null = null;
  protected uploading = false;
  protected chatting = false;
  protected error = '';

  ngOnInit(): void {
    this.loadDocuments();
  }

  setView(view: View): void {
    this.view.set(view);
    this.error = '';
    if (view === 'documents') {
      this.loadDocuments();
    }
    if (view === 'admin') {
      this.loadAdmin();
    }
  }

  get isDark(): boolean {
    return this.themeService.theme() === 'dark';
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }

  loadDocuments(): void {
    this.api.listDocuments().subscribe({
      next: documents => this.documents.set(documents),
      error: error => this.showError(error)
    });
  }

  loadAdmin(): void {
    this.api.adminStats().subscribe({
      next: stats => this.adminStats.set(stats),
      error: () => this.adminStats.set(null)
    });
    this.api.adminMe().subscribe({
      next: me => this.adminMe.set(me),
      error: () => this.adminMe.set(null)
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
      next: () => this.documents.update(documents => documents.filter(d => d.id !== id)),
      error: error => this.showError(error)
    });
  }

  clearChat(): void {
    this.messages.set([]);
    this.error = '';
  }

  askSuggestion(question: string): void {
    this.draft = question;
    void this.sendMessage();
  }

  async sendMessage(): Promise<void> {
    const message = this.draft.trim();
    if (!message || this.chatting) {
      return;
    }
    this.messages.update(messages => [...messages, { role: 'user', content: message, sources: [] }]);
    this.draft = '';
    this.chatting = true;
    this.error = '';

    const assistantIndex = this.messages().length;
    this.messages.update(messages => [
      ...messages,
      { role: 'assistant', content: '', sources: [], streaming: true }
    ]);

    try {
      for await (const event of this.api.streamChat(message)) {
        if (event.type === 'sources' && event.sources) {
          this.patchMessage(assistantIndex, { sources: event.sources });
        } else if (event.type === 'delta' && event.delta) {
          this.appendDelta(assistantIndex, event.delta);
        } else if (event.type === 'error') {
          this.error = event.delta ?? 'Erreur du stream';
        } else if (event.type === 'done') {
          this.patchMessage(assistantIndex, { streaming: false });
        }
      }
    } catch (error) {
      this.error = error instanceof Error ? error.message : 'Erreur réseau';
      this.patchMessage(assistantIndex, { streaming: false });
    } finally {
      this.chatting = false;
      this.patchMessage(assistantIndex, { streaming: false });
    }
  }

  private appendDelta(index: number, delta: string): void {
    this.messages.update(messages =>
      messages.map((m, i) => (i === index ? { ...m, content: m.content + delta } : m))
    );
  }

  private patchMessage(index: number, patch: Partial<ChatMessage>): void {
    this.messages.update(messages =>
      messages.map((m, i) => (i === index ? { ...m, ...patch } : m))
    );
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
