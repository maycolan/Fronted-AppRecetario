import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProveedorService } from '../proveedor.service';
import { Proveedor } from '../proveedor';
import { Ingrediente } from 'src/app/ingrediente/ingrediente';

@Component({
  selector: 'app-proveedor-detalle',
  templateUrl: './proveedor-detalle.component.html',
  styleUrls: ['./proveedor-detalle.component.css'],
})
export class ProveedorDetalleComponent implements OnInit {
  proveedor: Proveedor;
  listaIngredientes: Ingrediente[];

  constructor(
    private proveedorService: ProveedorService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const idProveedor = parseInt(this.route.snapshot.params['id']);

    // Obtener proveedor
    this.proveedorService.darProveedor(idProveedor).subscribe((prov) => {
      this.proveedor = prov;
      this.listaIngredientes = prov.ingredientes.map((i) => i.ingrediente);
    });
  }

  getColor(calificacion: number | string | null | undefined): string {
    const n = Number(calificacion);
    if (isNaN(n)) return 'c3';
    const v = Math.max(1, Math.min(5, Math.round(n)));
    return `c${v}`;
  }
}
