export interface FipeItem {
    codigo: string,
    nome: string,
}

export interface Marca extends FipeItem { }

export interface Modelo extends FipeItem { }

export interface Ano extends FipeItem { }