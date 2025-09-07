import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { RestauranteService } from '../restaurante.service';
import { Restaurante } from '../restaurante';

@Component({
  selector: 'app-restaurante-editar',
  templateUrl: './restaurante-editar.component.html',
  styleUrls: ['./restaurante-editar.component.css'],
})
export class RestauranteEditarComponent implements OnInit {
  restaurante: Restaurante;
  restauranteForm: FormGroup = {} as FormGroup;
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
    private route: ActivatedRoute,
    private routerPath: Router,
    private toastr: ToastrService,
    private restauranteService: RestauranteService
  ) {}

  ngOnInit() {
    const idRestaurante = parseInt(this.route.snapshot.params['id']);

    this.restauranteService
      .darRestaurante(idRestaurante)
      .subscribe((restaurante) => {
        this.restaurante = restaurante;

        this.restauranteForm = this.formBuilder.group({
          id: [this.restaurante.id],
          nombre: [this.restaurante.nombre, Validators.required],
          direccion: [this.restaurante.direccion, Validators.required],
          telefono: [this.restaurante.telefono, Validators.required],
          horario_atencion: [
            this.restaurante.horario_atencion,
            Validators.required,
          ],
          tipo_comida: [this.restaurante.tipo_comida, Validators.required],
        });
      });
  }

  editarRestaurante(cambioRestaurante: Restaurante): void {
    this.restauranteService.editarRestaurante(cambioRestaurante).subscribe(
      () => {
        this.toastr.success(
          'El restaurante ha sido editado exitosamente',
          'Edición de restaurante'
        );
        this.restauranteForm.reset();
        this.routerPath.navigate(['/restaurantes']);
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

  cancelarRestaurante(): void {
    this.routerPath.navigate(['/restaurantes']);
  }
}
