import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonContent, IonIcon, IonButton,
  IonFooter, IonBackButton, IonButtons, IonMenuButton
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { arrowBackOutline, menuOutline, busOutline } from 'ionicons/icons';
import { BusService } from '../servicios/bus.service';
import { BookingService, Asiento } from '../servicios/booking.service';

@Component({
  selector: 'app-asientos',
  templateUrl: './asientos.page.html',
  styleUrls: ['./asientos.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonContent, IonIcon,
    IonButton, IonFooter, IonBackButton, IonButtons, IonMenuButton
  ]
})
export class AsientosPage implements OnInit {
  asientos: Asiento[] = [];
  asientosSeleccionados: Asiento[] = [];
  numeroPasajeros = 1;
  totalPrecio = 0;
  busId = '';

  constructor(
    private busService: BusService,
    private bookingService: BookingService,
    private router: Router
  ) {
    addIcons({menuOutline,busOutline,arrowBackOutline});
  }

  ngOnInit() {
    const bus = this.busService.getSelectedBus();
    if (bus) {
      this.busId = bus.id;
      this.numeroPasajeros = this.bookingService.getPasajerosCount();
      this.cargarAsientos();
      this.actualizarTotal();
    }
  }

  cargarAsientos() {
    this.busService.getAsientosBus(this.busId).subscribe(
      (asientos: Asiento[]) => {
        this.asientos = asientos;
      }
    );
  }

  toggleAsiento(asiento: Asiento) {
    if (!asiento.disponible) {
      return; // No permitir seleccionar asientos ocupados
    }

    this.bookingService.toggleAsiento(asiento);
    this.asientosSeleccionados = this.bookingService.getAsientosSeleccionados();
    this.actualizarTotal();
  }

  isAsientoSeleccionado(asiento: Asiento): boolean {
    return this.bookingService.isAsientoSeleccionado(asiento);
  }

  actualizarTotal() {
    const bus = this.busService.getSelectedBus();
    if (bus) {
      this.totalPrecio = bus.precio * this.asientosSeleccionados.length;
    }
  }

  puedeContinuar(): boolean {
    return this.asientosSeleccionados.length === this.numeroPasajeros;
  }

  continuar() {
    if (this.puedeContinuar()) {
      this.router.navigate(['/passengers']);
    }
  }

  volver() {
    this.router.navigate(['/buses']);
  }

  getAsientosBloque(columnas: number[]): Asiento[] {
    return this.asientos.filter(a => columnas.includes(a.columna));
  }

  getAsientosSeleccionadosFormato(): string {
    return this.asientosSeleccionados.map(a => a.numero).join(', ') || 'Ninguno';
  }
}
