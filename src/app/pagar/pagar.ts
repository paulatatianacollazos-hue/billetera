import { Component } from '@angular/core';
import { SaldoService } from '../saldo.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-pagar',
  imports: [FormsModule, CommonModule],
  templateUrl: './pagar.html',
  styleUrl: './pagar.css'
})

export class Pagar {
  
  montoPagar: number = 0;
  mensajeError: string = '';

  constructor(private saldoService: SaldoService) {}

  pagar() {
    if (!this.saldoService.pagar(this.montoPagar)) {
      this.mensajeError = 'Saldo insuficiente';
    } else {
      this.mensajeError = '';
      alert('Pago realizado con éxito');
      this.montoPagar = 0;
    }
  }


}