import Anthropic from '@anthropic-ai/sdk'

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export async function generateComparison(
  productA: Record<string, unknown>,
  productB: Record<string, unknown>,
  category: string
): Promise<ReadableStream> {
  const categoryPrompts: Record<string, string> = {
    smartphones: `You are a tech expert comparing smartphones. Analyze the following two smartphones and provide a detailed verdict covering:
1. Performance winner
2. Camera comparison
3. Battery life winner
4. Value for money
5. Who should buy each device (use cases)
6. Final recommendation

Be concise, data-driven, and helpful.`,
    laptops: `You are a tech expert comparing laptops. Analyze the following two laptops and provide a detailed verdict covering:
1. Performance and productivity winner
2. Display quality comparison
3. Battery life and portability
4. Value for money
5. Best use cases for each (gaming, creative work, business, students)
6. Final recommendation`,
    'ai-tools': `You are an AI industry expert comparing AI tools/models. Analyze the following two AI tools and provide a detailed verdict covering:
1. Capabilities comparison
2. Best use cases for each
3. Pricing value
4. Accuracy and reliability
5. Ecosystem and integrations
6. Final recommendation for different user types`,
  }

  const systemPrompt = categoryPrompts[category] || categoryPrompts.smartphones

  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const stream = anthropic.messages.stream({
          model: 'claude-sonnet-4-6',
          max_tokens: 1024,
          system: systemPrompt,
          messages: [
            {
              role: 'user',
              content: `Compare these two ${category}:

**Product A:** ${JSON.stringify(productA, null, 2)}

**Product B:** ${JSON.stringify(productB, null, 2)}

Provide your expert verdict.`,
            },
          ],
        })

        for await (const chunk of stream) {
          if (
            chunk.type === 'content_block_delta' &&
            chunk.delta.type === 'text_delta'
          ) {
            controller.enqueue(encoder.encode(chunk.delta.text))
          }
        }

        controller.close()
      } catch (error) {
        controller.error(error)
      }
    },
  })

  return stream
}

export async function generateQuickVerdict(
  productA: string,
  productB: string,
  category: string,
  specs: Record<string, unknown>
): Promise<string> {
  const message = await anthropic.messages.create({
    model: 'claude-haiku-4-5',
    max_tokens: 256,
    messages: [
      {
        role: 'user',
        content: `Give a one-paragraph quick verdict comparing ${productA} vs ${productB} (${category}). Key specs: ${JSON.stringify(specs)}. Be direct and actionable.`,
      },
    ],
  })

  const content = message.content[0]
  return content.type === 'text' ? content.text : ''
}
