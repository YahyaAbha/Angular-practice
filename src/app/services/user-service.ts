import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { user } from './userInterface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  url = 'https://69fb411988a7af0ecca8d904.mockapi.io/users';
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
