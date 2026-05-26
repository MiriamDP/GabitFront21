import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "../../components/navbar/navbar";
import { LucideMenu, LucideX } from '@lucide/angular';

@Component({
  selector: 'app-habit-layout',
  imports: [RouterOutlet, Navbar, LucideMenu, LucideX],
  templateUrl: './habit-layout.html',
  styleUrl: './habit-layout.css',
})
export class HabitLayout {
}
