import { Component, OnInit } from '@angular/core';
import { TareaService } from '../tarea.service';

@Component({
  selector: 'app-tarea-list',
  templateUrl: './tarea-list.component.html'
})
export class TareaListComponent implements OnInit {
  tareas: any[] = [];

  constructor(private tareaService: TareaService) {}

  ngOnInit(): void {
    this.tareaService.getTareas().subscribe(data => {
      this.tarea = data;
    });
  }
}