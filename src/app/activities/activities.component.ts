import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activities.component.html',
  styleUrls: ['./activities.component.css']
})
export class ActivitiesComponent {
  events = [
    { name: 'Événement 1', date: '2025-09-10' },
    { name: 'Événement 2', date: '2025-09-20' }
  ];

  competitions = [
    { name: 'Compétition 1', date: '2025-09-15' },
    { name: 'Compétition 2', date: '2025-09-25' }
  ];

  reservePlace() {
    alert('Réservation confirmée pour l\'événement !');
  }
}