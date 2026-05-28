import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { ProductoService } from '../../servicios/producto-service';
import { Producto } from '../../interfaces/Productos';
import { ProductoRequest } from '../../interfaces/ProductoRequest';

@Component({
  selector: 'app-productos',
  imports: [FormsModule, CommonModule, CurrencyPipe, DatePipe],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit {

  public productos = signal<Producto[]>([]);

  nombreProducto = '';
  claveProducto = '';
  precioMin: number | null = null;
  precioMax: number | null = null;

  paginaActual = 1;
  registrosPorPagina = 5;

  cargando = false;
  mensajeError = '';

  productoForm: ProductoRequest = {
  claveProducto: '',
  nombreProducto: '',
  precio: null,
  activo: 1
};

idProductoEditar: number | null = null;
modoEditar = false;
mensajeExito = '';

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.obtenerProductos();
  }

  obtenerProductos(): void {
    this.cargando = true;
    this.mensajeError = '';

    this.productoService.listarProductos().subscribe({
      next: (data) => {
        this.productos.set(data);
        this.paginaActual = 1;
        this.cargando = false;
      },
      error: (error) => {
        console.error(error);
        this.mensajeError = 'Error al cargar los productos';
        this.cargando = false;
      }
    });
  }

  buscar(): void {
    this.cargando = true;
    this.mensajeError = '';

    this.productoService.filtrarProductos(
      this.nombreProducto,
      this.claveProducto,
      this.precioMin,
      this.precioMax
    ).subscribe({
      next: (data) => {
        this.productos.set(data);
        this.paginaActual = 1;
        this.cargando = false;
      },
      error: (error) => {
        console.error(error);
        this.mensajeError = 'Error al filtrar productos';
        this.cargando = false;
      }
    });
  }

  limpiarFiltros(): void {
    this.nombreProducto = '';
    this.claveProducto = '';
    this.precioMin = null;
    this.precioMax = null;
    this.obtenerProductos();
  }

  productosPaginados(): Producto[] {
    const inicio = (this.paginaActual - 1) * this.registrosPorPagina;
    const fin = inicio + this.registrosPorPagina;

    return this.productos().slice(inicio, fin);
  }

  totalPaginas(): number {
    return Math.ceil(this.productos().length / this.registrosPorPagina);
  }

  paginas(): number[] {
    return Array.from({ length: this.totalPaginas() }, (_, i) => i + 1);
  }

  cambiarPagina(pagina: number): void {
    this.paginaActual = pagina;
  }

  paginaAnterior(): void {
    if (this.paginaActual > 1) {
      this.paginaActual--;
    }
  }

  paginaSiguiente(): void {
    if (this.paginaActual < this.totalPaginas()) {
      this.paginaActual++;
    }
  }

  descargarReporte(): void {
    this.productoService.generarReporteExcel(
      this.nombreProducto,
      this.claveProducto,
      this.precioMin,
      this.precioMax
    ).subscribe({
      next: (response) => {
        this.descargarArchivoBase64(response.fileBase64, response.fileName);
      },
      error: (error) => {
        console.error(error);
        this.mensajeError = 'Error al generar el reporte';
      }
    });
  }

  private descargarArchivoBase64(base64: string, fileName: string): void {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);

    const blob = new Blob([byteArray], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = fileName || 'productos.xlsx';
    a.click();

    window.URL.revokeObjectURL(url);
  }
  abrirModalAgregar(): void {
  this.modoEditar = false;
  this.idProductoEditar = null;
  this.mensajeError = '';
  this.mensajeExito = '';

  this.productoForm = {
    claveProducto: '',
    nombreProducto: '',
    precio: null,
    activo: 1
  };
}

abrirModalEditar(producto: Producto): void {
  this.modoEditar = true;
  this.idProductoEditar = producto.idProducto;
  this.mensajeError = '';
  this.mensajeExito = '';

  this.productoForm = {
    claveProducto: producto.claveProducto,
    nombreProducto: producto.nombreProducto,
    precio: producto.precio,
    activo: producto.activo
  };
}

guardarProducto(): void {
  if (!this.productoForm.claveProducto || !this.productoForm.nombreProducto || this.productoForm.precio === null) {
    this.mensajeError = 'Todos los campos son obligatorios';
    return;
  }

  if (this.modoEditar && this.idProductoEditar !== null) {
    this.productoService.actualizarProducto(this.idProductoEditar, this.productoForm).subscribe({
      next: () => {
        this.mensajeExito = 'Producto actualizado correctamente';
        this.obtenerProductos();
      },
      error: (error) => {
        console.error(error);
        this.mensajeError = 'Error al actualizar el producto';
      }
    });
  } else {
    this.productoService.guardarProducto(this.productoForm).subscribe({
      next: () => {
        this.mensajeExito = 'Producto guardado correctamente';
        this.obtenerProductos();
      },
      error: (error) => {
        console.error(error);
        this.mensajeError = 'Error al guardar el producto';
      }
    });
  }
}

eliminarProducto(idProducto: number): void {
  const confirmar = confirm('¿Seguro que deseas eliminar este producto?');

  if (!confirmar) {
    return;
  }

  this.productoService.eliminarProducto(idProducto).subscribe({
    next: () => {
      this.mensajeExito = 'Producto eliminado correctamente';
      this.obtenerProductos();
    },
    error: (error) => {
      console.error(error);
      this.mensajeError = 'Error al eliminar el producto';
    }
  });
}
}