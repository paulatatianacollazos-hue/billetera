// app.config.ts
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes)
  ]
};

// app.component.ts
import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, CommonModule], // Aquí debe estar RouterModule
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  inactivityTimeout: any;

  constructor(private router: Router) {}

  ngOnInit() {
    this.resetInactivityTimer();
  }

  @HostListener('document:mousemove')
  @HostListener('document:keydown')
  handleUserActivity() {
    console.log('Actividad detectada, reiniciando timer');
    localStorage.setItem('lastActivity', Date.now().toString());
    this.resetInactivityTimer();
  }

  resetInactivityTimer() {
    if (this.inactivityTimeout) {
      clearTimeout(this.inactivityTimeout);
    }

    this.inactivityTimeout = setTimeout(() => {
      const token = localStorage.getItem('token');
      console.log('Timeout activado, token:', token);
      if (token) {
        alert('Sesión expirada por inactividad.');
        localStorage.removeItem('token');
        localStorage.removeItem('lastActivity');
        this.router.navigate(['/login']);
      }
    }, 5 * 60 * 1000);
  }
}

