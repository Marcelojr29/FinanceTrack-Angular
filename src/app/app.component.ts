import { Component, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenav } from '@angular/material/sidenav';
import { trigger, transition, style, animate, query, group } from '@angular/animations';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        group([
          query(':enter', [
            style({ opacity: 0, transform: 'translateY(20px)' }),
            animate('0.3s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ], { optional: true }),
          query(':leave', [
            animate('0.3s ease-out', style({ opacity: 0, transform: 'translateY(-20px)' }))
          ], { optional: true })
        ])
      ])
    ])
  ]
})
export class AppComponent {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  
  title = 'FinanceTrack Solutions';
  currentYear = new Date().getFullYear();

  constructor(public authService: AuthService) {}

  prepareRoute(outlet: RouterOutlet) {
    return outlet?.activatedRouteData?.['animation'];
  }

  logout(): void {
    this.authService.logout();
  }

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated;
  }

  get currentUser() {
    return this.authService.currentUserValue;
  }
}
