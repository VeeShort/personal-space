import { Component, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { MatFormFieldModule } from '@angular/material/form-field';

interface LoginData {
  username: string;
  password: string;
}

@Component({
  selector: 'app-login-page',
  templateUrl: 'login.page.html',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    FormField
  ],
})
export class LoginPage {
  loginModel = signal<LoginData>({
    username: '',
    password: '',
  });

  loginForm = form(this.loginModel);

  onSubmit(): void {

  }
}
