import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.html',
})
export class Register {
  name = '';
  username = '';
  password = '';
  confirmPassword = '';
  error = '';
  usernameExists = false;

  constructor(private auth: AuthService, private router: Router) { }

  isNameValid(): boolean {
    return this.name.length >= 2;
  }

  isUsernameValid(): boolean {
    return this.username.length >= 3;
  }

  isPasswordValid(): boolean {
    return this.password.length >= 3;
  }

  isPasswordMatching(): boolean {
    return this.password === this.confirmPassword && this.password.length > 0;
  }

  checkUsernameAvailability() {
    if (this.username.length >= 3) {
      this.auth.checkUsernameExists(this.username).subscribe(exists => {
        this.usernameExists = exists;
      });
    } else {
      this.usernameExists = false;
    }
  }

  isFormValid(): boolean {
    return this.isNameValid() && this.isUsernameValid() && this.isPasswordValid() && this.isPasswordMatching() && !this.usernameExists;
  }

  onRegister() {
    if (!this.isFormValid()) {
      if (this.usernameExists) {
        this.error = 'This username already exists';
      } else {
        this.error = 'Please fill in all fields correctly';
      }
      return;
    }
    this.auth.register({ name: this.name, username: this.username, password: this.password })
      .subscribe({
        next: () => this.router.navigate(['/login']),
        error: err => this.error = 'Registration failed'
      });
  }
}
