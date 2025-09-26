import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  username: string = '';
  password: string = '';
  errorMessage: string = '';
  show: boolean = false;

  validUsername: string = 'admin';
  validPassword: string = '1234';

  constructor(private router: Router) {}

  login() {
    if (!this.username || !this.password) {
      this.errorMessage = 'Todos los campos son obligatorios.';
      this.show = true;
      return;
    }

    if (this.username === this.validUsername && this.password === this.validPassword) {
      this.errorMessage = '';
      this.show = false;

      // Simular token
      const token = Math.random().toString(36).substring(2);
      localStorage.setItem('token', token);

      // Guardar tiempo del último movimiento
      localStorage.setItem('lastActivity', Date.now().toString());

      alert('¡Inicio de sesión exitoso!');
      this.router.navigate(['/inicio']);
    } else {
      this.errorMessage = 'Usuario o contraseña incorrectos.';
      this.show = true;
    }
  }
}
