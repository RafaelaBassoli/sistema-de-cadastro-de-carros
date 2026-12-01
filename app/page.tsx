import { Car } from "lucide-react"
import { CarrosManager } from "@/components/carros-manager"

export default function Page() {
  return (
    <main className="min-h-svh bg-muted/40">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10 md:py-16">
        <header className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Car className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-balance">
              Cadastro de Carros
            </h1>
            <p className="text-sm text-muted-foreground">
              Cadastre, liste, edite e exclua carros.
            </p>
          </div>
        </header>
        <CarrosManager />
      </div>
    </main>
  )
}
