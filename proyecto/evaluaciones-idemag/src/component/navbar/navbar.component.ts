import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  imports: [CommonModule]
})
export class NavbarComponent {
  openMenu: string | null = null;

  constructor(private router: Router) {}

  toggleMenu(menu: string) {
    this.openMenu = this.openMenu === menu ? null : menu;
  }

  onNavigate(path: string) {
    this.openMenu = null;
    this.router.navigate(['/' + path]);
  }

  goRegistro() {
    this.router.navigate(['/registro']);
  }

  changeLang(lang: string) {
    console.log("language changed:", lang);
  }
}

