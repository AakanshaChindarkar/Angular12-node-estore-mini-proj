import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DashboardAdminComponent } from './components/dashboard-admin/dashboard-admin.component';
// import { AdminGuard } from './guards/admin.guard';
// import { UserGuard } from './guards/user.guard';
import { DashboardUserComponent } from './components/dashboard-user/dashboard-user.component';

// const routes: Routes = [
//   { path: '', redirectTo: '/login', pathMatch: 'full' },
//   { path: 'login', component: LoginComponent },
//   { path: 'register', component: RegisterComponent },
//   { path: 'dashboard', component: DashboardAdminComponent },
// ];
const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardAdminComponent }, // admin
  { path: 'user-dashboard', component: DashboardUserComponent }, // normal user
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
