import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Location } from '@angular/common';
import { slideInAnimation } from './route-animations'; // Assurez-vous que ce fichier existe

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  animations: [slideInAnimation],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  constructor(private location: Location) {}

  goBack() {
    this.location.back();
  }

  prepareRoute(outlet: RouterOutlet) {
    return outlet?.activatedRouteData?.['animation'] || null;
  }
}