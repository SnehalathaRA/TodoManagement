import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UsersService {
  constructor(private http: HttpClient) {}

  getUsers(page: number, limit: number) {
    let token = '';

  if (typeof window !== 'undefined') {
    token = localStorage.getItem('token') || '';
  }
    //const token = localStorage.getItem('token'); 
    
    return this.http.get(
      `http://localhost:3000/users?page=${page}&limit=${limit}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  }
}