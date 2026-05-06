import { Component, signal } from '@angular/core';
import { UserService } from '../../services/user-service';
import { user } from '../../services/userInterface';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  userData = signal<user[] | undefined>(undefined);
  constructor(
    private userService: UserService,
    private router: Router,
  ) {}
  ngOnInit() {
    this.getUser();
  }
  getUser() {
    this.userService.getUser().subscribe((res) => {
      this.userData.set(res);
    });
  }
  deleteUser(id: number | undefined) {
    // console.log(id);
    if (id) {
      this.userService.deleteUser(id).subscribe((res) => {
        console.log(res);

        if (res) {
          this.getUser();
        }
      });
    }
  }
  updateUser(id: number | undefined) {
    this.router.navigate([`edit-user/${id}`]);
  }
}
