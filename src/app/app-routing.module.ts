import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsuarioLoginComponent } from './usuario/usuario-login/usuario-login.component';
import { UsuarioRegistroComponent } from './usuario/usuario-registro/usuario-registro.component';
import { RecetaListaComponent } from './receta/receta-lista/receta-lista.component';
import { RecetaCrearComponent } from './receta/receta-crear/receta-crear.component';
import { RecetaEditarComponent } from './receta/receta-editar/receta-editar.component';
import { RecetaDetalleComponent } from './receta/receta-detalle/receta-detalle.component';
import { IngredienteListaComponent } from './ingrediente/ingrediente-lista/ingrediente-lista.component';
import { IngredienteCrearComponent } from './ingrediente/ingrediente-crear/ingrediente-crear.component';
import { IngredienteEditarComponent } from './ingrediente/ingrediente-editar/ingrediente-editar.component';
import { IngredienteDetalleComponent } from './ingrediente/ingrediente-detalle/ingrediente-detalle.component';
import { MenuListaComponent } from './menu/menu-lista/menu-lista.component';
import { MenuCrearComponent } from './menu/menu-crear/menu-crear.component';
import { MenuEditarComponent } from './menu/menu-editar/menu-editar.component';
import { ProveedorListaComponent } from './proveedor/proveedor-lista/proveedor-lista.component';
import { ProveedorCrearComponent } from './proveedor/proveedor-crear/proveedor-crear.component';
import { ProveedorEditarComponent } from './proveedor/proveedor-editar/proveedor-editar.component';
import { ProveedorDetalleComponent } from './proveedor/proveedor-detalle/proveedor-detalle.component';
import { MenuDetalleComponent } from './menu/menu-detalle/menu-detalle.component';
import { ListarReportesComponent } from './reportes/listar-reportes/listar-reportes.component';
import { RestauranteListarComponent } from './restaurante/restaurante-listar/restaurante-listar.component';
import { RestauranteCrearComponent } from './restaurante/restaurante-crear/restaurante-crear.component';
import { RestauranteEditarComponent } from './restaurante/restaurante-editar/restaurante-editar.component';
import { RestauranteDetalleComponent } from './restaurante/restaurante-detalle/restaurante-detalle.component';
import { ReporteCompraComponent } from './reportes/reporte-compra/reporte-compra.component';
import { ChefListarComponent } from './chef/chef-listar/chef-listar.component';
import { ChefCrearComponent } from './chef/chef-crear/chef-crear.component';
import { ChefDetalleComponent } from './chef/chef-detalle/chef-detalle.component';
import { ChefEditarComponent } from './chef/chef-editar/chef-editar.component';

const routes: Routes = [
  { path: '', component: UsuarioLoginComponent, pathMatch: 'full' },
  { path: 'registro', component: UsuarioRegistroComponent, pathMatch: 'full' },
  { path: 'recetas', component: RecetaListaComponent, pathMatch: 'full' },
  { path: 'receta/crear', component: RecetaCrearComponent, pathMatch: 'full' },
  {
    path: 'receta/editar/:id',
    component: RecetaEditarComponent,
    pathMatch: 'full',
  },
  {
    path: 'receta/detalle/:id',
    component: RecetaDetalleComponent,
    pathMatch: 'full',
  },
  { path: 'menus', component: MenuListaComponent, pathMatch: 'full' },
  { path: 'menu/crear', component: MenuCrearComponent, pathMatch: 'full' },
  {
    path: 'menu/detalle/:id',
    component: MenuDetalleComponent,
    pathMatch: 'full',
  },
  {
    path: 'menu/editar/:id',
    component: MenuEditarComponent,
    pathMatch: 'full',
  },
  {
    path: 'ingredientes',
    component: IngredienteListaComponent,
    pathMatch: 'full',
  },
  {
    path: 'ingrediente/crear',
    component: IngredienteCrearComponent,
    pathMatch: 'full',
  },
  {
    path: 'ingrediente/editar/:id',
    component: IngredienteEditarComponent,
    pathMatch: 'full',
  },
  {
    path: 'ingrediente/detalle/:id',
    component: IngredienteDetalleComponent,
    pathMatch: 'full',
  },
  {
    path: 'proveedores',
    component: ProveedorListaComponent,
    pathMatch: 'full',
  },
  {
    path: 'proveedor/crear',
    component: ProveedorCrearComponent,
    pathMatch: 'full',
  },
  {
    path: 'proveedor/editar/:id',
    component: ProveedorEditarComponent,
    pathMatch: 'full',
  },
  {
    path: 'proveedor/detalle/:id',
    component: ProveedorDetalleComponent,
    pathMatch: 'full',
  },
  {
    path: 'chefs',
    component: ChefListarComponent,
    pathMatch: 'full',
  },
  {
    path: 'chef/crear',
    component: ChefCrearComponent,
    pathMatch: 'full',
  },
  {
    path: 'chef/editar/:id',
    component: ChefEditarComponent,
    pathMatch: 'full',
  },
  {
    path: 'chef/detalle/:id',
    component: ChefDetalleComponent,
    pathMatch: 'full',
  },
  { path: 'reportes', component: ListarReportesComponent, pathMatch: 'full' },
  {
    path: 'restaurantes',
    component: RestauranteListarComponent,
    pathMatch: 'full',
  },
  {
    path: 'restaurante/crear',
    component: RestauranteCrearComponent,
    pathMatch: 'full',
  },
  {
    path: 'restaurante/editar/:id',
    component: RestauranteEditarComponent,
    pathMatch: 'full',
  },
  {
    path: 'restaurante/detalle/:id',
    component: RestauranteDetalleComponent,
    pathMatch: 'full',
  },
  {
    path: 'reportecompra/:id',
    component: ReporteCompraComponent,
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
