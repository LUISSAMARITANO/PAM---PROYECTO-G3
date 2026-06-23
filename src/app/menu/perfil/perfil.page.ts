import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonAvatar, IonButton, IonButtons, IonBackButton } from '@ionic/angular/standalone';
import { AuthService, Usuario } from '../../servicios/auth.service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonAvatar, IonButton, IonButtons, IonBackButton]
})
export class PerfilPage {
  usuario: Usuario | null = null;

  constructor(private auth: AuthService) {
    this.auth.usuarioActual$.subscribe(u => this.usuario = u);
  }
}
