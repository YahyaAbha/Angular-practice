import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  userDetail: any;
  addUser = (val: NgForm) => {
    console.log(val);
    this.userDetail = val;
  };
}
