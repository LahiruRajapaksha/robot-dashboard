import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

  type Robot = {
    id: number;
    name: string;
    status: 'online' | 'offline' | 'maintenance';
  };


@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('robot-dashboard is for you Lahiru');
  robots: Robot[] = [
    {
      id: 1,
      name: '0001A',
      status: 'online',
    },
    {
      id: 2,
      name: '0001B',
      status: 'online',
    },
    {
      id: 3,
      name: '0001C',
      status: 'online',
    },
    {
      id: 4,
      name: '0001D',
      status: 'online',
    },
  ];
}
