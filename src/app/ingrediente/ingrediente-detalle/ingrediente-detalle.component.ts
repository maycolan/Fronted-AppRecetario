import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IngredienteService } from '../ingrediente.service';
import { Ingrediente } from '../ingrediente';
import { ProveedorIngrediente } from 'src/app/proveedor-ingrediente/proveedor-ingrediente';

@Component({
  selector: 'app-ingrediente-detalle',
  templateUrl: './ingrediente-detalle.component.html',
  styleUrls: ['./ingrediente-detalle.component.css']
})
export class IngredienteDetalleComponent implements OnInit {
  ingrediente!: Ingrediente;
  listaProveedores: ProveedorIngrediente[] = []; // mantenemos la relación completa

  constructor(
    private ingredienteService: IngredienteService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const idIngrediente = parseInt(this.route.snapshot.params['id']);

    this.ingredienteService.darIngrediente(idIngrediente).subscribe((ing) => {
      this.ingrediente = ing;

      // Guardamos la relación completa Proveedor-Ingrediente
      this.listaProveedores = ing.proveedores;

      // Calculamos el mejor proveedor según el precio
      if (this.listaProveedores.length > 0) {
        const mejor = this.listaProveedores.reduce((prev, curr) => prev.precio < curr.precio ? prev : curr);
        this.ingrediente.mejor_proveedor = mejor.proveedor;
        this.ingrediente.mejor_precio = mejor.precio;
      }
    });
  }
}
