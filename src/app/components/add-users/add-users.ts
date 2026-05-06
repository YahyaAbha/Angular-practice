import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, ɵInternalFormsSharedModule } from '@angular/forms';
import { UserService } from '../../services/user-service';
import { user } from '../../services/userInterface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-users',
  imports: [ReactiveFormsModule],
  templateUrl: './add-users.html',
  styleUrl: './add-users.css',
})
export class AddUsers {
  name = new FormControl('');
  age = new FormControl('');
  email = new FormControl('');
  constructor(
    private userService: UserService,
    private router: Router,
  ) {}
  addUser() {
    let name = this.name.value;
    let age = this.age.value;
    let email = this.email.value;
    if (name && age && email) {
      let data: user = {
        name: name,
        age: Number(age),
        email: email,
      };
      this.userService.updateUser(data).subscribe((res) => {
        // console.log(res);
        if (res) {
          this.router.navigate(['user-list']);
        }
      });
    }
  }
}
