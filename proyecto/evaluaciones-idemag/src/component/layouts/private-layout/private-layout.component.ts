import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopbarComponent } from '../../topbar/topbar.component';

@Component({
  standalone: true,
  selector: 'app-private-layout',
  templateUrl: './private-layout.component.html',
  imports: [
    RouterOutlet,
    TopbarComponent
  ]
})
export class PrivateLayoutComponent {}

