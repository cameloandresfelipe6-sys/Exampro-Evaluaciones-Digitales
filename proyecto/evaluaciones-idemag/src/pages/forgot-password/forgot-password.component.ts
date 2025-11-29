import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {

  constructor(private router: Router) {}

  goLogin() {
    this.router.navigate(['/login']);
  }
goToVerify() {
  this.router.navigate(['/verify-code']);
}


}
