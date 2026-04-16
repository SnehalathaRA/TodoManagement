import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class TodosService {

  constructor(private http: HttpClient) {}

  getTodos(page: number, limit: number) {
    return this.http.get(
      `http://localhost:3000/todos?page=${page}&limit=${limit}`
    );
  }
}