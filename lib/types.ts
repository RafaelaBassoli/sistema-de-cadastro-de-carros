export type Carro = {
  id: number
  marca: string
  modelo: string
}

export type CarroInput = Omit<Carro, "id">
