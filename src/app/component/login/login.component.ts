import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit{

  form!: FormGroup
  submitForm: boolean = false;

  constructor(private router: Router) {

  }

  ngOnInit(): void {
    this.form = new FormGroup({
      email: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required])
    })
  }


  submit(): void {
    if(this.form.invalid) this.submitForm = true;

    if(this.form.valid) {
      this.router.navigate(["/task"])
    }
  }


  controlInvalid(ctrName: string): boolean {
    return (this.form.controls[ctrName].invalid && this.form.controls[ctrName].touched) 
    || (this.form.controls[ctrName].invalid && this.submitForm) ;
  }
}
