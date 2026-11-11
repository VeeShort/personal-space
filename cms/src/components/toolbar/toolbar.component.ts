import { Component, inject, signal } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AuthService } from '../../services/auth.service';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-toolbar',
  templateUrl: 'toolbar.component.html',
  styleUrl: 'toolbar.component.scss',
  imports: [
    MatToolbarModule,
    MatButtonModule
  ]
})
export class ToolbarComponent {
  readonly authService = inject(AuthService);

  readonly isAuthorized = signal(this.authService.isAuthorized());
}
