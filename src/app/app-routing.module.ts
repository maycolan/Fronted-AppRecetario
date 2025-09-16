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
import { RoleGuard } from './auth/role.guard';
import { RecetaCompartirComponent } from './receta/receta-compartir/receta-compartir.component';


const routes: Routes = [
  { path: '', component: UsuarioLoginComponent, pathMatch: 'full' },
  { path: 'registro', component: UsuarioRegistroComponent, pathMatch: 'full' },

  // --- Recetas ---
  {
    path: 'recetas',
    component: RecetaListaComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['chef', 'admin'] }
  },
  {
    path: 'receta/crear',
    component: RecetaCrearComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'receta/editar/:id',
    component: RecetaEditarComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },

  // --- Menús ---
  {
    path: 'menus',
    component: MenuListaComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['chef', 'admin'] }
  },
  {
    path: 'menu/crear',
    component: MenuCrearComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['chef', 'admin'] }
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
    canActivate: [RoleGuard],
    data: { expectedRoles: ['chef', 'admin'] }
  },
  {
    path: 'menu/editar/:id',
    component: MenuEditarComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['chef', 'admin'] }
  },

  // --- Ingredientes ---
  {
    path: 'ingredientes',
    component: IngredienteListaComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['chef', 'admin'] }
  },
  {
    path: 'ingrediente/crear',
    component: IngredienteCrearComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'ingrediente/editar/:id',
    component: IngredienteEditarComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'ingrediente/detalle/:id',
    component: IngredienteDetalleComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },

  // --- Proveedores ---
  {
    path: 'proveedores',
    component: ProveedorListaComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'proveedor/crear',
    component: ProveedorCrearComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'proveedor/editar/:id',
    component: ProveedorEditarComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'proveedor/detalle/:id',
    component: ProveedorDetalleComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },

  // --- Chefs ---
  {
    path: 'chefs',
    component: ChefListarComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'chef/crear',
    component: ChefCrearComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'chef/editar/:id',
    component: ChefEditarComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'chef/detalle/:id',
    component: ChefDetalleComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },

  // --- Reportes ---
  {
    path: 'reportes',
    component: ListarReportesComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'reportecompra/:id',
    component: ReporteCompraComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },

  // --- Restaurantes ---
  {
    path: 'restaurantes',
    component: RestauranteListarComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'restaurante/crear',
    component: RestauranteCrearComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'restaurante/editar/:id',
    component: RestauranteEditarComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'restaurante/detalle/:id',
    component: RestauranteDetalleComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['admin'] }
  },
  {
    path: 'receta/compartir/:id',
    component: RecetaCompartirComponent,
    pathMatch: 'full',
    canActivate: [RoleGuard],
    data: { expectedRoles: ['chef', 'admin'] }
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
