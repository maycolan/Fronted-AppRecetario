import { Ingrediente } from './../ingrediente/ingrediente';

export class ProveedorIngrediente {
    id: number;
    precio: number;
    fecha: Date;
    ingrediente: Ingrediente

    public constructor(id: number, precio: number, ingrediente: Ingrediente) {
        this.id = id;
        this.precio = precio;
        this.fecha = new Date();
        this.ingrediente = ingrediente;
    }

}