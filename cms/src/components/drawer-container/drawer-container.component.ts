import { Component, computed, inject } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterOutlet } from '@angular/router';
import { SidenavComponent } from '../sidenav/sidenav.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-drawer-container',
  templateUrl: 'drawer-container.component.html',
  styleUrl: 'drawer-container.component.scss',
  imports: [
    RouterOutlet,
    MatSidenavModule,
    SidenavComponent,
  ],
})
export class DrawerContainerComponent {
  private readonly authService = inject(AuthService);

  readonly isAuthorized = computed(() => this.authService.isAuthorized());
}
