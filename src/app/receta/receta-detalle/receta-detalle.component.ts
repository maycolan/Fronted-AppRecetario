import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Receta } from '../receta';
import { RecetaService } from '../receta.service';

@Component({
  selector: 'app-receta-detalle',
  templateUrl: './receta-detalle.component.html',
  styleUrls: ['./receta-detalle.component.css']
})
export class RecetaDetalleComponent implements OnInit {

  recetaDetalle: Receta | null = null;

  constructor(
    private toastr: ToastrService,
    private route: ActivatedRoute,
    private recetaService: RecetaService
  ) { }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.recetaService.darReceta(id).subscribe(
        (receta) => {
          // Normalizamos los valores numéricos
          receta.duracion = Number(receta.duracion);
          receta.ingredientes = receta.ingredientes.map(i => ({
            ...i,
            cantidad: Number(i.cantidad)
          }));

          // Asignamos la receta y formateamos la preparación
          this.recetaDetalle = receta;
          this.recetaDetalle.preparacion = this.recetaDetalle.preparacion.replace(/\n/g, '<br/>');
        },
        (error) => {
          this.toastr.error('Error', 'No se pudo cargar la receta. ' + error.message);
        }
      );
    }
  }
}
