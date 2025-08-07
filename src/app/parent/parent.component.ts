import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule], // Ajouté FormsModule pour ngModel
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent {
  lastName: string = 'Dupont';
  firstName: string = 'Jean';
  email: string = 'jean.dupont@example.com';
  phoneNumber: string = '+33123456789';
  children: any[] = [
    { id: 1, firstName: 'Marie', lastName: 'Dupont' },
    { id: 2, firstName: 'Pierre', lastName: 'Dupont' }
  ];
  showAddChildForm = false;
  newChild = { id: 0, firstName: '', lastName: '' };
  monthlyPayments = [
    { month: 'Juillet 2025', amount: 50 },
    { month: 'Août 2025', amount: 50 }
  ];

  constructor(private router: Router) {}

  openRegistration() {
    this.router.navigate(['/register']);
  }

  updateProfile() {
    // Logique pour mettre à jour le profil (actualise les données)
    this.lastName = prompt('Nouveau nom :', this.lastName) || this.lastName;
    this.firstName = prompt('Nouveau prénom :', this.firstName) || this.firstName;
    this.email = prompt('Nouvel email :', this.email) || this.email;
    this.phoneNumber = prompt('Nouveau téléphone :', this.phoneNumber) || this.phoneNumber;
    console.log('Profil mis à jour');
  }

  editChild(child: any) {
    // Logique pour modifier un enfant (à implémenter avec un formulaire)
    const newFirstName = prompt('Nouveau prénom :', child.firstName) || child.firstName;
    const newLastName = prompt('Nouveau nom :', child.lastName) || child.lastName;
    child.firstName = newFirstName;
    child.lastName = newLastName;
    console.log('Enfant modifié', child);
  }

  deleteChild(id: number) {
    this.children = this.children.filter(child => child.id !== id);
    console.log('Enfant supprimé', id);
  }

  saveChild() {
    if (this.newChild.firstName && this.newChild.lastName) {
      this.newChild.id = this.children.length + 1;
      this.children.push({ ...this.newChild });
      this.cancelAddChild();
    }
  }

  cancelAddChild() {
    this.showAddChildForm = false;
    this.newChild = { id: 0, firstName: '', lastName: '' };
  }
}