import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TaskDashboardComponent } from './component/task/task-dashboard/task-dashboard.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { LoginComponent } from './component/login/login.component';
import { PageNotFountComponent } from './component/page-not-fount/page-not-fount.component';
import { HomeComponent } from './component/home/home.component';
import { DashboardTableComponent } from './component/task/dashboard-table/dashboard-table.component';

@NgModule({
  declarations: [
    AppComponent,
    TaskDashboardComponent,
    DashboardTableComponent,
    LoginComponent,
    PageNotFountComponent,
    HomeComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    
    FormsModule,
    ReactiveFormsModule,

    HttpClientModule
  ],
  providers: [
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
