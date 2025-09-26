import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboar.html',
  styleUrls: ['./dashboar.css']
})
export class Dashboar {
  ingresos: number = 0;
  gastos: number = 0;
  resultado: number | null = null;

  balance() {
    this.resultado = this.ingresos - this.gastos;
  }

  constructor(private router: Router) {}

   inicio() {
    this.router.navigate(['/inicio']);
  }

  balans() {
    this.router.navigate(['/dashboar']);
  }

  pagar() {
    this.router.navigate(['/pagar']);
  }
}


