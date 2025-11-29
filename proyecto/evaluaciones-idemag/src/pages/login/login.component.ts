import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  showPassword = false;

  constructor(private router: Router) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onLogin() {
    // Aquí iría la lógica real (validaciones, API). Por ahora redirige al dashboard o home.
    this.router.navigate(['/']);
  }

  goRegister() {
    this.router.navigate(['/registro']);
  }


goForgot() {
  this.router.navigate(['/forgot-password']);
}

goDashboard() {
  this.router.navigate(['/dashboard']);
}

}