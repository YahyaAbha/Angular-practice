import { Component, signal } from '@angular/core';
import { UserService } from '../../services/user-service';
import { ActivatedRoute } from '@angular/router';
import { user } from '../../services/userInterface';

@Component({
  selector: 'app-user-details',
  imports: [],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css',
})
export class UserDetails {
  userDetails = signal<user | undefined>(undefined);

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
  ) {}
  ngOnInit() {
    console.log(this.userDetails);
    const id = this.route.snapshot.paramMap.get('id');
    this.userService.getUser().subscribe((res) => {
      const foundUser = res.find((user: user) => user.id == Number(id));
      // console.log(foundUser);

      this.userDetails.set(foundUser);
    });
  }
}
