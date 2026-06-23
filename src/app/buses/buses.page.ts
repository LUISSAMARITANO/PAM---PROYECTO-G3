import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { 
  IonHeader, IonToolbar, IonContent, 
  IonCard, IonCardContent, IonIcon, 
  IonButton, IonFooter, IonMenuButton, IonButtons
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { timeOutline, wifiOutline, fastFoodOutline, busOutline, menuOutline } from 'ionicons/icons';
import { Bus, SearchParams, BusService } from '../servicios/bus.service';
import { BookingService } from '../servicios/booking.service';

@Component({
  selector: 'app-buses',
  templateUrl: 'buses.page.html',
  styleUrls: ['buses.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonContent, 
    IonCard, IonCardContent, IonIcon, 
    IonButton, IonFooter, IonMenuButton, IonButtons
  ],
})
export class BusesPage implements OnInit {
  buses: Bus[] = [];
  searchParams: SearchParams | null = null;

  constructor(
    private busService: BusService,
    private bookingService: BookingService,
    private router: Router
  ) {
    addIcons({ timeOutline, wifiOutline, fastFoodOutline, busOutline, menuOutline });
  }

  ngOnInit() {
    this.searchParams = this.busService.getSearchParams();
    this.cargarBuses();
  }

  cargarBuses() {
    // Si no hay parámetros de búsqueda, crear unos por defecto
    if (!this.searchParams) {
      this.searchParams = {
        origen: 'LIMA',
        destino: 'HUANUCO',
        fecha: new Date().toISOString().split('T')[0],
        pasajeros: 1
      };
    }
    
    if (this.searchParams) {
      this.busService.getBusesDisponibles(this.searchParams).subscribe(
        (buses: Bus[]) => {
          this.buses = buses;
        },
        (error) => {
          console.error('Error al cargar buses:', error);
          this.buses = [];
        }
      );
    }
  }

  seleccionarBus(bus: Bus) {
    this.busService.setSelectedBus(bus);
    this.bookingService.initializeReserva(bus, this.searchParams?.pasajeros || 1);
    this.router.navigate(['/seats']);
  }

  volver() {
    this.router.navigate(['/search']);
  }
}