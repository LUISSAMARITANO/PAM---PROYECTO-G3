import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Usuario {
  id?: string;
  nombre: string;
  email: string;
  telefono?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usuarioActualSubject = new BehaviorSubject<Usuario | null>(null);
  public usuarioActual$ = this.usuarioActualSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor() {
    // Verificar si hay sesión guardada
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      const usuario = JSON.parse(usuarioGuardado);
      this.usuarioActualSubject.next(usuario);
      this.isAuthenticatedSubject.next(true);
    }
  }

  login(email: string, password: string): Observable<any> {
    return new Observable(observer => {
      // Simular validación de login
      setTimeout(() => {
        if (email && password && email.includes('@')) {
          // Extraer nombre del email para el usuario
          const nombre = email.split('@')[0];
          const usuario: Usuario = {
            id: `user_${Date.now()}`,
            nombre: nombre.charAt(0).toUpperCase() + nombre.slice(1),
            email: email,
            telefono: '912345678'
          };

          this.usuarioActualSubject.next(usuario);
          this.isAuthenticatedSubject.next(true);
          localStorage.setItem('usuario', JSON.stringify(usuario));

          observer.next({
            success: true,
            mensaje: 'Login exitoso',
            usuario: usuario
          });
          observer.complete();
        } else {
          observer.error({
            success: false,
            mensaje: 'Email o contraseña inválidos'
          });
        }
      }, 800);
    });
  }

  register(nombre: string, email: string, password: string, telefono: string): Observable<any> {
    return new Observable(observer => {
      setTimeout(() => {
        if (nombre && email && password && telefono && email.includes('@')) {
          const usuario: Usuario = {
            id: `user_${Date.now()}`,
            nombre: nombre,
            email: email,
            telefono: telefono
          };

          this.usuarioActualSubject.next(usuario);
          this.isAuthenticatedSubject.next(true);
          localStorage.setItem('usuario', JSON.stringify(usuario));

          observer.next({
            success: true,
            mensaje: 'Registro exitoso',
            usuario: usuario
          });
          observer.complete();
        } else {
          observer.error({
            success: false,
            mensaje: 'Complete todos los campos correctamente'
          });
        }
      }, 800);
    });
  }

  logout(): void {
    this.usuarioActualSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    localStorage.removeItem('usuario');
  }

  getUsuarioActual(): Usuario | null {
    return this.usuarioActualSubject.value;
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }
}
