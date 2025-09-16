import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ColumnaConfig } from '../../tabla-app/tabla/tabla.component';
import { Restaurante } from '../restaurante';
import { RestauranteService } from '../restaurante.service';

@Component({
  selector: 'app-restaurante-listar',
  templateUrl: './restaurante-listar.component.html',
  styleUrls: ['./restaurante-listar.component.css'],
})
export class RestauranteListarComponent implements OnInit {
  @Input() modoSeleccion = false;
  @Input() mostrarEncabezado: boolean = true;
  @Input() titulo = 'Restaurantes';
  @Input() subtitulo = 'Selecciona el restaurante que deseas administrar';

  @Output() seleccionar = new EventEmitter<Restaurante>();

  restaurantes: Restaurante[] = [];
  restauranteSeleccionado: Restaurante | null = null;

  columnasTabla: ColumnaConfig[] = [
    { campo: 'nombre', encabezado: 'Nombre', ordenable: true },
    { campo: 'direccion', encabezado: 'Dirección', ordenable: true },
    { campo: 'telefono', encabezado: 'Teléfono' },
    { campo: 'horario_atencion', encabezado: 'Horario' },
    { campo: 'tipo_comida', encabezado: 'Tipo de comida', ordenable: true },
    { campo: 'accion', encabezado: 'Acciones', tipo: 'accion', clase: 'text-center' },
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
    if (this.modoSeleccion) return; // en modo selección no mostramos/accionamos crear
    this.routerPath.navigate(['/restaurante/crear']);
  }

  // 👉 Unificamos el click: si está en modo selección, emitimos; si no, navegamos
  clickCard(restaurante: Restaurante): void {
    if (this.modoSeleccion) {
      this.restauranteSeleccionado = restaurante;
      this.seleccionar.emit(restaurante);
    } else {
      this.verRestaurante(restaurante.id as any);
    }
  }

  verRestaurante(id: string): void {
    this.routerPath.navigate(['/restaurante/detalle', id]);
  }

  // 👉 Para marcar visualmente la card seleccionada en modo selección
  isSeleccionado(r: Restaurante) {
    return this.modoSeleccion && this.restauranteSeleccionado?.id === r.id;
  }
}
