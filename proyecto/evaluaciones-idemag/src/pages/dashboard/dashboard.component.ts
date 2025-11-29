import { Component, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';

// 👉 IMPORTA TU TOPBAR (ajusta la ruta si es distinta)
import { TopbarComponent } from '../../component/topbar/topbar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [TopbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements AfterViewInit {

  barChart: any;
  doughnutChart: any;

  ngAfterViewInit() {
    this.loadBarChart();
    this.loadDoughnutChart();
  }

  loadBarChart() {
    const canvas = document.getElementById('barChart') as HTMLCanvasElement;

    this.barChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['1101', '1102', '1103', '1104'],
        datasets: [
          {
            label: '0–30%',
            data: [5, 6, 4, 7],
            backgroundColor: '#F04747'
          },
          {
            label: '30–60%',
            data: [7, 8, 6, 7],
            backgroundColor: '#FFCE56'
          },
          {
            label: '60–90%',
            data: [12, 11, 13, 10],
            backgroundColor: '#4BC0C0'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false, // 👉 Para que el gráfico se ajuste a tu layout del Figma
        plugins: {
          legend: { position: 'bottom' },
          title: {
            display: true,
            text: 'Resultados de grado 11',
            font: { size: 18 }
          }
        }
      }
    });
  }

  loadDoughnutChart() {
    const canvas = document.getElementById('doughnutChart') as HTMLCanvasElement;

    this.doughnutChart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['1101', '1102', '1103'],
        datasets: [
          {
            data: [40, 35, 25],
            backgroundColor: ['#F04747', '#FFCE56', '#4BC0C0']
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false, // 👉 Para que no quede gigante
        plugins: {
          legend: { position: 'bottom' },
          title: {
            display: true,
            text: 'Plagio',
            font: { size: 18 }
          }
        }
      }
    });
  }
}
