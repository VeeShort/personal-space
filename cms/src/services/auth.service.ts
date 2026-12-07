import { inject, Service, signal } from '@angular/core';
import { AuthApiService } from './api/auth-api.service';
import { firstValueFrom } from 'rxjs';

@Service()
export class AuthService {
  isAuthorized = signal(false);

  private readonly apiService = inject(AuthApiService);
  private initialization?: Promise<void>;

  login(): void {
    this.isAuthorized.set(true);
  }

  logout(): void {
    this.isAuthorized.set(false);
  }

  initialize(): Promise<void> {
    return this.initialization ??= this.restoreSession();
  }

  async restoreSession(): Promise<void> {
    try {
      await firstValueFrom(this.apiService.me());

      this.isAuthorized.set(true);
    } catch {
      this.isAuthorized.set(false);
    }
  }
}
