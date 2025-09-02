// Importaciones de Angular y otras librerías necesarias
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Menu } from '../menu';
import { MenuService } from '../menu.service';

/**
 * Componente para mostrar la lista de menús.
 * Permite buscar, ordenar, paginar, crear, editar y eliminar menús.
 */
@Component({
  selector: 'app-menu-lista',
  templateUrl: './menu-lista.component.html',
  styleUrls: ['./menu-lista.component.css']
})
export class MenuListaComponent implements OnInit {

  /** Lista completa de menús obtenida del servicio */
  menus: Menu[] = [];
  /** Texto de búsqueda para filtrar menús por nombre */
  textoBusqueda: string = '';
  /** Cantidad de filas por página */
  tamanoPagina: number = 10;
  /** Página actual de la paginación */
  pagina: number = 1;

  /** Campo por el que se ordena la tabla */
  campoOrden: string = 'nombre';
  /** Indica si el orden es ascendente */
  esOrdenAscendente: boolean = true;

  /** Menú seleccionado para eliminar */
  menuSeleccionado: Menu | null = null;

  /**
   * Constructor: inyecta el servicio de menús y el router para navegación.
   * @param menuService Servicio para operaciones CRUD de menús
   * @param router Servicio de navegación
   */
  constructor(
    private menuService: MenuService,
    private router: Router
  ) {}

  /**
   * Hook de inicialización del componente.
   * Carga la lista de menús al iniciar.
   */
  ngOnInit(): void {
    this.cargarMenus();
  }

  /**
   * Obtiene los menús desde el servicio y los almacena en la propiedad 'menus'.
   */
  cargarMenus() {
    this.menuService.darMenus().subscribe({
      next: (datos) => {
        console.log('📦 Datos recibidos:', datos);
        this.menus = datos["menus"];
      },
      error: (err) => {
        console.error('❌ Error al cargar los menús', err);
      }
    });
  }

  /**
   * Devuelve la lista de menús filtrados por el texto de búsqueda.
   */
  get menusFiltrados() {
    let resultado = this.menus;
    if (this.textoBusqueda) {
      resultado = resultado.filter(m =>
        m.nombre.toLowerCase().includes(this.textoBusqueda.toLowerCase())
      );
    }
    return resultado;
  }

  /**
   * Devuelve la lista de menús filtrados y ordenados según el campo y dirección seleccionados.
   */
  get menusOrdenados() {
    return [...this.menusFiltrados].sort((a, b) => {
      let valorA = a[this.campoOrden];
      let valorB = b[this.campoOrden];

      // Si el campo es fecha, convertir a objeto Date para comparar
      if (this.campoOrden === 'fechainicio' || this.campoOrden === 'fechafin') {
        valorA = new Date(valorA);
        valorB = new Date(valorB);
      }

      if (valorA < valorB) return this.esOrdenAscendente ? -1 : 1;
      if (valorA > valorB) return this.esOrdenAscendente ? 1 : -1;
      return 0;
    });
  }

  /**
   * Devuelve la lista de menús ordenados y paginados según la página y tamaño seleccionados.
   */
  get menusPaginados() {
    const inicio = (this.pagina - 1) * this.tamanoPagina;
    return this.menusOrdenados.slice(inicio, inicio + this.tamanoPagina);
  }

  /**
   * Cambia el criterio de ordenamiento de la tabla.
   * Si el campo es el mismo, invierte la dirección; si es diferente, lo selecciona y pone ascendente.
   * @param campo Campo por el que se ordenará
   */
  cambiarCriterioDeOrden(campo: string) {
    if (this.campoOrden === campo) {
      this.esOrdenAscendente = !this.esOrdenAscendente;
    } else {
      this.campoOrden = campo;
      this.esOrdenAscendente = true;
    }
  }

  /**
   * Navega a la vista de creación de menú.
   */
  irACrearMenu() {
    this.router.navigate(['/menu/crear']);
  }

  /**
   * Navega a la vista de detalle/edición del menú seleccionado.
   * @param id ID del menú
   */
  verDetalle(id: number) {
    this.router.navigate(['/menu/editar', id]);
  }

  /**
   * Navega a la vista de edición del menú seleccionado.
   * @param id ID del menú
   */
  editarMenu(id: number) {
    this.router.navigate(['/menu/editar', id]);
  }

  /**
   * Abre el modal de confirmación para eliminar el menú seleccionado.
   * @param menu Menú a eliminar
   */
  abrirModal(menu: Menu) {
    this.menuSeleccionado = menu;
    // Bootstrap abrirá el modal gracias a data-bs-toggle en el HTML
  }

  /**
   * Confirma y ejecuta la eliminación del menú seleccionado.
   * Refresca la lista tras eliminar.
   */
  confirmarEliminar() {
    if (this.menuSeleccionado) {
      console.log('🗑️ Eliminando menú:', this.menuSeleccionado.nombre);
      this.menuService.borrarMenu(this.menuSeleccionado.id).subscribe({
        next: () => {
          console.log('✅ Menú eliminado');
          this.cargarMenus(); // refresca la lista
        },
        error: (err) => {
          console.error('❌ Error al eliminar el menú', err);
        }
      });
    }
  }

  /**
   * Devuelve el arreglo de páginas totales para la paginación.
   */
  get paginasTotales() {
    if (!this.menusFiltrados) return [];
    const pageCount = Math.ceil(this.menusFiltrados.length / this.tamanoPagina);
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }
}
