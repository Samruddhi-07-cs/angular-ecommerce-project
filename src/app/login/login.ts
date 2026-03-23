import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  isLogin = true;
  email = '';
  password = '';
  name = '';

  constructor(private router: Router) {}

  toggleMode() {
    this.isLogin = !this.isLogin;
  }

  onSubmit() {
    // Fake authentication
    if (this.isLogin) {
      if (this.email === 'user@example.com' && this.password === 'password') {
        alert('Login successful!');
        this.router.navigate(['/']);
      } else {
        alert('Invalid credentials. Use user@example.com / password');
      }
    } else {
      alert('Signup successful! You can now login.');
      this.isLogin = true;
    }
  }
}
