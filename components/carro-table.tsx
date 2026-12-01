"use client"

import {
  AlertCircle,
  Car,
  Loader2,
  Pencil,
  RotateCw,
  Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DeleteCarroDialog } from "@/components/delete-carro-dialog"
import type { Carro } from "@/lib/types"

type CarroTableProps = {
  carros: Carro[]
  isLoading: boolean
  erro: string | null
  onTentarNovamente: () => void
  carroEmEdicaoId: number | null
  onEditar: (carro: Carro) => void
  onExcluir: (id: number) => void
}

export function CarroTable({
  carros,
  isLoading,
  erro,
  onTentarNovamente,
  carroEmEdicaoId,
  onEditar,
  onExcluir,
}: CarroTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Carros cadastrados</CardTitle>
        <CardDescription>
          {isLoading
            ? "Carregando..."
            : carros.length === 1
              ? "1 carro na lista"
              : `${carros.length} carros na lista`}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {erro && (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="flex items-center gap-2">
              <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
              {erro}
            </span>
            <Button size="sm" variant="outline" onClick={onTentarNovamente}>
              <RotateCw data-icon="inline-start" />
              Tentar novamente
            </Button>
          </div>
        )}
        {isLoading ? (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Carregando carros...
          </div>
        ) : carros.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed py-12 text-center">
            <Car className="size-8 text-muted-foreground" aria-hidden="true" />
            <p className="text-sm font-medium">Nenhum carro cadastrado</p>
            <p className="text-sm text-muted-foreground">
              Use o formulário para adicionar o primeiro.
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">ID</TableHead>
                <TableHead>Marca</TableHead>
                <TableHead>Modelo</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {carros.map((carro) => (
                <TableRow
                  key={carro.id}
                  data-state={carro.id === carroEmEdicaoId ? "selected" : undefined}
                >
                  <TableCell className="font-mono text-muted-foreground">
                    {carro.id}
                  </TableCell>
                  <TableCell className="font-medium">{carro.marca}</TableCell>
                  <TableCell>{carro.modelo}</TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => onEditar(carro)}
                        aria-label={`Editar ${carro.marca} ${carro.modelo}`}
                      >
                        <Pencil />
                      </Button>
                      <DeleteCarroDialog
                        carro={carro}
                        onConfirmar={() => onExcluir(carro.id)}
                        trigger={
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            className="text-destructive hover:text-destructive"
                            aria-label={`Excluir ${carro.marca} ${carro.modelo}`}
                          >
                            <Trash2 />
                          </Button>
                        }
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
