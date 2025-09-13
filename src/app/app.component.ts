import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Location } from '@angular/common';
import { slideInAnimation } from './route-animations';
import { trigger, transition, style, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Child {
  id: number;
  firstName: string;
  lastName: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, RouterLink],
  animations: [
    slideInAnimation,
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'translateY(-10px)', opacity: 0 }),
        animate('300ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ transform: 'translateY(-10px)', opacity: 0 }))
      ])
    ])
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  showChildren = false;
  children: Child[] = [
    { id: 1, firstName: 'Marie', lastName: 'Dupont' },
    { id: 2, firstName: 'Pierre', lastName: 'Dupont' }
  ];

  constructor(private location: Location, private router: Router) {}

  goBack() {
    this.location.back();
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  prepareRoute(outlet: RouterOutlet) {
    return outlet?.activatedRouteData?.['animation'] || null;
  }
}