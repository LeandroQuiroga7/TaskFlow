import { Component, OnInit } from '@angular/core';
import { TareaService } from '../tarea.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tarea-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarea-list.component.html'
})
export class TareaListComponent implements OnInit {
  tareas: any[] = [];
  nuevoTitulo = '';
  nuevaDescripcion = '';
  error = '';

  constructor(private tareaService: TareaService) {}

  ngOnInit(): void {
     this.cargarTareas();
  }
  
  cargarTareas(): void {
    this.tareaService.getTareas().subscribe(data => {
      this.tareas = data;
    });
  }

  agregarTarea(): void {
    if (!this.nuevoTitulo.trim()) {
      this.error = 'El título es obligatorio';
      return;
    }

    const tarea = {
      titulo: this.nuevoTitulo,
      descripcion: this.nuevaDescripcion
    };

    this.tareaService.crearTarea(tarea).subscribe({
      next: () => {
        this.nuevoTitulo = '';
        this.nuevaDescripcion = '';
        this.error = '';
        this.cargarTareas();
      },
       error: () => {
        this.error = 'No se pudo crear la tarea';
      }
    });
  }
}