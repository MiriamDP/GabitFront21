import { Component, effect, input } from '@angular/core';
import { User } from '@auth/interfaces/user';

@Component({
  selector: 'app-user-navbar',
  imports: [],
  templateUrl: './user-navbar.html',
  styleUrl: './user-navbar.css',
})
export class UserNavbar {
  user=input.required<User|null>();
}
