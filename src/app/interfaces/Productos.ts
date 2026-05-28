export interface Producto {
  idProducto: number;
  identificadorNegocio: string;
  claveProducto: string;
  nombreProducto: string;
  precio: number;
  activo: number;
  fechaRegistro: string;
}

export interface ArchivoResponse {
  status: number;
  message: string;
  fileName: string;
  fileBase64: string;
}
export interface Usuario{
  idUsuario: number | null;
  nombre: string;
  correo: string;
  contrasena: string;
}