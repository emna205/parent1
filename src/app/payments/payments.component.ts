import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Child {
  firstName: string;
  lastName: string;
  paidMonths: string[];
  unpaidMonths: string[];
}

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.css']
})
export class PaymentsComponent {
  children = [
    { firstName: 'Marie', lastName: 'Dupont', paidMonths: ['Janvier 2025', 'Février 2025'], unpaidMonths: ['Mars 2025'] },
    { firstName: 'Pierre', lastName: 'Dupont', paidMonths: ['Janvier 2025'], unpaidMonths: ['Février 2025', 'Mars 2025'] }
  ];
}