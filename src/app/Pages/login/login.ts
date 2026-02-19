import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginCard } from "../login-card/login-card";

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, LoginCard],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
loginForm! : FormGroup;

  constructor(private _fb : FormBuilder) {

  }
  ngOnInit(): void {
    this.loginForm = this._fb.group({

      email : ['',[Validators.required,Validators.email,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
      password : ['',[Validators.required,Validators.minLength(6)]],
    })
    // console.log(this.mobiles);
    
  }

  //   get mobiles(): FormArray {
  //   // console.log(this.RegisterationForm.get('mobile'));

  //   return this.loginForm.get('mobile') as FormArray;
  // }

  //   createMobileControl() {
  //   return this._fb.control('', [
  //     Validators.required,
  //     Validators.pattern(/^01[0-2,5]{1}[0-9]{8}$/) 
  //   ]);
  // }

  //  addMobileToForm() {
  //   this.mobiles.push(this.createMobileControl());
  //  }

  //   removeMobileFromForm(index: number) {
  //     if (this.mobiles.length > 1) {
  //   this.mobiles.removeAt(index);
  //   }
  // }

  submit(): void {
    if (this.loginForm.valid) {
      console.log(this.loginForm.value);
      this.openProfile();
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  ressetForm(): void {
    this.loginForm.reset();
  }



  showProfile = false;

openProfile() {
  this.showProfile = true;
}

closeProfile() {
  this.showProfile = false;
}
}
