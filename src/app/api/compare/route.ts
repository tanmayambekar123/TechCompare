import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const slugA = searchParams.get('a')
  const slugB = searchParams.get('b')
  const category = searchParams.get('category')

  if (!slugA || !slugB) {
    return NextResponse.json(
      { error: 'Both product slugs (a, b) are required' },
      { status: 400 }
    )
  }

  try {
    let productA = null
    let productB = null
    let detectedCategory = category

    if (!detectedCategory || detectedCategory === 'smartphones') {
      productA = await prisma.smartphone
        .findUnique({ where: { slug: slugA } })
        .catch(() => null)
      productB = await prisma.smartphone
        .findUnique({ where: { slug: slugB } })
        .catch(() => null)
      if (productA && productB) detectedCategory = 'smartphones'
    }

    if (!productA || !productB) {
      if (!detectedCategory || detectedCategory === 'laptops') {
        productA = await prisma.laptop
          .findUnique({ where: { slug: slugA } })
          .catch(() => null)
        productB = await prisma.laptop
          .findUnique({ where: { slug: slugB } })
          .catch(() => null)
        if (productA && productB) detectedCategory = 'laptops'
      }
    }

    if (!productA || !productB) {
      if (!detectedCategory || detectedCategory === 'ai-tools') {
        productA = await prisma.aITool
          .findUnique({ where: { slug: slugA } })
          .catch(() => null)
        productB = await prisma.aITool
          .findUnique({ where: { slug: slugB } })
          .catch(() => null)
        if (productA && productB) detectedCategory = 'ai-tools'
      }
    }

    if (!productA || !productB) {
      return NextResponse.json(
        { error: 'One or both products not found' },
        { status: 404 }
      )
    }

    // Update comparison view count (fire and forget)
    const comparisonSlug = `${slugA}-vs-${slugB}`
    prisma.comparison
      .upsert({
        where: { slug: comparisonSlug },
        create: {
          slug: comparisonSlug,
          productA: slugA,
          productB: slugB,
          category: detectedCategory || 'unknown',
          views: 1,
        },
        update: { views: { increment: 1 } },
      })
      .catch(() => {})

    return NextResponse.json({
      productA,
      productB,
      category: detectedCategory,
    })
  } catch (error) {
    console.error('Compare API error:', error)
    return NextResponse.json(
      { error: 'Database not connected. Set up DATABASE_URL in .env' },
      { status: 500 }
    )
  }
}
