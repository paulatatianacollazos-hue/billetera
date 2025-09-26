import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';


@Component({
  selector: 'app-inicio',
  imports: [],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})

@Injectable({
  providedIn: 'root'
})
export class Inicio {
  
  private saldoSubject = new BehaviorSubject<number>(1000); // saldo inicial
  saldo$ = this.saldoSubject.asObservable();

  getSaldo(): number {
    return this.saldoSubject.value;
  }

  pagar(monto: number): boolean {
    if (monto > this.saldoSubject.value) {
      return false; // saldo insuficiente
    }
    this.saldoSubject.next(this.saldoSubject.value - monto);
    return true;
  }

  constructor(private router: Router) {}

   inicio() {
    this.router.navigate(['/inicio']);
  }

  balans() {
    this.router.navigate(['/dashboar']);
  }

  paga() {
    this.router.navigate(['/pagar']);
  }
}
