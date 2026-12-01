import "server-only"
import type { CarroInput } from "@/lib/types"

export class UpstreamError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message)
  }
}

function baseUrl() {
  const url = process.env.CARROS_API_URL
  if (!url) {
    throw new UpstreamError(
      "A variável CARROS_API_URL não está configurada.",
      500,
    )
  }
  return url.replace(/\/+$/, "")
}

export async function upstream(path: string, init?: RequestInit) {
  let response: Response
  try {
    response = await fetch(`${baseUrl()}${path}`, {
      ...init,
      headers: {
        Accept: "application/json",
        ...(init?.body ? { "Content-Type": "application/json" } : {}),
        ...init?.headers,
      },
      cache: "no-store",
    })
  } catch (error) {
    if (error instanceof UpstreamError) throw error
    throw new UpstreamError("Não foi possível conectar à API de carros.", 502)
  }

  if (!response.ok) {
    throw new UpstreamError(
      `A API de carros respondeu com status ${response.status}.`,
      response.status >= 500 ? 502 : response.status,
    )
  }

  const text = await response.text()
  return text ? JSON.parse(text) : null
}

export function parseCarroInput(body: unknown): CarroInput | null {
  if (!body || typeof body !== "object") return null
  const { marca, modelo } = body as Record<string, unknown>
  if (typeof marca !== "string" || typeof modelo !== "string") return null
  const dados = { marca: marca.trim(), modelo: modelo.trim() }
  if (!dados.marca || !dados.modelo) return null
  if (dados.marca.length > 100 || dados.modelo.length > 100) return null
  return dados
}

export function parseId(id: string) {
  return /^\d+$/.test(id) ? id : null
}

export function errorResponse(error: unknown) {
  const status = error instanceof UpstreamError ? error.status : 500
  const message =
    error instanceof UpstreamError ? error.message : "Erro inesperado."
  return Response.json({ error: message }, { status })
}
