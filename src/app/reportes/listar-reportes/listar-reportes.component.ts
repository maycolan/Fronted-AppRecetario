import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { IngredienteProveedorHistorial } from '../ingrediente-proveedor-historial';
import { ReportesService } from '../reportes.service';

@Component({
  selector: 'app-listar-reportes',
  templateUrl: './listar-reportes.component.html',
  styleUrls: ['./listar-reportes.component.css'],
})
export class ListarReportesComponent implements OnInit {
  historialPrecios: IngredienteProveedorHistorial[] = [];
  historialPaginado: IngredienteProveedorHistorial[] = [];

  textoBusqueda: string = '';
  tamanoPagina: number = 10;
  pagina: number = 1;

  constructor(
    private toastr: ToastrService,
    private reportesService: ReportesService
  ) {}

  ngOnInit() {}

  generarHistorialPrecios(): void {
    this.reportesService.darHistorialPrecios().subscribe({
      next: (historial) => {
        this.historialPrecios = historial;
        console.log(this.historialPrecios);
        this.actualizarTabla();
        this.toastr.success('Historial cargado correctamente');
      },
      error: (err) => {
        console.error(err);
        this.toastr.error('Error al cargar historial');
      },
    });
  }

  actualizarTabla() {
    // Filtrar por búsqueda
    let filtrado = this.historialPrecios.filter((h) => {
      const proveedor = h.ingrediente_proveedor?.proveedor?.nombre || '';
      const ingrediente = h.ingrediente_proveedor?.ingrediente?.nombre || '';
      return (
        proveedor.toLowerCase().includes(this.textoBusqueda.toLowerCase()) ||
        ingrediente.toLowerCase().includes(this.textoBusqueda.toLowerCase())
      );
    });

    // Paginación
    const inicio = (this.pagina - 1) * this.tamanoPagina;
    const fin = inicio + this.tamanoPagina;
    this.historialPaginado = filtrado.slice(inicio, fin);
  }

  get paginasTotales() {
    return Array(
      Math.ceil(
        this.historialPrecios.filter((h) => {
          const proveedor = h.ingrediente_proveedor?.proveedor?.nombre || '';
          const ingrediente =
            h.ingrediente_proveedor?.ingrediente?.nombre || '';
          return (
            proveedor
              .toLowerCase()
              .includes(this.textoBusqueda.toLowerCase()) ||
            ingrediente.toLowerCase().includes(this.textoBusqueda.toLowerCase())
          );
        }).length / this.tamanoPagina
      )
    )
      .fill(0)
      .map((_, i) => i + 1);
  }

  cambiarPagina(p: number) {
    if (p < 1) return;
    this.pagina = p;
    this.actualizarTabla();
  }

  cambiarTamanoPagina() {
    this.pagina = 1;
    this.actualizarTabla();
  }
}
