import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  open = false;

  toggle(): void {
    this.open = !this.open;
  }

  close(): void {
    this.open = false;
  }
}
