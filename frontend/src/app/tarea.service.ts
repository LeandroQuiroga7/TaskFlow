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
    return this.http.get(apiUrl);
  }

  crearTarea(tarea: any): Observable<any> {
    return this.http.post(apiUrl, tarea);
  }
}