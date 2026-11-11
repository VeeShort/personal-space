import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
  private readonly isAuthorizedSig = signal(false);

  readonly isAuthorized = this.isAuthorizedSig.asReadonly();

  login(): void {
    this.isAuthorizedSig.set(true);
  }

  logout(): void {
    this.isAuthorizedSig.set(false);
  }
}
