import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

// Definición de las interfaces dentro del mismo archivo
export interface ColumnaConfig {
  campo: string;
  encabezado: string;
  ordenable?: boolean;
  tipo?: 'texto' | 'fecha' | 'accion' | 'calificacion';
  clase?: string;
  formato?: string;
}

// Ahora la interfaz incluye la acción 'detalle'
export interface AccionTabla {
  accion: 'editar' | 'eliminar' | 'crear' | 'detalle';
  datos?: any;
}

@Component({
  selector: 'tabla-app',
  templateUrl: './tabla.component.html',
  styleUrls: ['./tabla.component.css'],
})
export class TablaComponent implements OnInit {
  // Propiedades de entrada y salida
  @Input() datos: any[] = [];
  @Input() columnas: ColumnaConfig[] = [];
  @Input() tituloAccion: string = 'Acción';

  @Input() mostrarBotonCrear: boolean = true;
  @Input() mostrarBotonEliminar: boolean = true;

  @Output() accion = new EventEmitter<AccionTabla>();

  // Propiedades de paginación y ordenamiento
  tamanoPagina: number = 10;
  pagina: number = 1;
  campoOrden: string = '';
  esOrdenAscendente: boolean = true;
  busqueda: string = '';

  constructor() {}

  ngOnInit(): void {
    if (this.columnas.length > 0 && this.columnas[0].ordenable) {
      this.campoOrden = this.columnas[0].campo;
    }
  }

  // Lógica de filtrado
  get datosFiltrados() {
    if (!this.busqueda) {
      return this.datos;
    }
    return this.datos.filter((item) =>
      Object.values(item).some((val) =>
        String(val).toLowerCase().includes(this.busqueda.toLowerCase())
      )
    );
  }

  // Lógica de ordenamiento
  get datosOrdenados() {
    const ordenables = [...this.datosFiltrados];
    if (!this.campoOrden) {
      return ordenables;
    }

    return ordenables.sort((a, b) => {
      let valorA = a[this.campoOrden];
      let valorB = b[this.campoOrden];

      if (typeof valorA === 'string' && typeof valorB === 'string') {
        return this.esOrdenAscendente
          ? valorA.localeCompare(valorB)
          : valorB.localeCompare(valorA);
      }

      if (valorA < valorB) return this.esOrdenAscendente ? -1 : 1;
      if (valorA > valorB) return this.esOrdenAscendente ? 1 : -1;
      return 0;
    });
  }

  // Lógica de paginación
  get datosPaginados() {
    const inicio = (this.pagina - 1) * this.tamanoPagina;
    return this.datosOrdenados.slice(inicio, inicio + this.tamanoPagina);
  }

  // Lógica para el paginador
  get paginasTotales() {
    if (!this.datosFiltrados) return [];
    const pageCount = Math.ceil(this.datosFiltrados.length / this.tamanoPagina);
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }

  // Métodos del componente
  cambiarCriterioDeOrden(campo: string) {
    if (this.campoOrden === campo) {
      this.esOrdenAscendente = !this.esOrdenAscendente;
    } else {
      this.campoOrden = campo;
      this.esOrdenAscendente = true;
    }
    this.pagina = 1;
  }

  // Nuevo método para manejar el clic en la fila
  manejarClickFila(fila: any) {
    this.accion.emit({ accion: 'detalle', datos: fila });
  }

  getColor(valor: any): string {
    const num = Number(valor);
    return `c${num}`; // genera c1, c2, ..., c5 según el valor
  }
}
