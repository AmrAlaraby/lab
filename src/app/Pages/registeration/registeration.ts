import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterCatd } from '../register-catd/register-catd';

@Component({
  selector: 'app-registeration',
  imports: [ReactiveFormsModule,RegisterCatd],
  templateUrl: './registeration.html',
  styleUrl: './registeration.css',
})
export class Registeration implements OnInit {

  RegisterationForm! : FormGroup;
email:string ='email'
  constructor(private _fb : FormBuilder) {
}

  ngOnInit(): void {
    this.RegisterationForm = this._fb.group({
      fullName : ['',[Validators.required,Validators.minLength(5)]],
      email : ['',[Validators.required,Validators.email,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
      mobile : this._fb.array([this.createMobileControl()]),
      // mobile : ['',Validators.required,Validators.pattern(/^01[0-2,5]{1}[0-9]{8}$/)],
      // mobile2 : ['',Validators.required,Validators.pattern(/^01[0-2,5]{1}[0-9]{8}$/)],
      // mobile3 : ['',Validators.required,Validators.pattern(/^01[0-2,5]{1}[0-9]{8}$/)],
      // mobile4 : ['',Validators.required,Validators.pattern(/^01[0-2,5]{1}[0-9]{8}$/)],
      password : ['',[Validators.required,Validators.minLength(6)]],
      // confirmPassword : ['',[Validators.required,Validators.pattern(this.RegisterationForm?.get('password')?.value)]]
      confirmPassword : ['',[Validators.required]]
    },
    { validators: this.passwordMatchValidator })
    // console.log(this.mobiles);
    console.log(typeof(this.RegisterationForm.get('mobile')));
    
  }

  passwordMatchValidator(group: AbstractControl) {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return password === confirm ? null : { passwordMismatch: true };
}


    get mobiles(): FormArray {
    // console.log(this.RegisterationForm.get('mobile'));

    return this.RegisterationForm.get('mobile') as FormArray;
  }

    createMobileControl() {
    return this._fb.control('', [
      Validators.required,
      Validators.pattern(/^01[0-2,5]{1}[0-9]{8}$/) 
    ]);
  }

   addMobileToForm() {
    this.mobiles.push(this.createMobileControl());
   }

    removeMobileFromForm(index: number) {
      if (this.mobiles.length > 1) {
    this.mobiles.removeAt(index);
    }
  }

  submit(): void {
    if (this.RegisterationForm.valid) {
      console.log(this.RegisterationForm.value);
      this.openProfile();
    } else {
      this.RegisterationForm.markAllAsTouched();
    }
  }

  ressetForm(): void {
    this.RegisterationForm.reset();
  }



  showProfile = false;

openProfile() {
  this.showProfile = true;
}

closeProfile() {
  this.showProfile = false;
}
    
}