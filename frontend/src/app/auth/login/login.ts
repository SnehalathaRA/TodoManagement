import { Component } from '@angular/core';
import { AuthService } from '../services/auth';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports:[FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  identifier: string = '';
  password: string = '';
  message: string = '';
  error: string = '';

  constructor(private authService: AuthService) {}

  login() {
    this.message = '';
    this.error = '';

    const identifier = (document.getElementById('identifier') as HTMLInputElement).value;
    const password = (document.getElementById('password') as HTMLInputElement).value;

    const data = {
      identifier: identifier,
      password: password
    };

    this.authService.login(data).subscribe({
      next: (res: any) => {
        console.log('Login success', res);
        localStorage.setItem('token', res.access_token);
        this.message = 'Login successful';
        this.error = '';
      },
      error: (error: any) => {
        console.error('Login failed', error);
        this.error = 'Login failed';
        this.message = '';
      }
    });
  }
}