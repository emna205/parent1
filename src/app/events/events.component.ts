import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent {
  events = [
    { name: 'Événement 1', date: '2025-09-10' },
    { name: 'Événement 2', date: '2025-09-20' }
  ];
}