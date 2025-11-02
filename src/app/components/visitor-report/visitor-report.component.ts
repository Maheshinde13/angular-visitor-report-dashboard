import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import * as Highcharts from 'highcharts';
import { HighchartsChartModule } from 'highcharts-angular';

interface HourData {
  hour: string;
  visitorCounts: number;
}

interface DayData {
  dayOfWeek: string;
  hours: HourData[];
  visitorCounts: number;
}

@Component({
  selector: 'app-visitor-report',
  standalone: true,
  imports: [CommonModule, FormsModule, HighchartsChartModule],
  templateUrl: './visitor-report.component.html',
  styleUrls: ['./visitor-report.component.scss']
})
export class VisitorReportComponent implements OnInit {
  Highcharts: typeof Highcharts = Highcharts;
  data: DayData[] = [];
  selectedDay?: DayData;
  selectedChartType = 'column';
  chartOptions: Highcharts.Options = {};

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadVisitorData();
  }

  loadVisitorData(): void {
    this.http.get<DayData[]>('assets/visitor-data.json').subscribe({
      
      next: (res) => {
        this.data = res;
        this.selectedDay = this.data[0];
        this.updateChart();
      },
      error: (err) => console.error('Error loading visitor data:', err)
    });
  }

  onDayChange(dayOfWeek: string): void {
    this.selectedDay = this.data.find((d) => d.dayOfWeek === dayOfWeek);
    this.updateChart();
  }

  changeChartType(): void {
    this.updateChart();
  }

  updateChart(): void {
    if (!this.selectedDay) return;

    this.chartOptions = {
      chart: {
        type: this.selectedChartType as any,
        backgroundColor: '#ffffff'
      },
      title: { text: `Visitor Data - ${this.selectedDay.dayOfWeek}` },
      xAxis: {
        categories: this.selectedDay.hours.map((h) => h.hour),
        title: { text: 'Hour' }
      },
      yAxis: {
        title: { text: 'Visitor Count' }
      },
      series: [
        {
          type: this.selectedChartType as any,
          name: 'Visitors',
          data: this.selectedDay.hours.map((h) => h.visitorCounts),
          color: '#007bff'
        }
      ]
    };
  }

getPercent(hourCount: number): number {
  if (!this.selectedDay || !this.selectedDay.hours) return 0;

  // Calculate total visitors dynamically
  const total = this.selectedDay.hours.reduce(
    (sum, h) => sum + (h.visitorCounts || 0),
    0
  );

  if (total === 0) return 0;
  return (hourCount / total) * 100;
}
getDayTotal(): number {
  if (!this.selectedDay || !this.selectedDay.hours) return 0;
  return this.selectedDay.hours.reduce(
    (sum, h) => sum + (h.visitorCounts || 0),
    0
  );
}


}
