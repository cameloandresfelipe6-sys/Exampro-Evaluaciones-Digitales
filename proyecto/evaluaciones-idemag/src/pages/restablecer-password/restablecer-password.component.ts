import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: '/restablecer-password',
  standalone: true,
  templateUrl: './restablecer-password.component.html',
  styleUrls: ['./restablecer-password.component.css']
})
export class RestablecerPasswordComponent {

  constructor(private router: Router) {}

  finishReset() {
    alert("Contraseña restablecida exitosamente");
    this.router.navigate(['/login']);
  }

  goForgot() {
    this.router.navigate(['/forgot-password']);
  }
}
