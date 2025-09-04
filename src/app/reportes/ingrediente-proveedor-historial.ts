import { ProveedorIngrediente } from './../proveedor-ingrediente/proveedor-ingrediente';

export class IngredienteProveedorHistorial {
  fecha: Date;
  precio: string;
  ingrediente_proveedor: ProveedorIngrediente;

  constructor(
    fecha: string,
    precio: string,
    ingrediente_proveedor: ProveedorIngrediente
  ) {
    this.fecha = new Date(fecha); // convierte string de la API a Date
    this.precio = precio;
    this.ingrediente_proveedor = ingrediente_proveedor;
  }
}
