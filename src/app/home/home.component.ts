import { Component } from '@angular/core';
import { Productoservice } from '../core/services/productoservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule], 
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class Home {

  nuevoProducto = { nombre: '', precio: '', categoria_id: '' };
  productos: any[] = [];


  constructor(private productoService: Productoservice) {
    this.listarProductos();
  }

  listarProductos(): void {
    this.productoService.listaProductos().subscribe({
      next: (data) => {
        this.productos = data;
      },
      error: (err) => console.error('Error:', err)
    });
  }


   crearProducto(): void {
    this.productoService.crearProducto(this.nuevoProducto).subscribe({
      next: () => {
        this.nuevoProducto = { nombre: '', precio: '', categoria_id: '' };
      },
      error: (err) => console.error('Error al crear producto:', err)
    });
  }
}