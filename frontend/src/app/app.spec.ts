import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { App } from './app';
import { RagApiService } from './rag-api.service';

describe('App', () => {
  const api = jasmine.createSpyObj<RagApiService>('RagApiService', [
    'listDocuments',
    'uploadDocument',
    'deleteDocument',
    'chat'
  ]);

  beforeEach(async () => {
    api.listDocuments.and.returnValue(of([]));
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: RagApiService, useValue: api }]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the application title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Lumera RAG');
  });
});
