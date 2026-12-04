import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonItem,
  IonInput,
  IonFooter,
  IonButtons,
  IonTextarea,
  IonLabel,
  IonToggle
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { moonOutline, sunnyOutline, settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-formularios',
  templateUrl: './formularios.page.html',
  styleUrls: ['./formularios.page.scss'],
  standalone: true,
  imports: [
    IonToggle,
    IonLabel,
    IonTextarea,
    IonButtons,
    IonFooter,
    IonInput,
    IonItem,
    IonCol,
    IonRow,
    IonGrid,
    IonIcon,
    IonButton,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    RouterModule
  ]
})
export class FormulariosPage implements OnInit {
  // Propiedades para el control del tema
  modoOscuro = false;

  // Objeto con los datos del formulario
  helado = {
    nombre: '',
    descripcion: '',
    sabor: '',
    precio: null as number | null,
    imagen: '',
    disponible: true
  };

  constructor() {
    // Registro de iconos usados en la plantilla
    addIcons({ moonOutline, sunnyOutline, settingsOutline });
  }

  ngOnInit() {
    // Detecta si la clase 'dark' o 'ion-palette-dark' ya está activa
    this.modoOscuro = document.documentElement.classList.contains('ion-palette-dark');
  }

  alternarTema() {
    this.modoOscuro = !this.modoOscuro;
    document.documentElement.classList.toggle('ion-palette-dark', this.modoOscuro);
  }

  anadirHelado() {
    console.log('Helado guardado:', this.helado);
    // Aquí puedes añadir la lógica para guardar en un servicio o mostrar un Toast
  }
}
