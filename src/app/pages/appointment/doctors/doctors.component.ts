import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SessionService } from '../../../service/session.service';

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

  constructor(private sessionService: SessionService) {

  }

  ngOnInit(): void {
    this.form = new FormGroup({
      doctor_name: new FormControl(null, [Validators.required]),
      specialty: new FormControl(null, [Validators.required]),
      experience: new FormControl(null, [Validators.required]),
      fee: new FormControl(null, [Validators.required]),
      mobile_number: new FormControl(null, [Validators.required])
    })
  }


  addNewDoctor(): void {
    if(this.form.invalid) this.submitForm = true;

    if(this.form.valid) {
      this.sessionService.add(this.form.value, "helthcare/AddNewDoctor").subscribe({
        next: (response) => {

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
