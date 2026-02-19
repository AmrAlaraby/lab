import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../services/auth/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-api',
  imports: [ReactiveFormsModule],
  templateUrl: './login-api.html',
  styleUrl: './login-api.css',
})
export class LoginApi {
  loginForm!: FormGroup;
  errorMessage: string = '';
  toasts: { message: string; type: 'success' | 'danger' | 'warning' }[] = [];
  constructor(
    private _fb: FormBuilder,
    private _authService: Auth,
    private _router: Router,
  ) {}
  ngOnInit(): void {
    this.loginForm = this._fb.group({
      username: ['mor_2314', [Validators.required]],
      password: ['83r5^_', [Validators.required]],
    });
  }

  // {username: '  mor_2314  ', password: '  83r5^_  '}
  submit(): void {
    if (this.loginForm.valid) {
      console.log(this.loginForm.value);
      let { username, password } = this.loginForm.value;
      this._authService.login(username, password).subscribe(
        (response) => {
          this.errorMessage = '';
          console.log('Login successful:', response);
          this.showToast('Login successful!', 'success');
          setTimeout(() => {
            this._router.navigate(['/products']);
          }, 500);
        },
        (err) => {
          console.error('Login failed:', err);
          this.showToast(err.error || 'Login failed', 'danger');
          this.errorMessage = err.error;
        },
      );
    } else {
      this.loginForm.markAllAsTouched();
      this.showToast('Please fill all required fields', 'warning');
    }
  }
  ressetForm(): void {
    this.loginForm.reset();
  }

  showToast(message: string, type: 'success' | 'danger' | 'warning') {
    const toast = { message, type };
    this.toasts.push(toast);

    // Remove after 3 seconds
    setTimeout(() => {
      this.removeToast(toast);
    }, 3000);
  }

  removeToast(toast: { message: string; type: 'success' | 'danger' | 'warning' }) {
    const index = this.toasts.indexOf(toast);
    if (index !== -1) this.toasts.splice(index, 1);
  }
}
