import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
})
export class Login {
  username = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) { }

  isUsernameValid(): boolean {
    return this.username.length >= 3;
  }

  isPasswordValid(): boolean {
    return this.password.length > 0;
  }

  isFormValid(): boolean {
    return this.isUsernameValid() && this.isPasswordValid();
  }

  onLogin() {
    if (!this.isFormValid()) {
      this.error = 'Please enter a valid username and password';
      return;
    }
    this.auth.login(this.username, this.password).subscribe(success => {
      if (success) {
        this.router.navigate(['/tasks']);
      } else {
        this.error = 'Invalid username or password';
      }
    });
  }
}
