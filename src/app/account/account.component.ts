import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Child {
  id: number;
  firstName: string;
  lastName: string;
}

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.css']
})
export class AccountComponent {
  parent = {
    lastName: 'Dupont',
    firstName: 'Jean',
    email: 'jean.dupont@example.com',
    phoneNumber: '0600000000'
  };

  children = [
    { id: 1, firstName: 'Marie', lastName: 'Dupont' },
    { id: 2, firstName: 'Pierre', lastName: 'Dupont' }
  ];
}