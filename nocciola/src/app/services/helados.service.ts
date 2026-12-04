import { Injectable } from '@angular/core';
import type { Helado } from '../models/helado.model';

@Injectable({
  providedIn: 'root'
})
export class HeladosService {
  listaDeHelados: Helado[] = [
    { id: 1, titulo: 'Helado de Snikker', disponible: true, alergenos: ['Lacteos', 'Frutos secos', 'Chocolate'], tipo: 'leche', cantidad: 2, precio: 15.50 },
    { id: 2, titulo: 'Helado de Happy hippo', disponible: false, alergenos: ['lacteos', 'frutos secos', 'Chocolate'], tipo: 'leche', cantidad: 4, precio: 15.50 },
    { id: 3, titulo: 'Sorbete de mandarina', disponible: false, alergenos: ['ninguno'], tipo: 'agua', cantidad: 2, precio: 15.50 },
    { id: 4, titulo: 'Helado de pistacho', disponible: true, alergenos: ['Lácteos', 'Frutos secos'], tipo: 'leche', cantidad: 3, precio: 16.50 },
    { id: 5, titulo: 'Helado de chocolate blanco', disponible: true, alergenos: ['Lácteos', 'Soja'], tipo: 'leche', cantidad: 5, precio: 15.50 },
    { id: 6, titulo: 'Sorbete de limón', disponible: true, alergenos: [], tipo: 'agua', cantidad: 4, precio: 12.50 },
  ];

  agregarHelado(nuevo: Helado): void {
    const heladoParaAnadir: Helado = {
      ...nuevo,
      id: Date.now()
    };
    this.listaDeHelados.unshift(heladoParaAnadir);
  }
}
