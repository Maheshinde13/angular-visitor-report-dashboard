import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VisitorReportComponent } from './components/visitor-report/visitor-report.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, VisitorReportComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'visitor-analytics';
}
