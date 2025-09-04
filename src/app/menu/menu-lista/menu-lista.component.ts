// menu-lista.component.ts (versión refactorizada)
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Menu } from '../menu';
import { MenuService } from '../menu.service';
// Importa las interfaces directamente del componente de la tabla
import { AccionTabla, ColumnaConfig } from '../../tabla-app/tabla/tabla.component'

@Component({
  selector: 'app-menu-lista',
  templateUrl: './menu-lista.component.html',
  styleUrls: ['./menu-lista.component.css']
})
export class MenuListaComponent implements OnInit {

  menus: Menu[] = [];
  menuSeleccionado: Menu | null = null;
  
  columnasTabla: ColumnaConfig[] = [
    { campo: 'nombre', encabezado: 'Nombre', ordenable: true },
    { campo: 'fechainicio', encabezado: 'Fecha inicio', ordenable: true, tipo: 'fecha' },
    { campo: 'fechafin', encabezado: 'Fecha fin', ordenable: true, tipo: 'fecha' },
    { campo: 'recetas', encabezado: 'Recetas', tipo: 'accion' },
    { campo: 'accion', encabezado: 'Acción', tipo: 'accion', clase: 'text-center' }
  ];

  constructor(
    private menuService: MenuService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarMenus();
  }

  cargarMenus() {
    this.menuService.darMenus().subscribe({
      next: (datos) => {
        this.menus = datos["menus"];
      },
      error: (err) => {
        console.error('❌ Error al cargar los menús', err);
      }
    });
  }

  manejarAccion(evento: AccionTabla) {
    switch (evento.accion) {
      case 'crear':
        this.router.navigate(['/menu/crear']);
        break;
      case 'editar':
        this.router.navigate(['/menu/editar', evento.datos.id]);
        break;
      case 'eliminar':
        this.menuSeleccionado = evento.datos;
        break;
      case 'verRecetas':
        this.router.navigate(['/menu/editar', evento.datos.id]);
        break;
    }
  }

  confirmarEliminar() {
    if (this.menuSeleccionado) {
      this.menuService.borrarMenu(this.menuSeleccionado.id).subscribe({
        next: () => {
          this.cargarMenus();
        },
        error: (err) => {
          console.error('❌ Error al eliminar el menú', err);
        }
      });
    }
  }
}