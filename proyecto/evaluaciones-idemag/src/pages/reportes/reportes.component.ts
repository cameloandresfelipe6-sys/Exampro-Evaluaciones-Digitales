import { Component, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-reportes',
  templateUrl: './reportes.component.html',
  styleUrls: ['./reportes.component.css']
})
export class ReportesComponent implements AfterViewInit {

  ngAfterViewInit() {
    this.renderDonut();
  }

  renderDonut() {
    const ctx = document.getElementById('donutChart') as HTMLCanvasElement;

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Bueno', 'Regular', 'Malo'],
        datasets: [{
          data: [75, 20, 5],
          backgroundColor: ['#00ff00', '#ffe600', '#ff0000'],
          borderWidth: 0
        }]
      },
      options: {
        cutout: '70%',
        plugins: { legend: { display: false } }
      }
    });
  }
}
