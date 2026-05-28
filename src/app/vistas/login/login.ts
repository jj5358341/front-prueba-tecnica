import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import {ProductoService}from '../../servicios/producto-service'
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import{Usuario}from'../../interfaces/Productos'
import Swal from 'sweetalert2';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(
    private api: ProductoService,
    private rutas: Router
  ) {}

  user: Usuario = {} as Usuario;
  mensaje = '';

login() {

this.api.validar(this.user).subscribe({

  next: (res) => {

    localStorage.setItem(
      'token',
      res.token
    );

    localStorage.setItem(
      'user',
      JSON.stringify(res.usuario)
    );

    this.rutas.navigate(['/productos']);
  },
  error: () => {
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Las credenciales son incorrectas",
});
      }
});
}

}