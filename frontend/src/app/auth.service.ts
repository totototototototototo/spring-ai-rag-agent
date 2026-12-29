import { Injectable, inject, signal } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly oauth = inject(OAuthService);

  readonly authenticated = signal(false);
  readonly username = signal('');
  readonly isAdmin = signal(false);

  constructor() {
    this.configure();
  }

  private configure(): void {
    const keycloak = environment.keycloak;
    if (!keycloak?.issuer) {
      // SSO non configuré : mode dev sans authentification
      this.authenticated.set(true);
      this.username.set('dev');
      return;
    }
    this.oauth.configure({
      issuer: keycloak.issuer,
      redirectUri: window.location.origin,
      clientId: keycloak.clientId,
      responseType: 'code',
      scope: 'openid profile email roles',
      showDebugInformation: false
    });
    this.oauth.events.subscribe(() => this.syncState());
    this.oauth.loadDiscoveryDocumentAndTryLogin().then(() => {
      if (this.oauth.hasValidAccessToken()) {
        this.syncState();
      } else {
        this.authenticated.set(false);
      }
    }).catch(() => {
      // Keycloak injoignable : repli en mode dev pour ne pas bloquer l'app
      this.authenticated.set(true);
      this.username.set('dev');
    });
  }

  login(): void {
    this.oauth.initLoginFlow();
  }

  logout(): void {
    this.oauth.logOut();
    this.authenticated.set(false);
  }

  getAccessToken(): string | null {
    return this.oauth.getAccessToken() ?? null;
  }

  private syncState(): void {
    const claims = this.oauth.getIdentityClaims() as Record<string, unknown> | null;
    this.authenticated.set(this.oauth.hasValidAccessToken());
    this.username.set((claims?.['preferred_username'] as string) ?? '');
    const roles = (claims?.['realm_access'] as { roles?: string[] } | undefined)?.roles ?? [];
    this.isAdmin.set(roles.includes('admin'));
  }
}
