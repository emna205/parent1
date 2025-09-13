import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

interface Child {
  id: number;
  firstName: string;
  lastName: string;
  age?: number;
  educationLevel?: string;
  photoUrl?: string;
  certificates?: { title: string; date: string }[];
}

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent implements OnInit {
  child!: Child;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    const baseChildren = [
      { id: 1, firstName: 'Marie', lastName: 'Dupont', age: 8, educationLevel: 'Primaire', photoUrl: 'https://via.placeholder.com/200', certificates: [{ title: 'Certificat A', date: '2025-01-01' }] },
      { id: 2, firstName: 'Pierre', lastName: 'Dupont', age: 6, educationLevel: 'Maternelle', photoUrl: 'https://via.placeholder.com/200', certificates: [{ title: 'Certificat B', date: '2025-02-01' }] }
    ];
    this.child = baseChildren.find(c => c.id === id) || { id, firstName: 'Inconnu', lastName: 'Inconnu' };
  }

  // Méthode pour naviguer vers un autre enfant
  goToChild(childId: number) {
    this.router.navigate(['/child', childId]);
  }
}