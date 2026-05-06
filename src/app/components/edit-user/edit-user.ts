import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-edit-user',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-user.html',
  styleUrl: './edit-user.css',
})
export class EditUser {
  name = new FormControl('');
  age = new FormControl('');
  email = new FormControl('');
  constructor(
    private activatedRoute: ActivatedRoute,
    private userService: UserService,
    private router: Router,
  ) {}
  ngOnInit() {
    let id = this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this.userService.getUserData(id).subscribe((res) => {
        this.name.setValue(res.name);
        this.email.setValue(res.email);
        this.age.setValue(res.age.toString());
        console.log(res);
      });
    }

    console.log(id);
  }
  editUser() {
    let name = this.name.value;
    let age = this.age.value;
    let email = this.email.value;
    let id = this.activatedRoute.snapshot.paramMap.get('id');
    if (name && age && email && id) {
      let data = {
        name: name,
        age: Number(age),
        email: email,
      };
      this.userService.getEdit(data, id).subscribe(() => {
        this.router.navigate(['user-list']);
      });
    }
  }
}
