import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SessionService } from '../../service/session.service';
import { AlertService } from '../../service/alert.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit{

  form!: FormGroup
  submitForm: boolean = false;
  signUpFormShow: boolean = false;

  constructor(
    private router: Router,
    private sessionService: SessionService,
    private alertService: AlertService
  ) {

  }

  ngOnInit(): void {
    this.form = new FormGroup({
      user_email: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required])
    })
  }


  signInAndUpUser(flag: number): void {
    if(this.form.invalid) this.submitForm = true;

    if(this.form.valid) {
      const url = flag === 1 ? 'signIn' : 'signUp'
       this.sessionService.login(this.form.value, url).subscribe(response => {
          console.log(response);
          if(response.token != null) {
             this.router.navigate(['/task'])
           } else {               
             this.alertService.showAlert(response.msg, response.errorIcon).then(value => {});
           }
      })
    } 
  }


  controlInvalid(ctrName: string): boolean {
    return (this.form.controls[ctrName].invalid && this.form.controls[ctrName].touched) 
    || (this.form.controls[ctrName].invalid && this.submitForm) ;
  }

 addSignUpControls(): void {
  this.signUpFormShow = !this.signUpFormShow;
  if(this.signUpFormShow === true) {
    this.form.addControl("user_name", new FormControl(null, [Validators.required]));
  } else {
    this.form.removeControl('user_name');
  }
  this.form.updateValueAndValidity();
 } 


 signUpForm(): void {

 }
}
