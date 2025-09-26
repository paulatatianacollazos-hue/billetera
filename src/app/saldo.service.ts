import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SaldoService {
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
}
