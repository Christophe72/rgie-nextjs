import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  const items = await prisma.regleRGIE.findMany({ orderBy: { id: 'asc' } })
  return NextResponse.json(items)
}

export async function POST(request: Request) {
  const body = await request.json()
  const created = await prisma.regleRGIE.create({ data: body })
  return NextResponse.json(created, { status: 201 })
}
