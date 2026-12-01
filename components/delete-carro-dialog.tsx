"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import type { Carro } from "@/lib/types"

type DeleteCarroDialogProps = {
  carro: Carro
  trigger: React.ReactElement
  onConfirmar: () => void
}

export function DeleteCarroDialog({
  carro,
  trigger,
  onConfirmar,
}: DeleteCarroDialogProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={trigger} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir carro?</AlertDialogTitle>
          <AlertDialogDescription>
            {`O carro ${carro.marca} ${carro.modelo} (#${carro.id}) será removido da lista.`}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onConfirmar}>
            Excluir
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
