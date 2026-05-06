import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { user } from './userInterface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  url = 'http://localhost:3000/users';
  constructor(private http: HttpClient) {}
  getUser() {
    return this.http.get<user[]>(this.url);
  }
  updateUser(data: user) {
    return this.http.post<user>(this.url, data);
  }
  deleteUser(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }
  getUserData(id: string) {
    return this.http.get<user>(`${this.url}/${id}`);
  }
  getEdit(data: user, id: string) {
    return this.http.put<user>(`${this.url}/${id}`, data);
  }
}
