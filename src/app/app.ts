
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Cart } from './services/cart';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  constructor(public cartService: Cart) {}

}
