import { Routes } from '@angular/router';
import {Productos} from './vistas/dashboard/productos'
import {Formulario} from './vistas/formulario/formulario'
import{Login}from './vistas/login/login';

import {authGuard } from '../auth.guard';

export const routes: Routes = [

{path:'login', component:Login},
{path: 'productos', component: Productos,canActivate:[authGuard]},
{path: 'productos/agregar', component: Formulario, canActivate:[authGuard]},
{path: 'productos/editar/:idProducto', component: Formulario, canActivate:[authGuard]},
{path: '', redirectTo: 'productos', pathMatch: 'full'}

];
