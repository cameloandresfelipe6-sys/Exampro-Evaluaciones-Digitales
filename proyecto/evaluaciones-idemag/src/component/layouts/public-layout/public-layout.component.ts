import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component'; // AJUSTAR RUTA SI ES NECESARIO

@Component({
  standalone: true,
  selector: 'app-public-layout',
  templateUrl: './public-layout.component.html',
  imports: [
    RouterOutlet,
    NavbarComponent
  ]
})
export class PublicLayoutComponent {}
