import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProveedorService } from '../proveedor.service';
import { Proveedor } from '../proveedor';

@Component({
  selector: 'app-proveedor-lista',
  templateUrl: './proveedor-lista.component.html',
  styleUrls: ['./proveedor-lista.component.css']
})
export class ProveedorListaComponent implements OnInit {

  proveedores:Array<Proveedor> = []

  constructor(
      private formBuilder: FormBuilder,
      private routerPath: Router,
      private toastr: ToastrService,
      private proveedorService: ProveedorService
    ) { }

    ngOnInit() {
        this.proveedorService.darProveedores().subscribe((proveedores) => {
            this.proveedores = proveedores;
        });
    }

    crearProveedor():void{
      this.routerPath.navigate(['/proveedor/crear/']);
    }

    editarProveedor(id: number): void {
      this.routerPath.navigate(['/proveedor/editar/', id]);
    }

    verDetalleProveedor(id: number): void {
      this.routerPath.navigate(['/proveedor/detalle/', id]);
    }

}
