import {
  errorResponse,
  parseCarroInput,
  parseId,
  upstream,
} from "@/lib/carros-upstream"

type Context = { params: Promise<{ id: string }> }

export async function PUT(request: Request, { params }: Context) {
  const id = parseId((await params).id)
  if (!id) return Response.json({ error: "ID inválido." }, { status: 400 })

  const dados = parseCarroInput(await request.json().catch(() => null))
  if (!dados) {
    return Response.json({ error: "Marca e modelo são obrigatórios." }, { status: 400 })
  }
  try {
    const carro = await upstream(`/${id}`, {
      method: "PUT",
      body: JSON.stringify({ id: Number(id), ...dados }),
    })
    return Response.json(carro ?? { id: Number(id), ...dados })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const id = parseId((await params).id)
  if (!id) return Response.json({ error: "ID inválido." }, { status: 400 })
  try {
    await upstream(`/${id}`, { method: "DELETE" })
    return new Response(null, { status: 204 })
  } catch (error) {
    return errorResponse(error)
  }
}
