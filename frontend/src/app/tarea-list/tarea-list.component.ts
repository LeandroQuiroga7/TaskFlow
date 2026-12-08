import { Component, OnInit } from '@angular/core';
import { TareaService } from '../tarea.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tarea-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarea-list.component.html',
  styleUrl: './tarea-list.component.css'
})
export class TareaListComponent implements OnInit {
  tareas: any[] = [];
  nuevoTitulo = '';
  nuevaDescripcion = '';
  error = '';

  editandoId: number | null = null;
  editTitulo = '';
  editDescripcion = '';
  editCompletada = false;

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

  iniciarEdicion(tarea: any): void {
    this.editandoId = tarea.id;
    this.editTitulo = tarea.titulo;
    this.editDescripcion = tarea.descripcion;
    this.editCompletada = tarea.completada;
    this.error = '';
  }

  cancelarEdicion(): void {
    this.editandoId = null;
    this.error = '';
  }

  guardarEdicion(tarea: any): void {
    if (!this.editTitulo.trim()) {
      this.error = 'El título es obligatorio';
      return;
    }

    const datos = {
      titulo: this.editTitulo,
      descripcion: this.editDescripcion,
      completada: this.editCompletada
    };

    this.tareaService.actualizarTarea(tarea.id, datos).subscribe({
      next: () => {
        this.editandoId = null;
        this.error = '';
        this.cargarTareas();
      },
      error: () => {
        this.error = 'No se pudo modificar la tarea';
      }
    });
  }

  cambiarEstado(tarea: any): void {
    this.tareaService.cambiarEstado(tarea.id, !tarea.completada).subscribe({
      next: () => {
        this.error = '';
        this.cargarTareas();
      },
      error: () => {
        this.error = 'No se pudo cambiar el estado de la tarea';
      }
    });
  }

  eliminarTarea(tarea: any): void {
    if (!confirm(`¿Eliminar la tarea "${tarea.titulo}"?`)) {
      return;
    }

    this.tareaService.eliminarTarea(tarea.id).subscribe({
      next: () => {
        this.error = '';
        this.cargarTareas();
      },
      error: () => {
        this.error = 'No se pudo eliminar la tarea';
      }
    });
  }
}