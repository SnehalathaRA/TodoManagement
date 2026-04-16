import { Component } from '@angular/core';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {

  message: string = '';
  error: string = '';

  constructor(private authService: AuthService) {}

  signup() {
  this.message = '';
  this.error = '';

  const name = (document.getElementById('name') as HTMLInputElement).value;
  const email = (document.getElementById('email') as HTMLInputElement).value;
  const username = (document.getElementById('username') as HTMLInputElement).value;
  const phone = (document.getElementById('phone') as HTMLInputElement).value;
  const password = (document.getElementById('password') as HTMLInputElement).value;

  const data = {
    name: name,
    email: email,
    username: username,
    phone: phone,
    password: password
  };

  console.log("DATA:", data); 

  this.authService.signup(data).subscribe({
    next: (res: any) => {
      console.log('Signup success', res);
      this.message = 'Signup successful. Please login now';
      this.error = '';
    },
    error: (err: any) => {
      console.error('Signup failed', err);
      this.error = 'Signup failed. Please try again';
      this.message = '';
    }
  });
}
}