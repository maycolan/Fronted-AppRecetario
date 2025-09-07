import { ProveedorIngrediente } from "../proveedor-ingrediente/proveedor-ingrediente";
import { Proveedor } from "../proveedor/proveedor";

export class Ingrediente {
  id: number;
  nombre: string;
  unidad: string;
  mejor_precio: number;
  mejor_proveedor: Proveedor;
  proveedores: ProveedorIngrediente[]

  public constructor(id: number, nombre: string, unidad: string, mejor_precio: number, proveedor: Proveedor) {
    this.id = id;
    this.nombre = nombre;
    this.unidad = unidad;
    this.mejor_precio = mejor_precio || null;
    this.mejor_proveedor = proveedor || null;
    this.proveedores = []
  }

}
