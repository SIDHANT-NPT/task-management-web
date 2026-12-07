import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AppointmentRoutingModule } from './appointment-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DoctorsComponent } from './doctors/doctors.component';
import { BookComponent } from './book/book.component';
import { AppointmentsComponent } from './appointments/appointments.component';
import { ProfileComponent } from './profile/profile.component';
import { NavbarComponent } from './navbar/navbar.component';
import { VisitComponent } from './visit/visit.component';


@NgModule({
  declarations: [
    DashboardComponent,
    DoctorsComponent,
    BookComponent,
    AppointmentsComponent,
    ProfileComponent,
    NavbarComponent,
    VisitComponent
  ],
  imports: [
    CommonModule,
    AppointmentRoutingModule
  ]
})
export class AppointmentModule { }
