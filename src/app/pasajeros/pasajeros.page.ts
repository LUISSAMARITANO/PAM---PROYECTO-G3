import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonContent, IonButton,
  IonFooter, IonBackButton, IonButtons, IonInput, IonLabel, IonMenuButton, IonTitle, IonCard, IonIcon
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  arrowBackOutline, 
  menuOutline, 
  personOutline, 
  cardOutline, 
  mailOutline, 
  callOutline, 
  pinOutline 
} from 'ionicons/icons';
import { BookingService, Pasajero, Asiento } from '../servicios/booking.service'; // <-- Importamos Asiento

@Component({
  selector: 'app-pasajeros',
  templateUrl: './pasajeros.page.html',
  styleUrls: ['./pasajeros.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonHeader, IonToolbar, IonContent,
    IonButton, IonFooter, IonBackButton, IonButtons,
    IonInput, IonLabel, IonMenuButton, IonTitle, IonCard, IonIcon
  ]
})
export class PasajerosPage implements OnInit {
  pasajeros: Pasajero[] = [];
  asientosSeleccionados: Asiento[] = []; // <-- Guardamos la lista de asientos elegidos
  pasajeroActual = 0;

  constructor(
    private bookingService: BookingService,
    private router: Router
  ) {
    addIcons({ 
      arrowBackOutline, 
      menuOutline, 
      personOutline, 
      cardOutline, 
      mailOutline, 
      callOutline, 
      pinOutline 
    });
  }

  ngOnInit() {
    this.pasajeros = this.bookingService.getPasajeros();
    // Recuperamos los asientos correspondientes del servicio
    this.asientosSeleccionados = this.bookingService.getAsientosSeleccionados();
  }

  updatePasajero(index: number, campo: keyof Pasajero, valor: any) {
    this.pasajeros[index][campo] = valor;
    this.bookingService.updatePasajero(index, this.pasajeros[index]);
  }

  irAlPasajero(index: number) {
    this.pasajeroActual = index;
  }

  validarCampos(): boolean {
    return this.pasajeros.every(p =>
      p.nombre && p.dni && p.email && p.telefono
    );
  }

  continuar() {
    if (this.validarCampos()) {
      this.router.navigate(['/payment']);
    } else {
      alert('Por favor completa todos los campos de los pasajeros');
    }
  }

  volver() {
    this.router.navigate(['/seats']);
  }
}