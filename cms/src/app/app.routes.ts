import { Routes } from '@angular/router';
import { LoginPage } from '../pages/login/login.page';
import { DashboardPage } from '../pages/dashboard/dashboard.page';
import { authGuard } from '../guards/auth.guard';

export const route = {
  Dashboard: 'dashboard',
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
  }, {
    path: '',
    redirectTo: route.Dashboard,
    pathMatch: 'full',
  }
];
