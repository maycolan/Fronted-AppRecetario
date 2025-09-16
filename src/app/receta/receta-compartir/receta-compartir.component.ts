import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { RestauranteService } from '../../restaurante/restaurante.service';
import { Restaurante } from '../../restaurante/restaurante';

@Component({
  selector: 'app-receta-compartir',
  templateUrl: './receta-compartir.component.html',
  styleUrls: ['./receta-compartir.component.css']
})
export class RecetaCompartirComponent implements OnInit {
  recetaId!: number;
  seleccionado: Restaurante | null = null;
  cargando = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService,
    private restauranteService: RestauranteService
  ) {}

  ngOnInit(): void {
    this.recetaId = Number(this.route.snapshot.paramMap.get('id'));
  }

  onSeleccionRestaurante(restaurante: Restaurante) {
    this.seleccionado = restaurante;
  }

  compartir() {
    if (!this.seleccionado || !this.recetaId) return;
    const restauranteId = Number(this.seleccionado.id);

    this.cargando = true;
    this.restauranteService.asignarRecetaARestaurante(restauranteId, this.recetaId)
      .subscribe({
        next: () => {
          this.toastr.success('Receta compartida correctamente');
          this.router.navigate(['/receta/detalle', this.recetaId]);
        },
        error: (err) => {
          const msg = err?.error?.mensaje || 'No se pudo compartir la receta';
          this.toastr.error(msg);
          this.cargando = false;
        }
      });
  }

  cancelar() {
    this.router.navigate(['/receta/detalle', this.recetaId]);
  }
}
