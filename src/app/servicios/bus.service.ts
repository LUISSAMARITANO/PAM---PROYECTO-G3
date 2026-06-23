import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Bus {
  id: string;
  empresa: string;
  salida: string;
  llegada: string;
  duracion: string;
  asientos: number;
  precio: number;
  servicios: string[];
}

export interface SearchParams {
  origen: string;
  destino: string;
  fecha: string;
  pasajeros: number;
}

@Injectable({
  providedIn: 'root'
})
export class BusService {
  private searchParamsSubject = new BehaviorSubject<SearchParams | null>(null);
  public searchParams$ = this.searchParamsSubject.asObservable();

  private selectedBusSubject = new BehaviorSubject<Bus | null>(null);
  public selectedBus$ = this.selectedBusSubject.asObservable();

  constructor() { }

  // Obtener buses disponibles (simulado)
  getBusesDisponibles(params: SearchParams): Observable<Bus[]> {
    const buses: Bus[] = [
      {
        id: 'BUS001',
        empresa: 'Expreso Tours',
        salida: '08:00',
        llegada: '14:30',
        duracion: '6h 30m',
        asientos: 12,
        precio: 75,
        servicios: ['wifi', 'snack', 'bus']
      },
      {
        id: 'BUS002',
        empresa: 'Expreso Tours',
        salida: '10:30',
        llegada: '17:00',
        duracion: '6h 30m',
        asientos: 8,
        precio: 75,
        servicios: ['wifi', 'bus']
      },
      {
        id: 'BUS003',
        empresa: 'Turismo Armonía',
        salida: '14:00',
        llegada: '20:30',
        duracion: '6h 30m',
        asientos: 15,
        precio: 75,
        servicios: ['wifi', 'snack', 'bus', 'bano']
      },
      {
        id: 'BUS004',
        empresa: 'Turismo Armonía',
        salida: '16:00',
        llegada: '22:30',
        duracion: '6h 30m',
        asientos: 5,
        precio: 75,
        servicios: ['wifi', 'bus']
      }
    ];

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(buses);
        observer.complete();
      }, 500);
    });
  }

  setSearchParams(params: SearchParams) {
    this.searchParamsSubject.next(params);
  }

  getSearchParams(): SearchParams | null {
    return this.searchParamsSubject.value;
  }

  setSelectedBus(bus: Bus) {
    this.selectedBusSubject.next(bus);
  }

  getSelectedBus(): Bus | null {
    return this.selectedBusSubject.value;
  }

  // Obtener asientos del bus (simulado)
  getAsientosBus(busId: string): Observable<any[]> {
    // Simular asientos: 2 bloques de 16 asientos cada uno
    const asientos = [];
    
    // Bloque izquierdo: 2 columnas x 8 filas
    for (let fila = 1; fila <= 8; fila++) {
      asientos.push({
        id: `${fila}-1`,
        numero: fila * 2 - 1,
        fila,
        columna: 1,
        disponible: Math.random() > 0.3, // 70% disponibles
        seleccionado: false
      });
      asientos.push({
        id: `${fila}-2`,
        numero: fila * 2,
        fila,
        columna: 2,
        disponible: Math.random() > 0.3,
        seleccionado: false
      });
    }

    // Bloque derecho: 2 columnas x 8 filas
    for (let fila = 1; fila <= 8; fila++) {
      asientos.push({
        id: `${fila}-3`,
        numero: 16 + (fila * 2 - 1),
        fila,
        columna: 3,
        disponible: Math.random() > 0.3,
        seleccionado: false
      });
      asientos.push({
        id: `${fila}-4`,
        numero: 16 + (fila * 2),
        fila,
        columna: 4,
        disponible: Math.random() > 0.3,
        seleccionado: false
      });
    }

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(asientos);
        observer.complete();
      }, 300);
    });
  }
}
