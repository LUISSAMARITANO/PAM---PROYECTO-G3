import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonContent, IonButton, IonInput,
  IonLabel, IonCard, IonCardContent, IonSpinner, IonTitle
} from '@ionic/angular/standalone';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../servicios/auth.service';

@Component({
  selector: 'app-iniciar-sesion',
  templateUrl: './iniciar-sesion.page.html',
  styleUrls: ['./iniciar-sesion.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonHeader, IonToolbar, IonContent,
    IonButton, IonInput, IonLabel, IonCard, IonCardContent,
    IonSpinner, IonTitle
  ]
})
export class IniciarSesionPage implements OnInit {
  email = '';
  password = '';
  nombre = '';
  telefono = '';
  isLogin = true; // true = login, false = register
  isLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/search']);
      return;
    }

    const mode = this.route.snapshot.queryParamMap.get('mode');
    if (mode === 'register') {
      this.isLogin = false;
    }
  }

  toggleMode() {
    this.isLogin = !this.isLogin;
    this.errorMessage = '';
    this.email = '';
    this.password = '';
    this.nombre = '';
    this.telefono = '';
  }

  login() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Por favor completa todos los campos';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.email, this.password).subscribe(
      (response: any) => {
        this.isLoading = false;
        this.router.navigate(['/search']);
      },
      (error: any) => {
        this.isLoading = false;
        this.errorMessage = error.mensaje || 'Error en el login. Intenta de nuevo.';
      }
    );
  }

  register() {
    if (!this.nombre || !this.email || !this.password || !this.telefono) {
      this.errorMessage = 'Por favor completa todos los campos';
      return;
    }

    if (!this.email.includes('@')) {
      this.errorMessage = 'Email inválido';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.register(this.nombre, this.email, this.password, this.telefono).subscribe(
      (response: any) => {
        this.isLoading = false;
        this.router.navigate(['/search']);
      },
      (error: any) => {
        this.isLoading = false;
        this.errorMessage = error.mensaje || 'Error en el registro. Intenta de nuevo.';
      }
    );
  }

  getDemoCredentials() {
    this.email = 'demo@armonia.com';
    this.password = 'demo123';
  }
}
