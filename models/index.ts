export interface FipeItem {
    codigo: string,
    nome: string,
}

export interface Marca extends FipeItem { }

export interface Modelo extends FipeItem { }

export interface Ano extends FipeItem { }

export interface Veiculo {
    Valor: string
    Marca: string
    Modelo: string
    AnoModelo: number
    Combustivel: string
    CodigoFipe: string
    MesReferencia: string
    SiglaCombustivel: string
}