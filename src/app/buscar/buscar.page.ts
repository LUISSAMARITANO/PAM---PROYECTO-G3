import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, IonToolbar, IonContent, IonIcon, 
  IonButton, IonLabel, IonSelect, IonSelectOption, IonFooter, IonMenuButton, IonButtons, IonTitle, IonCard
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { menuOutline, locationOutline, calendarOutline, personOutline } from 'ionicons/icons';
import { BusService, SearchParams } from '../servicios/bus.service';
import { BookingService } from '../servicios/booking.service';

@Component({
  selector: 'app-buscar',
  templateUrl: './buscar.page.html',
  styleUrls: ['./buscar.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonHeader, IonToolbar, 
    IonContent, IonIcon, IonButton, IonLabel, 
    IonSelect, IonSelectOption, IonFooter, IonMenuButton, IonButtons, IonTitle, IonCard
  ]
})
export class BuscarPage {
  ciudades = ['LIMA', 'HUANUCO', 'TINGO MARIA', 'PUCALLPA', 'CERRO DE PASCO', 'TARMA', 'HUANCAYO'];
  listaPasajeros = Array.from({length: 10}, (_, i) => i + 1);

  origen = '';
  destino = '';
  fecha = '';
  pasajeros = 1;

  constructor(
    private router: Router,
    private busService: BusService,
    private bookingService: BookingService
  ) {
    addIcons({ menuOutline, locationOutline, calendarOutline, personOutline });
  }

  buscarViajes() {
    if (!this.origen || !this.destino || !this.fecha || !this.pasajeros) {
      alert('Por favor completa todos los campos');
      return;
    }

    const searchParams: SearchParams = {
      origen: this.origen,
      destino: this.destino,
      fecha: this.fecha,
      pasajeros: this.pasajeros
    };

    this.busService.setSearchParams(searchParams);
    this.bookingService.initializeReserva({ id: '', empresa: '', salida: '', llegada: '', duracion: '', asientos: 0, precio: 0, servicios: [] }, this.pasajeros);
    
    this.router.navigate(['/buses']);
  }
}