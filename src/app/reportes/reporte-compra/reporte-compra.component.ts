import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReporteCompra } from '../reporte-compra.model';
import { ReportesService } from '../reportes.service';

@Component({
  selector: 'app-reporte-compra',
  templateUrl: './reporte-compra.component.html',
  styleUrls: ['./reporte-compra.component.css'],
})
export class ReporteCompraComponent implements OnInit {
  reporte: ReporteCompra | null = null;
  cargando: boolean = false;
  error: string | null = null;
  idMenu: number = 0;

  constructor(
    private route: ActivatedRoute,
    private reporteService: ReportesService
  ) {}

  ngOnInit(): void {
    // Obtener idMenu desde la ruta
    this.idMenu = Number(this.route.snapshot.paramMap.get('id'));
    if (this.idMenu) {
      this.cargarReporte(this.idMenu);
    } else {
      this.error = 'ID de menú no proporcionado';
    }
  }

  cargarReporte(idMenu: number): void {
    this.cargando = true;
    this.error = null;

    this.reporteService.darReporteCompra(idMenu).subscribe({
      next: (data: ReporteCompra) => {
        this.reporte = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar reporte:', err);
        this.error = 'No se pudo cargar el reporte';
        this.cargando = false;
      },
    });
  }
}
