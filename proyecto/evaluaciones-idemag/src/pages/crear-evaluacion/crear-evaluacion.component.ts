import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-crear-evaluacion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './crear-evaluacion.component.html',
  styleUrls: ['./crear-evaluacion.component.css']
})
export class CrearEvaluacionComponent {

  preguntas = [
    {
      id: 1,
      texto: 'Hacer la estructura del butano.',
      opciones: null
    },
    {
      id: 2,
      texto: 'Cuál es la estructura del diamante.',
      opciones: [
        'A. Por capas',
        'B. Por estructuras de 8 carbonos.',
        'C. Por estructura de fluor.',
        'D. Por ionización de la plata.'
      ]
    },
    {
      id: 3,
      texto: 'Hacer la estructura del butano.',
      opciones: null
    }
  ];

}
