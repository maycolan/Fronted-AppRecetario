import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Ingrediente } from '../ingrediente';
import { IngredienteService } from '../ingrediente.service';

@Component({
  selector: 'app-ingrediente-editar',
  templateUrl: './ingrediente-editar.component.html',
  styleUrls: ['./ingrediente-editar.component.css']
})
export class IngredienteEditarComponent implements OnInit {

  ingrediente: Ingrediente;
  ingredienteForm: FormGroup;
  proveedores: any[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private router: ActivatedRoute,
    private routerPath: Router,
    private toastr: ToastrService,
    private ingredienteService: IngredienteService
  ) { }

  ngOnInit() {
    const idIngrediente = parseInt(this.router.snapshot.params['id']);
    this.ingredienteService.darIngrediente(idIngrediente).subscribe((ingrediente) => {
      this.ingrediente = ingrediente;

      // proveedores asociados a este ingrediente
      this.proveedores = ingrediente.proveedores.map((p: any) => p.proveedor);

      this.ingredienteForm = this.formBuilder.group({
        id: [this.ingrediente.id, []],
        nombre: [this.ingrediente.nombre, [Validators.required, Validators.minLength(2)]],
        proveedorId: [this.ingrediente.mejor_proveedor?.id || null, [Validators.required]]
      });
    });
  }

  editarIngrediente(ingrediente: Ingrediente): void {
    this.ingredienteService.editarIngrediente(ingrediente).subscribe(() => {
      this.toastr.success("Información editada", "Confirmation");
      this.ingredienteForm.reset();
      this.routerPath.navigate(['/ingredientes/']);
    },
    error => {
      if (error.statusText === "UNAUTHORIZED") {
        this.toastr.error("Su sesión ha caducado, por favor vuelva a iniciar sesión.", "Error");
      } else if (error.statusText === "UNPROCESSABLE ENTITY") {
        this.toastr.error("No hemos podido identificarlo, por favor vuelva a iniciar sesión.", "Error");
      } else {
        this.toastr.error("Ha ocurrido un error. " + error.message, "Error");
      }
    });
  }

  cancelarIngrediente(): void {
    this.ingredienteForm.reset();
    this.routerPath.navigate(['/ingredientes/']);
  }

  seleccionarMasBarato(): void {
  if (this.proveedores.length > 0) {
    const proveedorMasBarato = this.proveedores.reduce((prev, curr) =>
      prev.precio < curr.precio ? prev : curr
    );
    this.ingredienteForm.get('proveedorId')?.setValue(proveedorMasBarato.id);
    this.toastr.info(`Proveedor más barato seleccionado: ${proveedorMasBarato.nombre}`, "Info");
  }
}

}
