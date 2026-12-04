import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import type { Helado } from '../models/helado.model';
import { HeladosService } from '../services/helados.service';

import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButton,
  IonIcon, IonGrid, IonRow, IonCol, IonItem, IonInput,
  IonFooter, IonButtons, IonTextarea, IonLabel, IonToggle
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { moonOutline, sunnyOutline, settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-formularios',
  templateUrl: './producto-item.component.html',
  styleUrls: ['./producto-item.component.scss'],
  standalone: true,
  imports: [
    IonLabel, IonItem, IonIcon,
     CommonModule, FormsModule
  ]
})
export class FormulariosPage {
  private router = inject(Router);
  private heladosService = inject(HeladosService);

  public nuevoHelado: Helado = {
    id: 0,
    titulo: '',
    disponible: false,
    alergenos: [],
    tipo: '',
    cantidad: 0,
    precio: 0
  };

  // Campos extra de tu HTML que no estaban en tu interfaz Helado
  descripcion = '';
  imagen = '';

  constructor() {
    addIcons({ moonOutline, sunnyOutline, settingsOutline });
  }

  get modoOscuro(): boolean {
    if (document.body.classList.contains('dark')) return true;
    if (document.body.classList.contains('light')) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  alternarTema(): void {
    const activarOscuro = !this.modoOscuro;
    document.body.classList.toggle('dark', activarOscuro);
    document.body.classList.toggle('light', !activarOscuro);
  }

  agregarHelado(): void {
    if (this.nuevoHelado.titulo.trim().length === 0) {
      return;
    }

    this.heladosService.agregarHelado(this.nuevoHelado);
    this.router.navigate(['/home']);
  }
}
