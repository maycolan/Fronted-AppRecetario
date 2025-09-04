import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProveedorService } from '../proveedor.service';
import { Proveedor } from '../proveedor';
import { Ingrediente } from 'src/app/ingrediente/ingrediente';
import { IngredienteService } from 'src/app/ingrediente/ingrediente.service';
import { ProveedorIngrediente } from 'src/app/proveedor-ingrediente/proveedor-ingrediente';

@Component({
  selector: 'app-proveedor-editar',
  templateUrl: './proveedor-editar.component.html',
  styleUrls: ['./proveedor-editar.component.css'],
})
export class ProveedorEditarComponent implements OnInit {
  proveedor: Proveedor;
  proveedorForm: FormGroup = {} as FormGroup;
  ingredientesSubForm: FormArray = {} as FormArray;
  listaIngredientes: Ingrediente[];

  constructor(
    private formBuilder: FormBuilder,
    private router: ActivatedRoute,
    private routerPath: Router,
    private toastr: ToastrService,
    private proveedorService: ProveedorService,
    private ingredienteService: IngredienteService
  ) {}

  ngOnInit() {
    const idProveedor = parseInt(this.router.snapshot.params['id']);

    this.ingredienteService.darIngredientes().subscribe((ingredientes) => {
      this.listaIngredientes = ingredientes;

      this.proveedorService.darProveedor(idProveedor).subscribe((proveedor) => {
        this.proveedor = proveedor;
        this.ingredientesSubForm = this.formBuilder.array([]);

        for (var proveedorIngrediente of this.proveedor.ingredientes) {
          this.adicionarElemento(
            proveedorIngrediente.id,
            proveedorIngrediente.ingrediente.id,
            proveedorIngrediente.precio
          );
        }

        this.proveedorForm = this.formBuilder.group({
          id: [this.proveedor.id],
          nombre: [this.proveedor.nombre, Validators.required],
          cedula: [this.proveedor.cedula, Validators.required],
          telefono: [this.proveedor.telefono, Validators.required],
          correo: [this.proveedor.correo, Validators.required],
          direccion: [this.proveedor.direccion, Validators.required],
          calificacion: [this.proveedor.calificacion, Validators.required],
          ingredientes: this.ingredientesSubForm,
        });
      });
    });
  }

  editarProveedor(cambioProveedor: Proveedor): void {
    console.log(cambioProveedor);
    this.proveedorService.editarProveedor(cambioProveedor).subscribe(
      (proveedor) => {
        this.toastr.success(
          'El proveedor ha sido editado exitosamente',
          'Edición de proveedor'
        );
        this.proveedorForm.reset();
        this.routerPath.navigate(['/proveedores']);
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

  adicionarElemento(id: number, idIngrediente: number, precio: number): void {
    const filaNueva = this.formBuilder.group({
      id: [id, Validators.required],
      precio: [Number(precio), Validators.required],
      idIngrediente: [idIngrediente, Validators.required],
    });
    this.ingredientesSubForm.push(filaNueva);
  }

  cancelarProveedor(): void {
    this.routerPath.navigate(['/proveedores']);
  }

  adicionarIngrediente(): void {
    const filaNueva = this.formBuilder.group({
      id: [0, Validators.required],
      precio: [0, Validators.required],
      idIngrediente: [0, Validators.required],
    });
    this.ingredientesSubForm.push(filaNueva);
  }

  eliminarIngrediente(index: number): void {
    this.ingredientesSubForm.removeAt(index);
  }
}
