import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SessionService } from '../../../service/session.service';
import { AlertService } from '../../../service/alert.service';

@Component({
  selector: 'app-doctors',
  standalone: false,
  templateUrl: './doctors.component.html',
  styleUrl: './doctors.component.scss'
})
export class DoctorsComponent  implements OnInit{
 
  isDoctorFormDisplayed: boolean = false;
  form!: FormGroup;
  submitForm: boolean = false;
  doctorsList: any[] = [];

  constructor(
    private sessionService: SessionService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      doctor_name: new FormControl(null, [Validators.required]),
      specialty: new FormControl(null, [Validators.required]),
      experience: new FormControl(null, [Validators.required]),
      fee: new FormControl(null, [Validators.required]),
      mobile_number: new FormControl(null, [Validators.required]),
      email_id: new FormControl(null, [Validators.required])
    });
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

  addNewDoctor(): void {
    if(this.form.invalid) this.submitForm = true;

    if(this.form.valid) {
      this.sessionService.add(this.form.value, "helthcare/AddNewDoctor").subscribe({
        next: (response) => {
          this.alertService.showAlert(response.msg, true);
        }, 
        error: () => {

        }
      })
    }
  }

  inValidControls(name: string): boolean {
    return (this.form.controls['name'].invalid && this.form.controls['name'].touched)
    && (this.form.controls['name'].invalid && this.submitForm)
  }
}
