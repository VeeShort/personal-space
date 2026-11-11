import { Routes } from '@angular/router';
import { LoginPage } from '../pages/login/login.page';
import { DashboardPage } from '../pages/dashboard/dashboard.page';
import { authGuard } from '../guards/auth.guard';
import { GuestbookPage } from '../pages/guestbook/guestbook.page';

export const route = {
  Dashboard: 'dashboard',
  Guestbook: 'guestbook',
  Login: 'login',
};

export const routes: Routes = [
  {
    path: route.Login,
    component: LoginPage,
  },
  {
    path: route.Dashboard,
    component: DashboardPage,
    canActivate: [authGuard],
  },
  {
    path: route.Guestbook,
    component: GuestbookPage,
    canActivate: [authGuard],
  },
  {
    path: '',
    redirectTo: route.Dashboard,
    pathMatch: 'full',
  }
];
