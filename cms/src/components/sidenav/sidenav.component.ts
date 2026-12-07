import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { route } from '../../app/app.routes';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { AuthApiService } from '../../services/api/auth-api.service';
import { lastValueFrom } from 'rxjs';
import { AuthService } from '../../services/auth.service';

type NavItem = {
  label: string;
  icon: string;
  path: string;
};

type NavAction = {
  label: string;
  icon: string;
  action: () => void,
};

@Component({
  selector: 'app-sidenav',
  templateUrl: 'sidenav.component.html',
  styleUrl: 'sidenav.component.scss',
  imports: [
    MatListModule,
    MatIconModule,
    MatButtonModule,
  ]
})
export class SidenavComponent {
  private readonly router = inject(Router);
  private readonly authApiService = inject(AuthApiService);
  private readonly authService = inject(AuthService);

  readonly list: NavItem[] = [
    {
      label: 'Dashboard',
      icon: 'dashboard',
      path: route.Dashboard,
    },
    {
      label: 'Photos',
      icon: 'photo',
      path: route.Photos,
    },
    {
      label: 'Guestbook',
      icon: 'book',
      path: route.Guestbook,
    }
  ];

  readonly actions: NavAction[] = [
    {
      label: 'Logout',
      icon: 'logout',
      action: () => this.logout(),
    }
  ];

  navigate(route: string): void {
    void this.router.navigate([route]);
  }

  private logout(): void {
    this.authService.logout();
    void lastValueFrom(this.authApiService.logout());
    void this.router.navigate([route.Login]);
  }
}
