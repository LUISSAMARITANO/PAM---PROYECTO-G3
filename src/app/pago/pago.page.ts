import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonContent, IonButton,
  IonFooter, IonBackButton, IonButtons, IonMenuButton,
  IonIcon, IonRadioGroup, IonRadio, IonSpinner // <-- 1. Importamos los nuevos módulos nativos de Ionic
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  arrowBackOutline, 
  menuOutline, 
  peopleOutline, 
  cardOutline, 
  pinOutline, 
  wallet, 
  swapHorizontal, 
  card 
} from 'ionicons/icons'; // <-- 2. Añadimos el set de iconos decorativos del nuevo diseño
import { Bus } from '../servicios/bus.service';
import { BookingService, Pasajero, Asiento } from '../servicios/booking.service';

@Component({
  selector: 'app-pago',
  templateUrl: './pago.page.html',
  styleUrls: ['./pago.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonHeader, IonToolbar, IonContent,
    IonButton, IonFooter, IonBackButton, IonButtons, IonMenuButton,
    IonIcon, IonRadioGroup, IonRadio, IonSpinner // <-- 3. Los declaramos aquí para el HTML
  ]
})
export class PagoPage implements OnInit {
  bus: Bus | null = null;
  pasajeros: Pasajero[] = [];
  asientos: Asiento[] = [];
  // Para facilitar el mapeo dinámico de los badges de asiento por índice:
  asientosSeleccionados: Asiento[] = []; 
  metodoPago: 'tarjeta_credito' | 'tarjeta_debito' | 'transferencia' = 'tarjeta_debito';
  total = 0;
  isLoading = false;

  constructor(
    private bookingService: BookingService,
    private router: Router
  ) {
    // 4. Registramos todos los iconos en el ecosistema de la vista
    addIcons({ 
      arrowBackOutline, 
      menuOutline, 
      peopleOutline, 
      cardOutline, 
      pinOutline, 
      wallet, 
      swapHorizontal, 
      card 
    });
  }

  ngOnInit() {
    const reserva = this.bookingService.getReservaActual();
    if (reserva) {
      this.bus = reserva.bus;
      this.pasajeros = reserva.pasajeros;
      this.asientos = reserva.asientosSeleccionados;
      this.asientosSeleccionados = reserva.asientosSeleccionados; // Duplicamos la referencia para el mapeo del HTML
      this.total = reserva.total;
      this.metodoPago = reserva.metadoPago;
    }
  }

  // 5. Adaptamos el método para recibir el cambio de estado desde el (ionChange) de Ionic
  onMetodoPagoChange(event: any) {
    const metodo = event.detail.value as 'tarjeta_credito' | 'tarjeta_debito' | 'transferencia';
    this.metodoPago = metodo;
    this.bookingService.setMetodoPago(metodo);
  }

  confirmarCompra() {
    this.isLoading = true;
    const reserva = this.bookingService.getReservaActual();
    if (reserva) {
      this.bookingService.confirmarCompra(reserva).subscribe(
        (response: any) => {
          this.isLoading = false;
          this.router.navigate(['/confirmation']);
        },
        (error: any) => {
          this.isLoading = false;
          alert('Error en la compra. Intenta nuevamente.');
        }
      );
    }
  }

  volver() {
    this.router.navigate(['/passengers']);
  }

  getTelefonoResumen(): string {
    return this.pasajeros[0]?.telefono || 'No especificado';
  }

  getAsientosFormato(): string {
    return this.asientos.map(a => a.numero).join(', ') || 'Ninguno';
  }
}