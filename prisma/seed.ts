import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Smartphones
  await prisma.smartphone.createMany({
    data: [
      {
        brand: 'Apple',
        model: 'iPhone 16 Pro',
        slug: 'apple-iphone-16-pro',
        chipset: 'Apple A18 Pro',
        ram: [8],
        storage: [128, 256, 512, 1024],
        battery: 3582,
        mainCamera: 48,
        display: '6.3" Super Retina XDR OLED, 2622x1206, 120Hz ProMotion',
        price: 999,
        benchmarkScore: 1620,
        os: 'iOS 18',
        imageUrl: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=400',
        isFeatured: true,
      },
      {
        brand: 'Samsung',
        model: 'Galaxy S25 Ultra',
        slug: 'samsung-galaxy-s25-ultra',
        chipset: 'Snapdragon 8 Elite',
        ram: [12],
        storage: [256, 512, 1024],
        battery: 5000,
        mainCamera: 200,
        display: '6.9" Dynamic AMOLED 2X, 3088x1440, 120Hz',
        price: 1299,
        benchmarkScore: 1580,
        os: 'Android 15 / One UI 7',
        imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400',
        isFeatured: true,
      },
      {
        brand: 'Google',
        model: 'Pixel 9 Pro',
        slug: 'google-pixel-9-pro',
        chipset: 'Google Tensor G4',
        ram: [16],
        storage: [128, 256, 512, 1024],
        battery: 4700,
        mainCamera: 50,
        display: '6.3" LTPO OLED, 2992x1344, 1-120Hz',
        price: 999,
        benchmarkScore: 1120,
        os: 'Android 15',
        imageUrl: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400',
        isFeatured: true,
      },
      {
        brand: 'OnePlus',
        model: 'OnePlus 13',
        slug: 'oneplus-13',
        chipset: 'Snapdragon 8 Elite',
        ram: [12, 16],
        storage: [256, 512],
        battery: 6000,
        mainCamera: 50,
        display: '6.82" LTPO AMOLED, 3168x1440, 1-120Hz',
        price: 899,
        benchmarkScore: 1570,
        os: 'Android 15 / OxygenOS 15',
        imageUrl: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400',
        isFeatured: false,
      },
      {
        brand: 'Xiaomi',
        model: 'Xiaomi 15 Pro',
        slug: 'xiaomi-15-pro',
        chipset: 'Snapdragon 8 Elite',
        ram: [12, 16],
        storage: [256, 512, 1024],
        battery: 6100,
        mainCamera: 50,
        display: '6.73" LTPO AMOLED, 3200x1440, 1-120Hz',
        price: 1099,
        benchmarkScore: 1590,
        os: 'Android 15 / HyperOS 2',
        imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
        isFeatured: false,
      },
      {
        brand: 'Apple',
        model: 'iPhone 16',
        slug: 'apple-iphone-16',
        chipset: 'Apple A18',
        ram: [8],
        storage: [128, 256, 512],
        battery: 3561,
        mainCamera: 48,
        display: '6.1" Super Retina XDR OLED, 2556x1179, 60Hz',
        price: 799,
        benchmarkScore: 1580,
        os: 'iOS 18',
        imageUrl: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=400',
        isFeatured: false,
      },
    ],
    skipDuplicates: true,
  })

  // AI Tools
  await prisma.aITool.createMany({
    data: [
      {
        name: 'ChatGPT',
        slug: 'chatgpt',
        category: 'General AI Assistant',
        pricing: 'Free / $20/mo Pro / $25/mo Plus',
        hasAPI: true,
        features: ['Text generation', 'Code assistance', 'Image generation', 'Web browsing', 'Plugin ecosystem', 'GPT-4o Vision'],
        strengths: ['Huge ecosystem', 'Great for coding', 'DALL-E integration', 'Long context window', 'Plugin marketplace'],
        weaknesses: ['Can hallucinate', 'Slower on free tier', 'Knowledge cutoff'],
        models: ['GPT-4o', 'GPT-4o mini', 'GPT-4 Turbo', 'o1', 'o3'],
        websiteUrl: 'https://chat.openai.com',
        isFeatured: true,
      },
      {
        name: 'Claude',
        slug: 'claude',
        category: 'General AI Assistant',
        pricing: 'Free / $20/mo Pro / $100/mo Team',
        hasAPI: true,
        features: ['Long context (200K tokens)', 'Document analysis', 'Code generation', 'Creative writing', 'Reasoning', 'Artifacts'],
        strengths: ['Best long context', 'Very safe outputs', 'Nuanced reasoning', 'Excellent writing', 'Code artifacts'],
        weaknesses: ['No image generation', 'Smaller ecosystem', 'Rate limits on free'],
        models: ['Claude 3.5 Sonnet', 'Claude 3.5 Haiku', 'Claude 3 Opus', 'Claude Sonnet 4'],
        websiteUrl: 'https://claude.ai',
        isFeatured: true,
      },
      {
        name: 'Gemini',
        slug: 'gemini',
        category: 'General AI Assistant',
        pricing: 'Free / $19.99/mo Advanced',
        hasAPI: true,
        features: ['Google integration', 'Multimodal', 'Real-time web access', 'Gmail/Docs integration', 'Deep Research', '2M context'],
        strengths: ['Google ecosystem', 'Real-time info', 'Multimodal native', 'Deep Research feature', 'Free tier generous'],
        weaknesses: ['Less coding ability', 'Inconsistent quality', 'Privacy concerns'],
        models: ['Gemini 2.0 Flash', 'Gemini 1.5 Pro', 'Gemini Ultra', 'Gemini 2.0 Pro'],
        websiteUrl: 'https://gemini.google.com',
        isFeatured: true,
      },
      {
        name: 'GitHub Copilot',
        slug: 'github-copilot',
        category: 'Code Assistant',
        pricing: 'Free (limited) / $10/mo Individual / $19/mo Business',
        hasAPI: false,
        features: ['IDE integration', 'Code completion', 'Chat in IDE', 'PR summaries', 'Multi-file edits', 'CLI assistance'],
        strengths: ['Best IDE integration', 'Context-aware', 'GitHub integration', 'Multiple models', 'Security scanning'],
        weaknesses: ['Subscription required', 'IDE only', 'Sometimes off-target'],
        models: ['GPT-4o', 'Claude 3.5 Sonnet', 'Gemini 1.5 Pro'],
        websiteUrl: 'https://github.com/features/copilot',
        isFeatured: false,
      },
      {
        name: 'Midjourney',
        slug: 'midjourney',
        category: 'Image Generation',
        pricing: '$10/mo Basic / $30/mo Standard / $60/mo Pro',
        hasAPI: false,
        features: ['Photorealistic images', 'Artistic styles', 'Variations', 'Upscaling', 'Style tuning', 'Discord bot'],
        strengths: ['Best image quality', 'Artistic output', 'Active community', 'Style consistency', 'V6 quality'],
        weaknesses: ['Discord-only', 'No API', 'Learning curve', 'No free tier'],
        models: ['Midjourney V6.1', 'Niji V6', 'Midjourney V5.2'],
        websiteUrl: 'https://midjourney.com',
        isFeatured: false,
      },
      {
        name: 'Perplexity AI',
        slug: 'perplexity-ai',
        category: 'Research Assistant',
        pricing: 'Free / $20/mo Pro',
        hasAPI: true,
        features: ['Real-time search', 'Source citations', 'Deep research', 'File upload', 'Pro search', 'API access'],
        strengths: ['Always up-to-date', 'Cited sources', 'Great research', 'Fast responses', 'Multi-model'],
        weaknesses: ['Limited creativity', 'Not for coding', 'Pro needed for best features'],
        models: ['Claude 3.5 Sonnet', 'GPT-4o', 'Llama 3.1', 'Sonar Pro'],
        websiteUrl: 'https://perplexity.ai',
        isFeatured: false,
      },
    ],
    skipDuplicates: true,
  })

  // Laptops
  await prisma.laptop.createMany({
    data: [
      {
        brand: 'Apple',
        model: 'MacBook Pro 14" M4 Pro',
        slug: 'apple-macbook-pro-14-m4-pro',
        cpu: 'Apple M4 Pro (12-core)',
        gpu: 'Apple M4 Pro (20-core GPU)',
        ram: [24, 48],
        storage: [512, 1024, 2048],
        displaySize: 14.2,
        batteryLife: 22,
        weight: 1.55,
        price: 1999,
        benchmarkScore: 3800,
        os: 'macOS Sequoia',
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
        isFeatured: true,
      },
      {
        brand: 'Dell',
        model: 'XPS 15 9530',
        slug: 'dell-xps-15-9530',
        cpu: 'Intel Core i9-13900H',
        gpu: 'NVIDIA RTX 4070',
        ram: [16, 32, 64],
        storage: [512, 1024, 2048],
        displaySize: 15.6,
        batteryLife: 13,
        weight: 1.86,
        price: 1799,
        benchmarkScore: 2900,
        os: 'Windows 11 Pro',
        imageUrl: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400',
        isFeatured: true,
      },
      {
        brand: 'Lenovo',
        model: 'ThinkPad X1 Carbon Gen 12',
        slug: 'lenovo-thinkpad-x1-carbon-gen-12',
        cpu: 'Intel Core Ultra 7 165U',
        gpu: 'Intel Arc Graphics',
        ram: [16, 32, 64],
        storage: [512, 1024, 2048],
        displaySize: 14.0,
        batteryLife: 15,
        weight: 1.12,
        price: 1649,
        benchmarkScore: 2100,
        os: 'Windows 11 Pro',
        imageUrl: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400',
        isFeatured: false,
      },
      {
        brand: 'ASUS',
        model: 'ROG Zephyrus G16',
        slug: 'asus-rog-zephyrus-g16',
        cpu: 'AMD Ryzen 9 8945HS',
        gpu: 'NVIDIA RTX 4090',
        ram: [16, 32],
        storage: [1024, 2048],
        displaySize: 16.0,
        batteryLife: 10,
        weight: 1.95,
        price: 2499,
        benchmarkScore: 4200,
        os: 'Windows 11 Home',
        imageUrl: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400',
        isFeatured: true,
      },
      {
        brand: 'HP',
        model: 'Spectre x360 14',
        slug: 'hp-spectre-x360-14',
        cpu: 'Intel Core Ultra 7 155H',
        gpu: 'Intel Arc Graphics',
        ram: [16, 32],
        storage: [512, 1024, 2048],
        displaySize: 14.0,
        batteryLife: 17,
        weight: 1.41,
        price: 1399,
        benchmarkScore: 2000,
        os: 'Windows 11 Home',
        imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
        isFeatured: false,
      },
      {
        brand: 'Microsoft',
        model: 'Surface Laptop 6',
        slug: 'microsoft-surface-laptop-6',
        cpu: 'Intel Core Ultra 7 165H',
        gpu: 'Intel Arc Graphics',
        ram: [16, 32, 64],
        storage: [256, 512, 1024],
        displaySize: 13.5,
        batteryLife: 19,
        weight: 1.34,
        price: 1299,
        benchmarkScore: 2150,
        os: 'Windows 11 Home',
        imageUrl: 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=400',
        isFeatured: false,
      },
    ],
    skipDuplicates: true,
  })

  // Comparisons
  await prisma.comparison.createMany({
    data: [
      {
        slug: 'apple-iphone-16-pro-vs-samsung-galaxy-s25-ultra',
        productA: 'apple-iphone-16-pro',
        productB: 'samsung-galaxy-s25-ultra',
        category: 'smartphones',
        views: 15420,
      },
      {
        slug: 'chatgpt-vs-claude',
        productA: 'chatgpt',
        productB: 'claude',
        category: 'ai-tools',
        views: 23100,
      },
      {
        slug: 'apple-macbook-pro-14-m4-pro-vs-dell-xps-15-9530',
        productA: 'apple-macbook-pro-14-m4-pro',
        productB: 'dell-xps-15-9530',
        category: 'laptops',
        views: 8930,
      },
      {
        slug: 'apple-iphone-16-pro-vs-google-pixel-9-pro',
        productA: 'apple-iphone-16-pro',
        productB: 'google-pixel-9-pro',
        category: 'smartphones',
        views: 12300,
      },
      {
        slug: 'claude-vs-gemini',
        productA: 'claude',
        productB: 'gemini',
        category: 'ai-tools',
        views: 9870,
      },
    ],
    skipDuplicates: true,
  })

  // Blog Posts
  await prisma.blogPost.createMany({
    data: [
      {
        title: 'iPhone 16 Pro vs Samsung Galaxy S25 Ultra: Complete 2025 Comparison',
        slug: 'iphone-16-pro-vs-samsung-galaxy-s25-ultra-2025',
        content: `# iPhone 16 Pro vs Samsung Galaxy S25 Ultra: Which Should You Buy in 2025?

The flagship smartphone war of 2025 is fiercer than ever. Apple's iPhone 16 Pro and Samsung's Galaxy S25 Ultra represent the pinnacle of mobile technology, each with distinct philosophies and strengths.

## Design & Build Quality

The iPhone 16 Pro features Apple's signature titanium frame with a new desert titanium color option, while the S25 Ultra sports a refined rectangular design with its integrated S Pen. Both phones feel premium, but they serve different aesthetics.

## Performance

Apple's A18 Pro chip continues to dominate in single-core performance with a Geekbench 6 score of over 3,500 single-core. The Snapdragon 8 Elite in the S25 Ultra closes the gap significantly, scoring around 3,100 in the same test.

## Camera System

Samsung's 200MP main sensor sounds impressive on paper, but Apple's computational photography pipeline often produces more natural, consistent results. The S25 Ultra wins in zoom capabilities with its periscope zoom system.

## Battery Life

The S25 Ultra's 5,000mAh battery with 45W fast charging beats the iPhone 16 Pro's 3,582mAh battery in endurance. However, Apple Silicon's efficiency means real-world differences are smaller than spec sheets suggest.

## Verdict

Choose the iPhone 16 Pro if you're in the Apple ecosystem, value software longevity, and prefer a more compact flagship. Choose the Galaxy S25 Ultra if you want the best Android experience, S Pen functionality, and superior zoom cameras.`,
        category: 'smartphones',
        tags: ['iPhone 16 Pro', 'Samsung Galaxy S25 Ultra', 'flagship comparison', '2025'],
        metaDesc: 'Comprehensive comparison of iPhone 16 Pro vs Samsung Galaxy S25 Ultra covering performance, cameras, battery life, and value for money in 2025.',
        publishedAt: new Date('2025-01-15'),
      },
      {
        title: 'Best AI Tools for Developers in 2025: ChatGPT vs Claude vs Gemini',
        slug: 'best-ai-tools-for-developers-2025',
        content: `# Best AI Tools for Developers in 2025

The AI coding assistant landscape has exploded. Here's our comprehensive breakdown of the top tools every developer should know.

## ChatGPT (GPT-4o)

OpenAI's flagship remains the most versatile option. GPT-4o excels at explaining complex algorithms, debugging code across 20+ languages, and generating boilerplate. The Canvas feature makes iterative code editing a breeze.

**Best for:** Full-stack development, algorithm design, code explanations

## Claude (Sonnet 3.5/4)

Anthropic's Claude stands out for its exceptional reasoning and ability to handle large codebases. With a 200K token context window, Claude can analyze entire repositories. Its Artifacts feature lets you preview and run code directly.

**Best for:** Complex refactoring, large codebase analysis, technical writing

## GitHub Copilot

The IDE-native experience of GitHub Copilot remains unmatched. With multi-file edits, inline chat, and now GPT-4o and Claude 3.5 Sonnet as backend models, it's the choice for daily coding.

**Best for:** Daily coding workflow, IDE integration, code completion

## Verdict

For most developers, GitHub Copilot (IDE) + Claude (complex reasoning) is the winning combination. ChatGPT remains excellent for quick answers and explanations.`,
        category: 'ai-tools',
        tags: ['AI tools', 'developers', 'ChatGPT', 'Claude', 'GitHub Copilot'],
        metaDesc: 'Compare the best AI coding tools for developers in 2025. Detailed analysis of ChatGPT, Claude, GitHub Copilot, and Gemini for software development.',
        publishedAt: new Date('2025-02-01'),
      },
      {
        title: 'MacBook Pro M4 Pro vs Dell XPS 15: Pro Laptop Showdown 2025',
        slug: 'macbook-pro-m4-pro-vs-dell-xps-15-2025',
        content: `# MacBook Pro M4 Pro vs Dell XPS 15: Pro Laptop Showdown

Two of the most capable professional laptops go head to head. Here's everything you need to know.

## Performance

The M4 Pro chip in the MacBook Pro delivers unprecedented CPU and GPU performance for its power envelope. In Cinebench R24, it scores 4,200 multi-core while drawing just 30W. The XPS 15 with RTX 4070 wins in GPU-intensive tasks but at the cost of battery life.

## Display

Apple's Liquid Retina XDR display (3024x1964, 1000 nits, ProMotion) is simply the best laptop display available. Dell's OLED option is excellent but doesn't match Apple's brightness or color accuracy.

## Battery Life

The MacBook Pro M4 Pro delivers up to 22 hours of real-world battery life. The XPS 15 averages 8-10 hours. This is the biggest differentiator.

## Software Ecosystem

If your workflow is macOS-native (Final Cut, Logic, Xcode), the MacBook Pro wins unconditionally. For Windows-only software, gaming, or Linux, the XPS 15 is the choice.

## Verdict

The MacBook Pro M4 Pro is the better laptop by most objective measures. Choose the XPS 15 if you need Windows, a dedicated GPU for gaming, or prefer the flexibility of the x86 ecosystem.`,
        category: 'laptops',
        tags: ['MacBook Pro M4', 'Dell XPS 15', 'pro laptops', 'comparison 2025'],
        metaDesc: 'MacBook Pro M4 Pro vs Dell XPS 15 9530 complete comparison covering performance, display, battery life, and value for professional users.',
        publishedAt: new Date('2025-02-20'),
      },
      {
        title: 'Best Phones Under $500 in 2025: Value Champions',
        slug: 'best-phones-under-500-dollars-2025',
        content: `# Best Phones Under $500 in 2025

You don't need to spend $1,000+ to get a great smartphone. Here are the best value picks.

## Top Picks

**Google Pixel 8a** - The best camera experience under $500, guaranteed software updates until 2031, and Tensor G3 chip with AI features.

**Samsung Galaxy A55** - Premium build quality, 5 years of updates, and an excellent AMOLED display.

**OnePlus 12R** - Snapdragon 8 Gen 2 performance at budget prices, 100W fast charging.

**Nothing Phone 2a** - Unique design, clean Android experience, and impressive cameras.

## Verdict

The Google Pixel 8a remains the best overall value. If you prioritize performance per dollar, the OnePlus 12R is unbeatable.`,
        category: 'smartphones',
        tags: ['budget phones', 'value smartphones', 'under $500', '2025'],
        metaDesc: 'Best smartphones under $500 in 2025. Compare Google Pixel 8a, Samsung Galaxy A55, OnePlus 12R and more for the best value.',
        publishedAt: new Date('2025-03-05'),
      },
    ],
    skipDuplicates: true,
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
