import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule],  // ✅ AQUÍ SE ACTIVA ngModel
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent {

  usuario = {
    nombre: '',
    correo: '',
    password: '',
    evaluaciones: 0,
    rol: ''
  };

  cambiarFoto() {
    alert('Cambiar foto');
  }
}
