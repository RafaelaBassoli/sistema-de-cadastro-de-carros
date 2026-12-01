"use client"

import { useState } from "react"
import useSWR from "swr"
import { CarroForm } from "@/components/carro-form"
import { CarroTable } from "@/components/carro-table"
import {
  CARROS_KEY,
  atualizarCarro,
  criarCarro,
  excluirCarro,
  listarCarros,
} from "@/lib/carros-client"
import type { Carro, CarroInput } from "@/lib/types"

export function CarrosManager() {
  const { data, error, isLoading, mutate } = useSWR(CARROS_KEY, listarCarros)
  const [carroEmEdicao, setCarroEmEdicao] = useState<Carro | null>(null)
  const [erroExclusao, setErroExclusao] = useState<string | null>(null)

  async function handleSubmit(dados: CarroInput) {
    if (carroEmEdicao) {
      await atualizarCarro(carroEmEdicao.id, dados)
      setCarroEmEdicao(null)
    } else {
      await criarCarro(dados)
    }
    await mutate()
  }

  async function handleExcluir(id: number) {
    setErroExclusao(null)
    try {
      await mutate(
        async (atual) => {
          await excluirCarro(id)
          return atual?.filter((c) => c.id !== id)
        },
        {
          optimisticData: (atual) => atual?.filter((c) => c.id !== id) ?? [],
          rollbackOnError: true,
          revalidate: true,
        },
      )
      if (carroEmEdicao?.id === id) setCarroEmEdicao(null)
    } catch (e) {
      setErroExclusao(e instanceof Error ? e.message : "Erro ao excluir.")
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-start">
      <CarroForm
        carroEmEdicao={carroEmEdicao}
        onSubmit={handleSubmit}
        onCancelarEdicao={() => setCarroEmEdicao(null)}
      />
      <CarroTable
        carros={data ?? []}
        isLoading={isLoading}
        erro={error?.message ?? erroExclusao}
        onTentarNovamente={() => mutate()}
        carroEmEdicaoId={carroEmEdicao?.id ?? null}
        onEditar={setCarroEmEdicao}
        onExcluir={handleExcluir}
      />
    </div>
  )
}
