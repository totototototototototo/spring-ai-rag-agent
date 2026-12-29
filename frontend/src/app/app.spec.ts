import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { of } from 'rxjs';
import { App } from './app';
import { RagApiService } from './rag-api.service';
import { AuthService } from './auth.service';

describe('App', () => {
  const api = jasmine.createSpyObj<RagApiService>('RagApiService', [
    'listDocuments',
    'uploadDocument',
    'deleteDocument',
    'chat',
    'adminStats',
    'adminMe'
  ]);

  const authMock = {
    authenticated: signal(true),
    username: signal('dev'),
    isAdmin: signal(false),
    login: () => {},
    logout: () => {}
  };

  beforeEach(async () => {
    api.listDocuments.and.returnValue(of([]));
    api.adminStats.and.returnValue(of({ documentsCount: 0, version: '0.1.0' }));
    api.adminMe.and.returnValue(of({ username: 'admin', roles: ['ADMIN'], authenticated: true }));
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        { provide: RagApiService, useValue: api },
        { provide: AuthService, useValue: authMock }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the brand', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand-text strong')?.textContent).toContain('Lumera');
  });
});
