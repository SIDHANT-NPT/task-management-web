import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './component/login/login.component';
import { TaskDashboardComponent } from './component/task/task-dashboard/task-dashboard.component';
import { PageNotFountComponent } from './component/page-not-fount/page-not-fount.component';
import { authChildGuard } from './guard/auth-child.guard';
import { HomeComponent } from './component/home/home.component';

const routes: Routes = [
  {path: "", redirectTo: "login", pathMatch: "full"},
  {
    path: "login",
    component: LoginComponent,
  },

  {
    path: "",
    component: HomeComponent,
    canActivate: [authChildGuard],
     children: [
      {
        path: "task", 
        component: TaskDashboardComponent
      }, 
      {
        path: "helthcare",
        loadChildren: () => import('./pages/appointment/appointment.module').then(m => m.AppointmentModule)
      }
    ]
  }

  // {
  //   path: "**", 
  //   component: PageNotFountComponent
  // }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
