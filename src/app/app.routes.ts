import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { AccountComponent } from './account/account.component';
import { HistoryComponent } from './history/history.component';
import { EventsComponent } from './events/events.component';
import { ChildComponent } from './child/child.component';
import { PaymentsComponent } from './payments/payments.component';
import { AttendancesComponent } from './attendances/attendances.component';
import { ActivitiesComponent } from './activities/activities.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, data: { animation: 'LoginPage' } },
  { path: 'register', component: RegisterComponent, data: { animation: 'RegisterPage' } },
  { path: 'account', component: AccountComponent, data: { animation: 'AccountPage' } }, // Remplace 'parent-profile'
  { path: 'history', component: HistoryComponent, data: { animation: 'HistoryPage' } },
  { path: 'events', component: EventsComponent, data: { animation: 'EventsPage' } },
  { path: 'child/:id', component: ChildComponent, data: { animation: 'ChildPage' } },
  { path: 'payments', component: PaymentsComponent, data: { animation: 'PaymentsPage' } },
  { path: 'attendances', component: AttendancesComponent, data: { animation: 'AttendancesPage' } },
  { path: 'activities', component: ActivitiesComponent, data: { animation: 'ActivitiesPage' } },
  { path: '', redirectTo: 'account', pathMatch: 'full' }
];