import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resolver-evaluacion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resolver-evaluacion.component.html',
  styleUrls: ['./resolver-evaluacion.component.css']
})
export class ResolverEvaluacionComponent {

  materia: string = '';

  // Tiempo total (10 minutos = 600 segundos)
  tiempoTotal = 600;
  tiempoRestante = this.tiempoTotal;
  porcentaje = 100;

  interval: any;

  preguntas = [
    {
      numero: 1,
      texto: "Hacer la estructura del butano.",
      archivo: "JPG"
    },
    {
      numero: 2,
      texto: "Cuál es la estructura del diamante.",
      opciones: [
        { letra: 'A', texto: 'Por capas', color: '#888' },
        { letra: 'B', texto: 'Por estructuras de 8 carbonos.', color: '#c0392b' },
        { letra: 'C', texto: 'Por estructura de fluor.', color: '#2471a3' },
        { letra: 'D', texto: 'Por ionización de la plata.', color: '#555' }
      ]
    },
    {
      numero: 3,
      texto: "Hacer la estructura del butano.",
      archivo: "JPG"
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.materia = this.route.snapshot.paramMap.get('materia') ?? '';
    this.iniciarTimer();
  }

  iniciarTimer() {
    this.interval = setInterval(() => {
      this.tiempoRestante--;
      this.porcentaje = (this.tiempoRestante / this.tiempoTotal) * 100;

      if (this.tiempoRestante <= 0) {
        clearInterval(this.interval);
        alert("⏳ El tiempo ha terminado. El examen fue entregado automáticamente.");
      }
    }, 1000);
  }

  formatoTiempo(segundos: number) {
    const min = Math.floor(segundos / 60);
    const sec = segundos % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  }

  entregar() {
    if (confirm("¿Deseas entregar el examen?")) {
      clearInterval(this.interval);
      alert("📤 Examen enviado correctamente");
    }
  }
}
