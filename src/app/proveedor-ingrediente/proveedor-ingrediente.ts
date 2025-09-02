import { Ingrediente } from './../ingrediente/ingrediente';

export class ProveedorIngrediente {
    id: number;
    precio: number;
    ingrediente: Ingrediente

    public constructor(id: number, precio: number, ingrediente: Ingrediente) {
        this.id = id;
        this.precio = precio;
        this.ingrediente = ingrediente;
    }

}