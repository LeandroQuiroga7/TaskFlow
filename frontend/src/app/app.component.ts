import { Component } from '@angular/core';
import { TareaListComponent } from './tarea-list/tarea-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TareaListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
}