import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RestauranteService } from '../restaurante.service';
import { Restaurante } from '../restaurante';

@Component({
  selector: 'app-restaurante-detalle',
  templateUrl: './restaurante-detalle.component.html',
  styleUrls: ['./restaurante-detalle.component.css']
})
export class RestauranteDetalleComponent implements OnInit {
  restaurante: Restaurante | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private restauranteService: RestauranteService
  ) {}

  ngOnInit(): void {

    const idRestaurante = parseInt(this.route.snapshot.params['id'], 10);

    this.restauranteService.darRestaurante(idRestaurante).subscribe(
      (restaurante) => {
        this.restaurante = restaurante;
      },
      (error) => {
        console.error('Error al cargar el restaurante:', error);
      }
    );
  }

  editarRestaurante(): void {
    if (this.restaurante) {
      this.router.navigate(['/restaurante/editar', this.restaurante.id]);
    }
  }
}
