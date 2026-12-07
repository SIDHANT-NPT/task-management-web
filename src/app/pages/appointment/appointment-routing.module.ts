import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProfileComponent } from './profile/profile.component';
import { DoctorsComponent } from './doctors/doctors.component';
import { BookComponent } from './book/book.component';
import { AppointmentsComponent } from './appointments/appointments.component';
import { VisitComponent } from './visit/visit.component';

const routes: Routes = [
  {
    path: '',
    component: NavbarComponent,
    children: [
      {
        path: "",
        component: DashboardComponent
      }, 
      {
        path: 'profile',
        component: ProfileComponent
      },
      {
        path: 'doctor',
        component: DoctorsComponent
      },
      {
        path: 'book',
        component: BookComponent
      },
      {
        path: 'appointment',
        component: AppointmentsComponent
      },
       {
        path: 'visit',
        component: VisitComponent
      }
    ]
  }, 
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AppointmentRoutingModule { }
