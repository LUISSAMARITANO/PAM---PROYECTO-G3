import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonContent, IonIcon, IonButton,
  IonFooter, IonMenuButton, IonButtons, IonCard, IonCardContent
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  menuOutline, 
  checkmarkSharp, 
  downloadOutline, 
  busOutline, 
  peopleOutline, 
  pinOutline, 
  cashOutline, 
  mailUnreadOutline 
} from 'ionicons/icons'; // <-- Agregamos los nuevos iconos estructurales
import { BookingService, Reserva } from '../servicios/booking.service';
import { BusService } from '../servicios/bus.service';

@Component({
  selector: 'app-confirmacion',
  templateUrl: 'confirmacion.page.html',
  styleUrls: ['confirmacion.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonContent,
    IonButton, IonIcon, IonFooter, IonMenuButton, IonButtons, IonCard, IonCardContent
  ]
})
export class ConfirmacionPage implements OnInit {
  reserva: Reserva | null = null;
  numeroReserva = '';

  constructor(
    private bookingService: BookingService,
    private busService: BusService,
    private router: Router
  ) {
    // Registramos todos los componentes vectoriales en la vista
    addIcons({
      menuOutline,
      checkmarkSharp,
      downloadOutline,
      busOutline,
      peopleOutline,
      pinOutline,
      cashOutline,
      mailUnreadOutline
    });
  }

  ngOnInit() {
    this.reserva = this.bookingService.getReservaActual();
    if (this.reserva) {
      this.numeroReserva = this.reserva.numeroReserva || '';
    }
  }

  getAsientosFormato(): string {
    return this.reserva?.asientosSeleccionados?.map(a => a.numero).join(', ') || 'Ninguno';
  }

  descargarBoleto() {
    alert('¡Boleto descargado con éxito! También enviamos una copia en formato PDF a tu correo electrónico.');
  }

  nuevaBusqueda() {
    this.bookingService.limpiarReserva();
    this.router.navigate(['/search']);
  }

  irAlInicio() {
    this.bookingService.limpiarReserva();
    this.router.navigate(['/']);
  }
}