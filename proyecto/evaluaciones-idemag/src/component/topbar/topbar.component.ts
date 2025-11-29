import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-topbar',
  standalone: true,
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.css']
})
export class TopbarComponent {

  active: string = 'dashboard';

  constructor(private router: Router) {}

  // Marca el botón como activo
  setActive(section: string) {
    this.active = section;
  }

  // Navega a la ruta
  navigateTo(route: string) {
    this.setActive(route);
    this.router.navigate([`/${route}`]);
  }

  // ✅ Ir al perfil
  irPerfil() {
    this.router.navigate(['/perfil']);
  }
  irConfiguracion() {
    this.active = '';
    this.router.navigate(['/configuracion']);
  }

  // Detecta si es vista privada
  isPrivate(): boolean {
    return this.router.url.startsWith('/dashboard') ||
           this.router.url.startsWith('/crear-evaluacion') ||
           this.router.url.startsWith('/mis-evaluaciones') ||
           this.router.url.startsWith('/reportes') ||
           this.router.url.startsWith('/perfil');
  }
}
