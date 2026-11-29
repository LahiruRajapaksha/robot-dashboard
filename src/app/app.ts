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
  protected readonly title = signal('Robot Dashboard');

  protected readonly robots: Robot[] = [
    {
      id: 1,
      name: '0001A',
      status: 'online',
    },
    {
      id: 2,
      name: '0001B',
      status: 'offline',
    },
    {
      id: 3,
      name: '0001C',
      status: 'online',
    },
    {
      id: 4,
      name: '0001D',
      status: 'maintenance',
    },
  ];
  protected filteredRobots: Robot[] = this.robots;

  protected onStatusChange(status: string): void {
    if (status.toLocaleLowerCase() === 'all') {
      this.filteredRobots = this.robots;
    } else {
      this.filteredRobots = this.robots.filter((robot) => robot.status === status);
    }
  }
}
