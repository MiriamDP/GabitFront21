import { Component, importProvidersFrom } from '@angular/core';
import { JoinNavbar } from "../../components/join-navbar/join-navbar";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-join-layout',
  imports: [JoinNavbar, RouterOutlet],
  templateUrl: './join-layout.html',
  styleUrl: './join-layout.css',
})
export class JoinLayout {

}
