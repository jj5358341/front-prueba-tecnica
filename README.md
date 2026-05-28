# 🎨 Frontend – Gestión de Productos Institucionales

Aplicación web desarrollada en **Angular** para la gestión de productos institucionales, consumiendo servicios REST de un backend desarrollado en **Spring Boot** con autenticación JWT.

---

# 🧠 Descripción

El frontend proporciona una interfaz moderna para:

* Visualizar el catálogo de productos
* Filtrar información dinámicamente
* Crear, editar y eliminar productos
* Autenticarse mediante JWT
* Generar y descargar reportes en Excel

La aplicación consume servicios REST expuestos por el backend.

---

# 🚀 Tecnologías Utilizadas

* Angular
* TypeScript
* RxJS
* Angular HttpClient
* Bootstrap / CSS

---

# 📁 Estructura del Proyecto

```bash
src/app
│
├── interfaces       # Definición de modelos (Producto, Usuario, Token, etc.)
├── servicios        # Consumo de API REST
│   └── producto-service.ts
├── vistas
│   ├── dashboard    # Tabla principal de productos
│   ├── formulario   # Alta de productos
│   ├── editar       # Edición de productos
│   └── login        # Autenticación
│
├── app.routes.ts    # Configuración de rutas
├── app.config.ts    # Configuración principal
```

---

# 🔐 Autenticación

El sistema utiliza autenticación basada en JWT.

## 📌 Login

El usuario envía sus credenciales al backend:

```ts
validar(user: Usuario): Observable<Token> {
  return this.http.post<Token>(
    `http://localhost:8081/auth/login`,
    user
  );
}
```

## 📌 Manejo del Token

El token recibido:

* Se almacena en el frontend
* Se envía en cada petición protegida mediante el header:

```http
Authorization: Bearer <token>
```

---

# 🔌 Consumo de API

El servicio principal es:

```ts
ProductoService
```

## 📦 Base URL

```ts
private apiUrl = 'http://localhost:8081/productos';
```

---

# 📬 Funcionalidades Consumidas

## 📋 Listar productos

```ts
listarProductos(): Observable<Producto[]> {
  return this.http.get<Producto[]>(this.apiUrl);
}
```

---

## 🔎 Filtrar productos

```ts
filtrarProductos(
  nombreProducto?: string,
  claveProducto?: string,
  precioMin?: number,
  precioMax?: number
): Observable<Producto[]>
```

### ✔ Características

* Construcción dinámica de parámetros (`HttpParams`)
* Permite búsquedas avanzadas

---

## 📊 Generar reporte Excel

```ts
generarReporteExcel(...)
```

### ✔ Características

* Consume endpoint `/reporte-excel`
* Recibe archivo en Base64
* Se reconstruye en el navegador para descarga

---

## ✏️ CRUD de productos

```ts
guardarProducto(producto: ProductoRequest)

actualizarProducto(idProducto, producto)

eliminarProducto(idProducto)
```

---

# 🖥️ Funcionalidades de la Interfaz

## 📋 Dashboard

* Tabla de productos
* Paginación (si aplica)
* Botones de acción

---

## 🔍 Filtros

Búsqueda por:

* Nombre
* Clave
* Rango de precios

---

## ✏️ Formulario

### Funcionalidades

* Alta de productos
* Edición de productos

### Validaciones

* ✔ Campos obligatorios
* ✔ Longitud máxima
* ✔ Precio positivo

---

## 🔐 Login

* Autenticación contra backend
* Obtención de token JWT

---

## 📥 Descarga de Excel

El archivo Base64 recibido se transforma a archivo descargable:

```ts
const link = document.createElement('a');

link.href =
  'data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,' +
  base64;

link.download = 'productos.xlsx';

link.click();
```

---

# ⚙️ Configuración y Ejecución

## 📌 1. Clonar repositorio

```bash
git clone https://github.com/jj5358341/prueba-tecnica.git
```

---

## 📌 2. Instalar dependencias

```bash
npm install
```

---

## 📌 3. Ejecutar aplicación

```bash
ng serve
```

---

## 📌 4. Acceder en navegador

```bash
http://localhost:4200
```

---

# 🔗 Requisitos

* Node.js (v18 o superior)
* Angular CLI

## Instalar Angular CLI

```bash
npm install -g @angular/cli
```

---

# 🔄 Integración con Backend

El frontend depende de que el backend esté corriendo en:

```bash
http://localhost:8081
```

## Endpoints utilizados

* `/auth/login`
* `/productos`
* `/productos/filtrar`
* `/productos/reporte-excel`

---

# ✅ Funcionalidades Clave

* ✅ Consumo de API REST
* ✅ Autenticación JWT
* ✅ Filtros dinámicos
* ✅ CRUD completo de productos
* ✅ Generación y descarga de Excel
* ✅ Manejo de parámetros dinámicos
* ✅ Arquitectura modular

---

# 📚 Repositorio

## GitHub

**Repositorio:** `jj5358341/prueba-tecnica`

> Código Java prueba técnica IMSS.
> Contribute to `jj5358341/prueba-tecnica` development by creating an account on GitHub.
