import type { Carro, CarroInput } from "@/lib/types"

export const CARROS_KEY = "/api/carros"

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: init?.body ? { "Content-Type": "application/json" } : undefined,
  })
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.error ?? "Falha na comunicação com a API.")
  }
  return response.status === 204 ? (undefined as T) : response.json()
}

export const listarCarros = (url: string) => request<Carro[]>(url)

export const criarCarro = (dados: CarroInput) =>
  request<Carro>(CARROS_KEY, { method: "POST", body: JSON.stringify(dados) })

export const atualizarCarro = (id: number, dados: CarroInput) =>
  request<Carro>(`${CARROS_KEY}/${id}`, {
    method: "PUT",
    body: JSON.stringify(dados),
  })

export const excluirCarro = (id: number) =>
  request<void>(`${CARROS_KEY}/${id}`, { method: "DELETE" })
