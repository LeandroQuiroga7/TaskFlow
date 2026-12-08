import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TareaService {
  private apiUrl = 'http://localhost:8000/api/tareas/';

  constructor(private http: HttpClient) {}

  getTareas(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  crearTarea(tarea: any): Observable<any> {
    return this.http.post(this.apiUrl, tarea);
  }

  actualizarTarea(id: number, tarea: any): Observable<any> {
    return this.http.put(`${this.apiUrl}${id}/`, tarea);
  }

  cambiarEstado(id: number, completada: boolean): Observable<any> {
    return this.http.patch(`${this.apiUrl}${id}/`, { completada });
  }

  eliminarTarea(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${id}/`);
  }
}