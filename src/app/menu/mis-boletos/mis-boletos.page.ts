import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonBackButton, IonButtons } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mis-boletos',
  templateUrl: './mis-boletos.page.html',
  styleUrls: ['./mis-boletos.page.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonBackButton, IonButtons]
})
export class MisBoletosPage {
  boletos = [
    { id: 'B001', ruta: 'LIMA - HUANUCO', fecha: '2026-06-13' },
    { id: 'B002', ruta: 'TARMA - HUANCAYO', fecha: '2026-06-20' }
  ];

  constructor(private router: Router) {}
}
