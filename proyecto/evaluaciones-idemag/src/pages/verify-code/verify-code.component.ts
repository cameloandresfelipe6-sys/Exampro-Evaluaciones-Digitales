import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-verify-code',
  standalone: true,
  templateUrl: './verify-code.component.html',
  styleUrls: ['./verify-code.component.css']
})
export class VerifyCodeComponent {

  constructor(private router: Router) {}

  goToReset() {
    this.router.navigate(['/restablecer-password']);
  }

  resend() {
    alert("Código reenviado.");
  }

  
  goForgot() {
    this.router.navigate(['/forgot-password']);
  }
  
}

