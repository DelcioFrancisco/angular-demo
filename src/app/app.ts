import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListOpportunities } from '../app/list-opportunities/list-opportunities';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListOpportunities],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-setup');
}
