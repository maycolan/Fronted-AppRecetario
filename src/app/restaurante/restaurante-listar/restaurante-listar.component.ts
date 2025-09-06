import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import {
  AccionTabla,
  ColumnaConfig,
} from '../../tabla-app/tabla/tabla.component';
import { Restaurante } from '../restaurante';
import { RestauranteService } from '../restaurante.service';

@Component({
  selector: 'app-restaurante-listar',
  templateUrl: './restaurante-listar.component.html',
  styleUrls: ['./restaurante-listar.component.css'],
})
export class RestauranteListarComponent implements OnInit {
  restaurantes: Restaurante[] = [];
  restauranteSeleccionado: Restaurante | null = null;

  columnasTabla: ColumnaConfig[] = [
    { campo: 'nombre', encabezado: 'Nombre', ordenable: true },
    { campo: 'direccion', encabezado: 'Dirección', ordenable: true },
    { campo: 'telefono', encabezado: 'Teléfono' },
    { campo: 'horario_atencion', encabezado: 'Horario' },
    { campo: 'tipo_comida', encabezado: 'Tipo de comida', ordenable: true },
    {
      campo: 'accion',
      encabezado: 'Acciones',
      tipo: 'accion',
      clase: 'text-center',
    },
  ];

  constructor(
    private routerPath: Router,
    private router: ActivatedRoute,
    private toastr: ToastrService,
    private restauranteService: RestauranteService
  ) {}

  ngOnInit(): void {
    this.restauranteService.darRestaurantes().subscribe({
      next: (restaurantes) => {
        this.restaurantes = restaurantes;
      },
      error: () => {
        this.toastr.error('Error al cargar los restaurantes', 'Error');
      },
    });
  }

  manejarAccion(evento: AccionTabla): void {
    switch (evento.accion) {
      case 'crear':
        this.routerPath.navigate(['/restaurante/crear']);
        break;
      case 'editar':
        this.routerPath.navigate(['/restaurante/editar', evento.datos.id]);
        break;
      case 'eliminar':
        this.restauranteSeleccionado = evento.datos;
        break;
    }
  }
}
