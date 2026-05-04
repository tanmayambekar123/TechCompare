import { NextRequest } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

export const maxDuration = 60

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productA, productB, category } = body

    if (!productA || !productB) {
      return new Response(JSON.stringify({ error: 'productA and productB are required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey || apiKey === 'your-anthropic-api-key') {
      // Return a mock response if no API key
      const mockVerdict = `## Mock AI Verdict (No API Key Configured)

**Set up your ANTHROPIC_API_KEY in .env to get real AI verdicts!**

### Performance Comparison
Based on the specifications provided, both products offer competitive features in their respective price ranges.

### Key Differences
- Product specifications vary across several important metrics
- Price-to-performance ratio should be your primary consideration
- Consider your specific use case when making a decision

### Recommendations
- **For Performance**: Choose the product with higher benchmark scores
- **For Value**: Consider the total cost of ownership
- **For Longevity**: Check software support commitments

### Final Verdict
Both products are solid choices depending on your priorities. Add your ANTHROPIC_API_KEY to .env for a detailed AI-powered analysis comparing these specific products.`

      const encoder = new TextEncoder()
      const stream = new ReadableStream({
        async start(controller) {
          const words = mockVerdict.split(' ')
          for (const word of words) {
            controller.enqueue(encoder.encode(word + ' '))
            await new Promise((resolve) => setTimeout(resolve, 20))
          }
          controller.close()
        },
      })

      return new Response(stream, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Transfer-Encoding': 'chunked',
          'Cache-Control': 'no-cache',
        },
      })
    }

    const anthropic = new Anthropic({ apiKey })

    const categoryPrompts: Record<string, string> = {
      smartphones: `You are a smartphone expert. Compare these two phones covering:
1. **Performance** - chipset, benchmark results
2. **Camera System** - quality, features, low-light
3. **Battery Life** - capacity, efficiency, charging speed
4. **Display & Design** - quality, build, feel
5. **Software & Updates** - OS experience, longevity
6. **Value for Money** - pricing vs features
7. **Who Should Buy Each** - gaming, photography, business, students
8. **Final Verdict** - clear recommendation

Be specific, data-driven, and helpful. Use markdown formatting.`,
      laptops: `You are a laptop expert. Compare these two laptops covering:
1. **Performance** - CPU/GPU benchmarks, real-world tasks
2. **Display Quality** - resolution, color accuracy, brightness
3. **Battery Life & Portability** - runtime, weight
4. **Build Quality** - keyboard, trackpad, materials
5. **Software & Ecosystem** - OS, available software
6. **Value for Money** - price vs performance
7. **Best Use Cases** - gaming, creative, business, students
8. **Final Verdict** - clear recommendation

Be specific and practical. Use markdown formatting.`,
      'ai-tools': `You are an AI industry expert. Compare these two AI tools covering:
1. **Core Capabilities** - what each excels at
2. **Model Quality** - accuracy, reasoning, creativity
3. **Pricing & Value** - free tiers, paid plans, API costs
4. **Use Cases** - coding, writing, research, creative
5. **API & Integration** - developer access, plugins
6. **Limitations** - where each falls short
7. **Who Should Use Each** - developers, writers, researchers, casual users
8. **Final Verdict** - recommendation by user type

Be honest about limitations. Use markdown formatting.`,
    }

    const systemPrompt =
      categoryPrompts[category] ||
      `You are a tech expert. Compare these two products covering key specs, use cases, and provide a clear recommendation. Use markdown formatting.`

    const nameA = (productA?.model || productA?.name || 'Product A') as string
    const nameB = (productB?.model || productB?.name || 'Product B') as string

    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const messageStream = anthropic.messages.stream({
            model: 'claude-sonnet-4-6',
            max_tokens: 1200,
            system: systemPrompt,
            messages: [
              {
                role: 'user',
                content: `Compare **${nameA}** vs **${nameB}** (${category}).

**${nameA} Specs:**
${JSON.stringify(productA, null, 2)}

**${nameB} Specs:**
${JSON.stringify(productB, null, 2)}

Provide your comprehensive expert verdict.`,
              },
            ],
          })

          for await (const chunk of messageStream) {
            if (
              chunk.type === 'content_block_delta' &&
              chunk.delta.type === 'text_delta'
            ) {
              controller.enqueue(encoder.encode(chunk.delta.text))
            }
          }

          controller.close()
        } catch (streamError) {
          controller.error(streamError)
        }
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
        'Cache-Control': 'no-cache',
      },
    })
  } catch (error) {
    console.error('AI verdict error:', error)
    return new Response(
      JSON.stringify({ error: 'Failed to generate AI verdict' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
