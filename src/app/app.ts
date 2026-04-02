import { Component, OnInit } from '@angular/core';
import { UserService } from './user.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {

  users: any[] = [];
  newUser = { name: '', email: '', phone: '' };
  editMode = false;
  selectedUserId: number | null = null;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  addUser() {
    this.userService.addUser(this.newUser).subscribe(user => {
      // JSONPlaceholder returns the new object; assign a local id for display
      user.id = this.users.length + 1;
      this.users.push(user);
      this.resetForm();
    });
  }

  editUser(user: any) {
    this.editMode = true;
    this.selectedUserId = user.id;
    this.newUser = { name: user.name, email: user.email, phone: user.phone };
  }

  updateUser() {
    this.userService.updateUser(this.selectedUserId!, this.newUser).subscribe(() => {
      const index = this.users.findIndex(u => u.id === this.selectedUserId);
      if (index !== -1) {
        this.users[index] = { ...this.users[index], ...this.newUser };
      }
      this.resetForm();
    });
  }

  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe(() => {
      this.users = this.users.filter(u => u.id !== id);
    });
  }

  resetForm() {
    this.newUser = { name: '', email: '', phone: '' };
    this.editMode = false;
    this.selectedUserId = null;
  }
}
