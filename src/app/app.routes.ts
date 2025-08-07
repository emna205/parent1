import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
    data: { animation: 'LoginPage' }
  },
  {
    path: 'register',
    component: RegisterComponent,
    data: { animation: 'RegisterPage' }
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent),
    data: { animation: 'ForgotPasswordPage' }
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./reset-password/reset-password.component').then(m => m.ResetPasswordComponent),
    data: { animation: 'ResetPasswordPage' }
  },
  {
    path: 'account',
    loadComponent: () => import('./account/account.component').then(m => m.AccountComponent),
    data: { animation: 'AccountPage' }
  },
  {
    path: 'history',
    loadComponent: () => import('./history/history.component').then(m => m.HistoryComponent),
    data: { animation: 'HistoryPage' }
  },
  {
    path: 'events',
    loadComponent: () => import('./events/events.component').then(m => m.EventsComponent),
    data: { animation: 'EventsPage' }
  },
  {
    path: 'parent',
    loadComponent: () => import('./parent/parent.component').then(m => m.ParentComponent),
    data: { animation: 'ParentPage' }
  },
  {
    path: 'child/:id',
    loadComponent: () => import('./child/child.component').then(m => m.ChildComponent),
    data: { animation: 'ChildPage' }
  },
  {
    path: '',
    redirectTo: 'account',
    pathMatch: 'full'
  }
];