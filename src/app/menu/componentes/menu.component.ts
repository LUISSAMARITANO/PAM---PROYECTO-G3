import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonMenu, IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonIcon, IonButton
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { MenuController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  homeOutline, ticketOutline, personOutline,
  settingsOutline, logOutOutline, helpOutline
} from 'ionicons/icons';
import { AuthService, Usuario } from '../../servicios/auth.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  standalone: true,
  imports: [
    CommonModule, IonMenu, IonHeader, IonToolbar, IonTitle,
    IonContent, IonList, IonItem, IonLabel, IonIcon, IonButton
  ]
})
export class MenuComponent implements OnInit {
  usuarioActual: Usuario | null = null;

  constructor(
    private authService: AuthService,
    private router: Router,
    private menuCtrl: MenuController
  ) {
    addIcons({
      homeOutline, ticketOutline, personOutline,
      settingsOutline, logOutOutline, helpOutline
    });
  }

  ngOnInit() {
    this.authService.usuarioActual$.subscribe(usuario => {
      this.usuarioActual = usuario;
    });
  }

  async navigateTo(route: string) {
    await this.menuCtrl.close('main-menu');
    this.router.navigate([route]);
  }

  async logout() {
    await this.menuCtrl.close('main-menu');
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
