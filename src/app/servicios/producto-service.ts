import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Producto, ArchivoResponse, Usuario } from '../interfaces/Productos';
import {Token} from '../interfaces/Token'
import { Observable } from 'rxjs';
import { ProductoRequest } from '../interfaces/ProductoRequest';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {

  private apiUrl = 'http://localhost:8081/productos';

  constructor(private http: HttpClient) {}

  listarProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrl);
  }

  validar(user: Usuario): Observable<Token> {

  return this.http.post<Token>(
    `http://localhost:8081/auth/login`,
    user
  );
}


  filtrarProductos(
    nombreProducto?: string,
    claveProducto?: string,
    precioMin?: number | null,
    precioMax?: number | null
  ): Observable<Producto[]> {

    let params = new HttpParams();

    if (nombreProducto) {
      params = params.set('nombreProducto', nombreProducto);
    }

    if (claveProducto) {
      params = params.set('claveProducto', claveProducto);
    }

    if (precioMin !== null && precioMin !== undefined) {
      params = params.set('precioMin', precioMin);
    }

    if (precioMax !== null && precioMax !== undefined) {
      params = params.set('precioMax', precioMax);
    }

    return this.http.get<Producto[]>(`${this.apiUrl}/filtrar`, { params });
  }

  generarReporteExcel(
    nombreProducto?: string,
    claveProducto?: string,
    precioMin?: number | null,
    precioMax?: number | null
  ): Observable<ArchivoResponse> {

    let params = new HttpParams();

    if (nombreProducto) {
      params = params.set('nombreProducto', nombreProducto);
    }

    if (claveProducto) {
      params = params.set('claveProducto', claveProducto);
    }

    if (precioMin !== null && precioMin !== undefined) {
      params = params.set('precioMin', precioMin);
    }

    if (precioMax !== null && precioMax !== undefined) {
      params = params.set('precioMax', precioMax);
    }

    return this.http.get<ArchivoResponse>(`${this.apiUrl}/reporte-excel`, { params });
  }

  guardarProducto(producto: ProductoRequest): Observable<Producto> {
  return this.http.post<Producto>(this.apiUrl, producto);
}

actualizarProducto(idProducto: number, producto: ProductoRequest): Observable<Producto> {
  return this.http.put<Producto>(`${this.apiUrl}/${idProducto}`, producto);
}

eliminarProducto(idProducto: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${idProducto}`);
}
}