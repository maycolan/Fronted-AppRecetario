import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Receta } from '../receta';
import { RecetaService } from '../receta.service';
import {
  AccionTabla,
  ColumnaConfig,
} from '../../tabla-app/tabla/tabla.component';

@Component({
  selector: 'app-receta-lista',
  templateUrl: './receta-lista.component.html',
  styleUrls: ['./receta-lista.component.css'],
})
export class RecetaListaComponent implements OnInit {
  recetas: Array<Receta> = [];
  recetaElegida: Receta | undefined;

  columnasTabla: ColumnaConfig[] = [
    { campo: 'nombre', encabezado: 'Nombre', ordenable: true },
    { campo: 'duracion', encabezado: 'Horas preparación', ordenable: true },
    { campo: 'porcion', encabezado: '# personas', ordenable: true },
    { campo: 'accion', encabezado: 'Acciones', tipo: 'accion' },
  ];

  constructor(
    private routerPath: Router,
    private router: ActivatedRoute,
    private toastr: ToastrService,
    private recetaService: RecetaService
  ) {}

  ngOnInit() {
    this.cargarRecetas();
  }

  cargarRecetas(): void {
    this.recetaService.darRecetas().subscribe(
      (recetas) => {
        this.recetas = recetas;
      },
      (error) => {
        if (error.statusText === 'UNAUTHORIZED') {
          this.toastr.error(
            'Error',
            'Su sesión ha caducado, por favor vuelva a iniciar sesión.'
          );
        } else if (error.statusText === 'UNPROCESSABLE ENTITY') {
          this.toastr.error(
            'Error',
            'No hemos podido identificarlo, por favor vuelva a iniciar sesión.'
          );
        } else {
          this.toastr.error('Error', 'Ha ocurrido un error. ' + error.message);
        }
      }
    );
  }

  manejarAccion(evento: AccionTabla): void {
    switch (evento.accion) {
      case 'crear':
        this.routerPath.navigate(['/receta/crear/']);
        break;
      case 'editar':
        this.routerPath.navigate(['/receta/editar/' + evento.datos.id]);
        break;
      case 'eliminar':
        this.recetaElegida = evento.datos;
        break;
      case 'detalle':
        this.recetaElegida = evento.datos;
        break;
    }
  }

  confirmarBorrado(): void {
    if (this.recetaElegida) {
      this.recetaService.borrarReceta(this.recetaElegida.id).subscribe(
        (receta) => {
          this.toastr.success('Confirmation', 'Registro eliminado de la lista');
          this.cargarRecetas();
        },
        (error) => {
          if (error.statusText === 'UNAUTHORIZED') {
            this.toastr.error(
              'Error',
              'Su sesión ha caducado, por favor vuelva a iniciar sesión.'
            );
          } else if (error.statusText === 'UNPROCESSABLE ENTITY') {
            this.toastr.error(
              'Error',
              'No hemos podido identificarlo, por favor vuelva a iniciar sesión.'
            );
          } else {
            this.toastr.error(
              'Error',
              'Ha ocurrido un error. ' + error.message
            );
          }
        }
      );
    }
  }
}
