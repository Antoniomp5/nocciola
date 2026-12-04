import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import type { Helado } from '../models/helado.model';
import { HeladosService } from '../services/helados.service';

import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonGrid,
  IonRow, IonCol, IonButton, IonFooter, IonButtons,
  IonIcon, IonList, IonItem, IonLabel, IonCheckbox,
  IonSkeletonText
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { moonOutline, settingsOutline, sunnyOutline } from 'ionicons/icons';
import { ToastController, AlertController, ModalController } from '@ionic/angular';
import { DetalleModalComponent } from '../components/detalle-modal/detalle-modal.component';
import { TaskItemComponent } from '../components/task-item/task-item.component';
import { ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { AnimationController, Animation } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent,
    IonGrid, IonRow, IonCol, IonButton, IonFooter, RouterLink,
    IonButtons, IonIcon, IonList, IonItem, IonLabel, IonCheckbox,
    IonSkeletonText, TaskItemComponent
  ],
})
export class HomePage implements OnInit {
  private heladosService = inject(HeladosService);
  readonly heladosCargados = signal<Helado[]>([]);
  readonly cargando = signal(true);

  ngOnInit(): void {
    setTimeout(() => {
      this.heladosCargados.set(this.heladosService.listaDeHelados);
      this.cargando.set(false);
    }, 2000);
  }

  get listaDeHelados(): Helado[] {
    return this.heladosService.listaDeHelados;
  }

  constructor(
    private toastController: ToastController,
    private alertController: AlertController,
    private modalController: ModalController,
    private animationCtrl: AnimationController) {
    addIcons({ moonOutline, settingsOutline, sunnyOutline });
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
  async mostrarToast() {
    const toast = await this.toastController.create({
      message: '¡Hola! Esto es una notificación Toast.',
      duration: 2000,
      position: 'bottom',
      color: 'success',
      buttons: ['OK']
    });
    await toast.present();
  }

  // Alerta informativa simple
  async mostrarAlertaSimple() {
    const alert = await this.alertController.create({
      header: 'Información',
      subHeader: 'Mensaje importante',
      message: 'Esto es una alerta que requiere atención.',
      buttons: ['Entendido']
    });
    await alert.present();
  }

  // Alerta de confirmación con lógica
  async mostrarAlertaConfirmacion() {
    const alert = await this.alertController.create({
      header: '¿Estás seguro?',
      message: 'Esta acción no se puede deshacer.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel', // Cierra la alerta sin más
          handler: () => { console.log('Cancelado'); }
        },
        {
          text: 'Eliminar',
          role: 'confirm',
          handler: () => {
            console.log('Confirmado: Elemento eliminado');
            // Aquí llamaríamos a la lógica de borrado
          }
        }
      ]
    });
    await alert.present();
  }
  async abrirModal() {
    const modal = await this.modalController.create({
      component: DetalleModalComponent,
      // Pasamos datos al modal
      componentProps: {
        mensaje: 'Este mensaje viene de la Home'
      }
    });

    await modal.present();

    // Esperamos a que se cierre para leer la respuesta
    const { data, role } = await modal.onDidDismiss();

    if (role === 'confirm') {
      console.log('Modal cerrado. Datos recibidos:', data);
    }
  }

  @ViewChild('profileCard', { read: ElementRef }) profileCard!: ElementRef;
  private animacion!: Animation;

  ngAfterViewInit() {
    this.animacion = this.animationCtrl
      .create()
      .addElement(this.profileCard.nativeElement) // El elemento a animar
      .duration(800) // Duración de 800ms
      .fromTo('transform', 'translateX(-100px)', 'translateX(0px)') // Mover de -100px a 0px en el eje X
      .fromTo('opacity', '0', '1'); // Cambiar opacidad de 0 a 1 (fundido)

    // 6. Ejecutamos la animación
    this.animacion.play();
  }

}
