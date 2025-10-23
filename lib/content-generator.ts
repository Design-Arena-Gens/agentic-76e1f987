import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
})

export interface GeneratedContent {
  title: string
  content: string
  excerpt: string
  keywords: string
  metaDescription: string
  humanSummary: string
}

export async function generateBlogPost(topic: string, topicDescription?: string): Promise<GeneratedContent> {
  const prompt = `You are a friendly AI educator writing for "AI for Humans" - a blog that explains AI news to everyone.

Topic: ${topic}
${topicDescription ? `Description: ${topicDescription}` : ''}

Write a blog post (500-800 words) that:
1. Explains this AI topic as if talking to a 5-year-old
2. Uses simple words, fun metaphors, and relatable analogies
3. Breaks down complex concepts into easy-to-understand pieces
4. Stays positive and encouraging about AI technology
5. Ends with a "What this means for humans" summary

Structure your response as JSON with these fields:
- title: A catchy, simple title (max 60 chars)
- content: The full blog post in markdown format
- excerpt: A one-sentence teaser (max 160 chars)
- keywords: SEO keywords (comma-separated)
- metaDescription: SEO meta description (max 160 chars)
- humanSummary: The "what this means for humans" conclusion (2-3 sentences)

Keep the tone warm, curious, and accessible. Use examples from everyday life.`

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4000,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    })

    const responseText = message.content[0].type === 'text' ? message.content[0].text : ''

    // Extract JSON from response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('Failed to extract JSON from response')
    }

    const generated = JSON.parse(jsonMatch[0])

    return {
      title: generated.title || topic,
      content: generated.content || '',
      excerpt: generated.excerpt || '',
      keywords: generated.keywords || 'AI, artificial intelligence, technology',
      metaDescription: generated.metaDescription || generated.excerpt || '',
      humanSummary: generated.humanSummary || ''
    }
  } catch (error) {
    console.error('Error generating content with Claude:', error)

    // Fallback content
    return generateFallbackContent(topic, topicDescription)
  }
}

function generateFallbackContent(topic: string, description?: string): GeneratedContent {
  return {
    title: topic,
    content: `# ${topic}

${description || 'Exciting developments in AI technology!'}

## What's happening?

Imagine you have a really smart robot friend who's learning new tricks every day. That's kind of what's happening in the world of AI right now!

## Why is this cool?

Think about how you learned to ride a bike. At first, it was hard, right? But then you practiced and got better. AI is doing the same thing, but instead of learning to ride bikes, it's learning to understand pictures, talk to people, and solve problems.

## Breaking it down

Let's use a simple example. Imagine you have a toy box full of different toys. If someone asked you to find all the red toys, you could do that easily because you can see colors and understand what "red" means.

AI is learning to do similar things, but with information instead of toys. It's getting really good at finding patterns and understanding what things mean.

## The exciting part

The best part about these AI improvements is that they can help make our lives easier. Just like how a calculator helps with math, AI tools are becoming helpful assistants for all sorts of tasks.

## What this means for humans

This technology is being developed to help people, not replace them. It's like having a super-smart helper that can handle boring tasks, leaving us humans more time for creative and fun activities!`,
    excerpt: `Discover how AI technology is advancing and what it means for everyday people.`,
    keywords: 'AI, artificial intelligence, machine learning, technology news, AI explained',
    metaDescription: `Simple explanation of ${topic} - making AI news easy to understand for everyone.`,
    humanSummary: `AI continues to improve in helpful ways. These advances are designed to make our lives easier and give us more time for what matters most. The future of AI is about partnership between humans and technology.`
  }
}
