import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import {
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

  crearRestaurante() {
    this.routerPath.navigate(['/restaurante/crear']);
  }

  verRestaurante(id: string): void {
    this.routerPath.navigate(['/restaurante/detalle', id]);
  }
}
