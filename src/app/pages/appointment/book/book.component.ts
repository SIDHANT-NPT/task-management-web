import { Component, OnInit } from '@angular/core';
import { SessionService } from '../../../service/session.service';

@Component({
  selector: 'app-book',
  standalone: false,
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss'
})
export class BookComponent implements OnInit{
  selectedBtnTab: number = 1;
  doctorsList: any;
  selectedDoctorId: number = -1;
  selectedDoctor: any;

  constructor(private sessionService: SessionService) {

  }

  ngOnInit(): void {
    this.getDoctorsList();
  }

    getDoctorsList(): void {
      this.sessionService.list(null, "helthcare/doctor-list").subscribe({
        next: (response) => {
          this.doctorsList = response;
        }, 
        error: (err) => {

        }
      })
  }

  onDoctorSelect(doctor: any): void {
    if(doctor) {
       this.selectedDoctorId = doctor._id;
       this.selectedDoctor = doctor;
      
    }
  }

  next(): void {
    if(this.selectedDoctor) {
      (this.selectedBtnTab > 3 || this.selectedBtnTab === 3 )? this.selectedBtnTab = 3 : this.selectedBtnTab += 1;

    
      
      
    }
  }
}
