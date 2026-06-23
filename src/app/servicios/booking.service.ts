import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Bus } from './bus.service';

export interface Asiento {
  id: string;
  numero: number;
  fila: number;
  columna: number;
  disponible: boolean;
  seleccionado: boolean;
}

export interface Pasajero {
  id?: string;
  nombre: string;
  dni: string;
  email: string;
  telefono: string;
  asiento?: Asiento;
}

export interface Reserva {
  id?: string;
  numeroReserva?: string;
  bus: Bus;
  pasajeros: Pasajero[];
  asientosSeleccionados: Asiento[];
  metadoPago: 'tarjeta_credito' | 'tarjeta_debito' | 'transferencia';
  total: number;
  fecha?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private reservaActualSubject = new BehaviorSubject<Reserva | null>(null);
  public reservaActual$ = this.reservaActualSubject.asObservable();

  private asientosSeleccionadosSubject = new BehaviorSubject<Asiento[]>([]);
  public asientosSeleccionados$ = this.asientosSeleccionadosSubject.asObservable();

  private pasajerosSubject = new BehaviorSubject<Pasajero[]>([]);
  public pasajeros$ = this.pasajerosSubject.asObservable();

  constructor() { }

  initializeReserva(bus: Bus, numeroPasajeros: number) {
    const pasajeros: Pasajero[] = Array.from({ length: numeroPasajeros }, (_, i) => ({
      id: `pasajero_${i + 1}`,
      nombre: '',
      dni: '',
      email: '',
      telefono: ''
    }));

    const reserva: Reserva = {
      bus,
      pasajeros,
      asientosSeleccionados: [],
      metadoPago: 'tarjeta_debito',
      total: bus.precio * numeroPasajeros
    };

    this.reservaActualSubject.next(reserva);
    this.pasajerosSubject.next(pasajeros);
  }

  toggleAsiento(asiento: Asiento) {
    const asientosActuales = this.asientosSeleccionadosSubject.value;
    const index = asientosActuales.findIndex(a => a.id === asiento.id);

    if (index > -1) {
      asientosActuales.splice(index, 1);
    } else {
      if (asientosActuales.length < this.getPasajerosCount()) {
        asientosActuales.push(asiento);
      }
    }

    this.asientosSeleccionadosSubject.next([...asientosActuales]);

    // Actualizar reserva
    const reservaActual = this.reservaActualSubject.value;
    if (reservaActual) {
      reservaActual.asientosSeleccionados = asientosActuales;
      this.reservaActualSubject.next(reservaActual);
    }
  }

  isAsientoSeleccionado(asiento: Asiento): boolean {
    return this.asientosSeleccionadosSubject.value.some(a => a.id === asiento.id);
  }

  getAsientosSeleccionados(): Asiento[] {
    return this.asientosSeleccionadosSubject.value;
  }

  updatePasajero(index: number, pasajero: Pasajero) {
    const pasajeros = this.pasajerosSubject.value;
    pasajeros[index] = pasajero;
    this.pasajerosSubject.next([...pasajeros]);

    // Actualizar reserva
    const reservaActual = this.reservaActualSubject.value;
    if (reservaActual) {
      reservaActual.pasajeros = pasajeros;
      this.reservaActualSubject.next(reservaActual);
    }
  }

  getPasajeros(): Pasajero[] {
    return this.pasajerosSubject.value;
  }

  getPasajerosCount(): number {
    return this.pasajerosSubject.value.length;
  }

  setMetodoPago(metodo: 'tarjeta_credito' | 'tarjeta_debito' | 'transferencia') {
    const reservaActual = this.reservaActualSubject.value;
    if (reservaActual) {
      reservaActual.metadoPago = metodo;
      this.reservaActualSubject.next(reservaActual);
    }
  }

  getReservaActual(): Reserva | null {
    return this.reservaActualSubject.value;
  }

  // Confirmar compra (simulado)
  confirmarCompra(reserva: Reserva): Observable<any> {
    return new Observable(observer => {
      setTimeout(() => {
        // Generar número de reserva
        const numeroReserva = `BUS${Date.now().toString().slice(-9)}`;
        reserva.numeroReserva = numeroReserva;
        reserva.fecha = new Date();
        
        this.reservaActualSubject.next(reserva);
        observer.next({
          success: true,
          numeroReserva: numeroReserva,
          mensaje: '¡Compra exitosa!'
        });
        observer.complete();
      }, 1000);
    });
  }

  limpiarReserva() {
    this.reservaActualSubject.next(null);
    this.asientosSeleccionadosSubject.next([]);
    this.pasajerosSubject.next([]);
  }
}
