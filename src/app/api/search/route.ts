import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const q = searchParams.get('q')

  if (!q || q.trim().length < 2) {
    return NextResponse.json({ results: [] })
  }

  const query = q.trim().toLowerCase()

  try {
    const [smartphones, laptops, aiTools] = await Promise.all([
      prisma.smartphone.findMany({
        where: {
          OR: [
            { model: { contains: query, mode: 'insensitive' } },
            { brand: { contains: query, mode: 'insensitive' } },
            { chipset: { contains: query, mode: 'insensitive' } },
          ],
        },
        select: { id: true, brand: true, model: true, slug: true, price: true },
        take: 5,
      }),
      prisma.laptop.findMany({
        where: {
          OR: [
            { model: { contains: query, mode: 'insensitive' } },
            { brand: { contains: query, mode: 'insensitive' } },
            { cpu: { contains: query, mode: 'insensitive' } },
          ],
        },
        select: { id: true, brand: true, model: true, slug: true, price: true },
        take: 5,
      }),
      prisma.aITool.findMany({
        where: {
          OR: [
            { name: { contains: query, mode: 'insensitive' } },
            { category: { contains: query, mode: 'insensitive' } },
          ],
        },
        select: { id: true, name: true, slug: true, pricing: true },
        take: 5,
      }),
    ])

    const results = [
      ...smartphones.map((s) => ({
        id: s.id,
        name: s.model,
        brand: s.brand,
        slug: s.slug,
        price: s.price,
        category: 'smartphones',
      })),
      ...laptops.map((l) => ({
        id: l.id,
        name: l.model,
        brand: l.brand,
        slug: l.slug,
        price: l.price,
        category: 'laptops',
      })),
      ...aiTools.map((t) => ({
        id: t.id,
        name: t.name,
        slug: t.slug,
        price: null,
        category: 'ai-tools',
      })),
    ]

    return NextResponse.json({ results, query: q })
  } catch (error) {
    console.error('Search error:', error)
    // Return empty results if DB is not connected
    return NextResponse.json({ results: [], error: 'Database not connected' })
  }
}
