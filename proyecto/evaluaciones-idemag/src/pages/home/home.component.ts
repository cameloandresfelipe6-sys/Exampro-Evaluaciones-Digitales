import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [RouterModule] 
})
export class HomeComponent {

  constructor(private router: Router) {}

  goRegistro() {
    this.router.navigate(['/registro']);
  }

}


