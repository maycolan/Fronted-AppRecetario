import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { RestauranteService } from '../restaurante.service';
import { Restaurante } from '../restaurante';

@Component({
  selector: 'app-restaurante-crear',
  templateUrl: './restaurante-crear.component.html',
  styleUrls: ['./restaurante-crear.component.css'],
})
export class RestauranteCrearComponent implements OnInit {
  restauranteForm: FormGroup;
  tiposComida: string[] = [
    'Colombiana',
    'Italiana',
    'Mexicana',
    'China',
    'Japonesa',
    'India',
    'Vegetariana',
    'Vegana',
    'Rápida',
    'Fusión',
  ];

  constructor(
    private formBuilder: FormBuilder,
    private routerPath: Router,
    private toastr: ToastrService,
    private restauranteService: RestauranteService
  ) {}

  ngOnInit(): void {
    this.restauranteForm = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      direccion: ['', [Validators.required]],
      telefono: [
        '',
        [Validators.required, Validators.pattern('^[+0-9 ()-]{7,20}$')],
      ],
      horario_atencion: ['', [Validators.required]],
      tipo_comida: ['', [Validators.required]],
    });
  }

  crearRestaurante(restaurante: Restaurante): void {
    if (this.restauranteForm.valid) {
      this.restauranteService
        .crearRestaurante(this.restauranteForm.value)
        .subscribe(
          (restaurante) => {
            this.toastr.success('Restaurante creado exitosamente');
            this.restauranteForm.reset();
            this.routerPath.navigate(['/restaurantes']);
          },
          (error) => {
            if (error.statusText === 'Unauthorized') {
              this.toastr.error('No autorizado');
            } else {
              this.toastr.error('Error al crear restaurante');
            }
          }
        );
    } else {
      this.toastr.warning('Por favor, complete el formulario correctamente');
    }
  }

  cancelarRestaurante(): void {
    this.restauranteForm.reset();
    this.routerPath.navigate(['/restaurantes']);
  }
}
