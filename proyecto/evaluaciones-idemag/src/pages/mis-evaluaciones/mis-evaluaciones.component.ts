import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mis-evaluaciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mis-evaluaciones.component.html',
  styleUrls: ['./mis-evaluaciones.component.css']
})
export class MisEvaluacionesComponent {

  constructor(private router: Router) {}

  // columna izquierda
  columna1 = [
    { icon: '/icons/lectoescritura.png', nombre: 'Lectoescritura' },
    { icon: '/icons/pensamiento.png', nombre: 'Filosofía' },
    { icon: '/icons/computador.png', nombre: 'Informática' },
    { icon: '/icons/español.png', nombre: 'Español' },
    { icon: '/icons/lupa.png', nombre: 'Sociales' },
    { icon: '/icons/matematicas.png', nombre: 'Matemáticas' }
  ];

  // columna central
  columna2 = [
    { icon: '/icons/fisica.png', nombre: 'Física' },
    { icon: '/icons/ingles.png', nombre: 'Inglés' },
    { icon: '/icons/geometria.png', nombre: 'Geometría' },
    { icon: '/icons/lectura.png', nombre: 'Lectura Crítica' },
    { icon: '/icons/politica.png', nombre: 'Políticas' },
    { icon: '/icons/quimica.png', nombre: 'Química' }
  ];

  // preguntas del panel derecho
  preguntas = [
    { id: 1, texto: 'Hacer la estructura del butano.', file: 'JPG' },
    {
      id: 2,
      texto: 'Cuál es la estructura del diamante.',
      opciones: [
        { key: 'A', color: 'green', text: 'Por capas' },
        { key: 'B', color: 'red', text: 'Por estructuras de 8 carbonos.' },
        { key: 'C', color: 'blue', text: 'Por estructura de fluor.' },
        { key: 'D', color: 'gray', text: 'Por ionización de la plata.' }
      ]
    },
    { id: 3, texto: 'Hacer la estructura del butano.', file: 'JPG' }
  ];

  materiaSeleccionada = 'Quimica';

  // navegación a resolver evaluación
  openEvaluacion(item: any) {
  this.router.navigate(['/resolver-evaluacion'], {
    queryParams: { materia: item.nombre }
  });
}

openEvaluacionPorNombre(nombre: string) {
  this.router.navigate(['/resolver-evaluacion'], {
    queryParams: { materia: nombre }
  });
}
}