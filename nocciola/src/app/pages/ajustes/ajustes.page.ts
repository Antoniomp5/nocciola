import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonTitle,
  IonToggle,
  IonToolbar
} from '@ionic/angular';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-ajustes',
  templateUrl: './ajustes.page.html',
  styleUrls: ['./ajustes.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonListHeader,
    IonTitle,
    IonToggle,
    IonToolbar
  ]
})
export class AjustesPage implements OnInit {
  modoOscuro = false;

  constructor(private settingsService: SettingsService) {}

  async ngOnInit(): Promise<void> {
    this.modoOscuro = await this.settingsService.get('modo_oscuro');
    this.aplicarTema(this.modoOscuro);
  }

  async cambiarModoOscuro(): Promise<void> {
    await this.settingsService.set('modo_oscuro', this.modoOscuro);
    this.aplicarTema(this.modoOscuro);
  }

  private aplicarTema(esOscuro: boolean): void {
    document.body.classList.toggle('dark', esOscuro);
    document.body.classList.toggle('light', !esOscuro);
  }
}
