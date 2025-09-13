import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Activity {
  date: string;
  type: string;
  title: string;
  participated: boolean;
}

interface Certificate {
  title: string;
  date: string;
}

interface Child {
  firstName: string;
  lastName: string;
  activities: Activity[];
  certificates: Certificate[];
}

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent {
  children: Child[] = [
    {
      firstName: 'Marie',
      lastName: 'Dupont',
      activities: [
        { date: '2025-07-25', type: 'Séance', title: 'Étude', participated: true },
        { date: '2025-07-28', type: 'Compétition', title: 'Lecture', participated: true },
        { date: '2025-08-01', type: 'Événement', title: 'Atelier artistique', participated: false }
      ],
      certificates: [
        { title: 'Certificat A', date: '2025-01-01' },
        { title: 'Certificat B', date: '2025-02-01' }
      ]
    },
    {
      firstName: 'Pierre',
      lastName: 'Dupont',
      activities: [
        { date: '2025-07-26', type: 'Séance', title: 'Mathématiques', participated: true },
        { date: '2025-07-29', type: 'Compétition', title: 'Écriture', participated: false },
        { date: '2025-08-02', type: 'Événement', title: 'Dessin', participated: true }
      ],
      certificates: [
        { title: 'Certificat C', date: '2025-03-01' }
      ]
    }
  ];
}