"use client"

import { useState } from "react"
import { CarroForm } from "@/components/carro-form"
import { CarroTable } from "@/components/carro-table"
import type { Carro, CarroInput } from "@/lib/types"

const carrosIniciais: Carro[] = [
  { id: 1, marca: "Toyota", modelo: "Corolla" },
  { id: 2, marca: "Honda", modelo: "Civic" },
  { id: 3, marca: "Volkswagen", modelo: "Golf" },
]

export function CarrosManager() {
  const [carros, setCarros] = useState<Carro[]>(carrosIniciais)
  const [carroEmEdicao, setCarroEmEdicao] = useState<Carro | null>(null)

  function handleSubmit(dados: CarroInput) {
    if (carroEmEdicao) {
      setCarros((atual) =>
        atual.map((c) => (c.id === carroEmEdicao.id ? { ...c, ...dados } : c)),
      )
      setCarroEmEdicao(null)
      return
    }
    setCarros((atual) => {
      const proximoId = atual.reduce((max, c) => Math.max(max, c.id), 0) + 1
      return [...atual, { id: proximoId, ...dados }]
    })
  }

  function handleExcluir(id: number) {
    setCarros((atual) => atual.filter((c) => c.id !== id))
    if (carroEmEdicao?.id === id) setCarroEmEdicao(null)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-start">
      <CarroForm
        carroEmEdicao={carroEmEdicao}
        onSubmit={handleSubmit}
        onCancelarEdicao={() => setCarroEmEdicao(null)}
      />
      <CarroTable
        carros={carros}
        carroEmEdicaoId={carroEmEdicao?.id ?? null}
        onEditar={setCarroEmEdicao}
        onExcluir={handleExcluir}
      />
    </div>
  )
}
