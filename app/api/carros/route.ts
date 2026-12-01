import { errorResponse, parseCarroInput, upstream } from "@/lib/carros-upstream"

export async function GET() {
  try {
    const carros = await upstream("")
    return Response.json(Array.isArray(carros) ? carros : [])
  } catch (error) {
    return errorResponse(error)
  }
}

export async function POST(request: Request) {
  const dados = parseCarroInput(await request.json().catch(() => null))
  if (!dados) {
    return Response.json({ error: "Marca e modelo são obrigatórios." }, { status: 400 })
  }
  try {
    const carro = await upstream("", { method: "POST", body: JSON.stringify(dados) })
    return Response.json(carro, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
