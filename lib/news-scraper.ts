import axios from 'axios'

export interface NewsItem {
  title: string
  url: string
  source: string
  description?: string
}

const NEWS_SOURCES = [
  {
    name: 'OpenAI Blog',
    url: 'https://openai.com/blog',
    type: 'openai'
  },
  {
    name: 'Anthropic News',
    url: 'https://www.anthropic.com/news',
    type: 'anthropic'
  },
  {
    name: 'Google AI Blog',
    url: 'https://blog.google/technology/ai/',
    type: 'google'
  },
  {
    name: 'Meta AI',
    url: 'https://ai.meta.com/blog/',
    type: 'meta'
  }
]

export async function scrapeAINews(): Promise<NewsItem[]> {
  const newsItems: NewsItem[] = []

  // For demo purposes, we'll use predefined topics
  // In production, this would actually scrape or use APIs
  const demoTopics = [
    {
      title: 'AI Can Now Understand Pictures Better Than Ever',
      url: 'https://example.com/vision-ai',
      source: 'AI Research',
      description: 'New vision models can identify objects and understand context in images with 95% accuracy'
    },
    {
      title: 'Robots Learning to Help in Hospitals',
      url: 'https://example.com/medical-robots',
      source: 'Healthcare AI',
      description: 'AI-powered robots are being trained to assist nurses and doctors with routine tasks'
    },
    {
      title: 'AI Helps Scientists Discover New Medicine',
      url: 'https://example.com/drug-discovery',
      source: 'Biotech',
      description: 'Machine learning models predict which chemical compounds could become effective medicines'
    },
    {
      title: 'Smart Assistants Get Better at Understanding You',
      url: 'https://example.com/voice-ai',
      source: 'Consumer Tech',
      description: 'Voice AI can now understand context and remember previous conversations better'
    },
    {
      title: 'AI Translates Languages in Real-Time',
      url: 'https://example.com/translation',
      source: 'Language AI',
      description: 'New translation models can convert speech between languages instantly with high accuracy'
    }
  ]

  return demoTopics
}

export function selectTrendingTopic(newsItems: NewsItem[]): NewsItem {
  // Select a random topic for variety
  const randomIndex = Math.floor(Math.random() * newsItems.length)
  return newsItems[randomIndex]
}
