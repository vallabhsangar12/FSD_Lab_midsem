import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiURL = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) { }

  // Read (GET)
  getUsers() {
    return this.http.get<any[]>(this.apiURL);
  }

  // Create (POST)
  addUser(user: any) {
    return this.http.post<any>(this.apiURL, user);
  }

  // Update (PUT)
  updateUser(id: number, user: any) {
    return this.http.put<any>(this.apiURL + '/' + id, user);
  }

  // Delete (DELETE)
  deleteUser(id: number) {
    return this.http.delete<any>(this.apiURL + '/' + id);
  }
}
