import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { MatFormFieldModule } from '@angular/material/form-field';
import { AuthApiservice, LoginData } from '../../services/api/auth-api.service';
import { lastValueFrom } from 'rxjs';
import { route } from '../../app/app.routes';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-login-page',
  templateUrl: 'login.page.html',
  styleUrl: 'login.page.scss',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    FormField,
    MatButtonModule
  ],
})
export class LoginPage {
  private readonly authApiService = inject(AuthApiservice);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  loginModel = signal<LoginData>({
    username: '',
    password: '',
  });

  loginForm = form(this.loginModel);

  async onSubmit(event: SubmitEvent): Promise<void> {
    event.preventDefault();

    await lastValueFrom(this.authApiService.login(this.loginForm().value()));

    this.authService.login();
    void this.router.navigate([route.Dashboard]);
  }
}
