"use client"

import { useState } from "react"
import { Loader2, Plus, Save, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Carro, CarroInput } from "@/lib/types"

type CarroFormProps = {
  carroEmEdicao: Carro | null
  onSubmit: (dados: CarroInput) => Promise<void>
  onCancelarEdicao: () => void
}

export function CarroForm({
  carroEmEdicao,
  onSubmit,
  onCancelarEdicao,
}: CarroFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{carroEmEdicao ? "Editar carro" : "Cadastrar carro"}</CardTitle>
        <CardDescription>
          {carroEmEdicao
            ? `Alterando o carro #${carroEmEdicao.id}`
            : "Preencha os dados para adicionar um novo carro."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <CarroFormFields
          key={carroEmEdicao?.id ?? "novo"}
          carroEmEdicao={carroEmEdicao}
          onSubmit={onSubmit}
          onCancelarEdicao={onCancelarEdicao}
        />
      </CardContent>
    </Card>
  )
}

function CarroFormFields({
  carroEmEdicao,
  onSubmit,
  onCancelarEdicao,
}: CarroFormProps) {
  const [marca, setMarca] = useState(carroEmEdicao?.marca ?? "")
  const [modelo, setModelo] = useState(carroEmEdicao?.modelo ?? "")
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const dados = { marca: marca.trim(), modelo: modelo.trim() }
    if (!dados.marca || !dados.modelo || enviando) return
    setEnviando(true)
    setErro(null)
    try {
      await onSubmit(dados)
      if (!carroEmEdicao) {
        setMarca("")
        setModelo("")
      }
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao salvar o carro.")
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="marca">Marca</Label>
        <Input
          id="marca"
          placeholder="Ex.: Toyota"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          required
          autoComplete="off"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="modelo">Modelo</Label>
        <Input
          id="modelo"
          placeholder="Ex.: Corolla"
          value={modelo}
          onChange={(e) => setModelo(e.target.value)}
          required
          autoComplete="off"
        />
      </div>
      {erro && (
        <p role="alert" className="text-sm text-destructive">
          {erro}
        </p>
      )}
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button type="submit" className="flex-1" disabled={enviando}>
          {enviando ? (
            <>
              <Loader2 data-icon="inline-start" className="animate-spin" />
              Salvando...
            </>
          ) : carroEmEdicao ? (
            <>
              <Save data-icon="inline-start" />
              Salvar alterações
            </>
          ) : (
            <>
              <Plus data-icon="inline-start" />
              Cadastrar
            </>
          )}
        </Button>
        {carroEmEdicao && (
          <Button type="button" variant="outline" onClick={onCancelarEdicao}>
            <X data-icon="inline-start" />
            Cancelar
          </Button>
        )}
      </div>
    </form>
  )
}
