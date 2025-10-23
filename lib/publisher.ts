import { scrapeAINews, selectTrendingTopic } from './news-scraper'
import { generateBlogPost } from './content-generator'
import { savePost } from './posts'
import { format } from 'date-fns'

export async function publishDailyPost() {
  try {
    console.log('Starting daily post generation...')

    // Step 1: Scrape AI news
    console.log('Scraping AI news sources...')
    const newsItems = await scrapeAINews()
    console.log(`Found ${newsItems.length} news items`)

    // Step 2: Select trending topic
    console.log('Selecting trending topic...')
    const selectedTopic = selectTrendingTopic(newsItems)
    console.log(`Selected topic: ${selectedTopic.title}`)

    // Step 3: Generate blog post content
    console.log('Generating blog post content...')
    const generatedContent = await generateBlogPost(
      selectedTopic.title,
      selectedTopic.description
    )

    // Step 4: Create slug from title
    const slug = generateSlug(generatedContent.title)
    const date = format(new Date(), 'yyyy-MM-dd')

    // Step 5: Calculate read time
    const readTime = calculateReadTime(generatedContent.content)

    // Step 6: Save post
    console.log('Saving post...')
    const metadata = {
      title: generatedContent.title,
      date: date,
      excerpt: generatedContent.excerpt,
      keywords: generatedContent.keywords,
      metaDescription: generatedContent.metaDescription,
      humanSummary: generatedContent.humanSummary,
      readTime: readTime,
    }

    savePost(slug, generatedContent.content, metadata)

    console.log(`Post published successfully: ${slug}`)

    return {
      slug,
      title: generatedContent.title,
      date,
    }
  } catch (error) {
    console.error('Error in publishDailyPost:', error)
    throw error
  }
}

function generateSlug(title: string): string {
  const timestamp = Date.now()
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .substring(0, 50) + `-${timestamp}`
}

function calculateReadTime(content: string): string {
  const wordsPerMinute = 200
  const wordCount = content.split(/\s+/).length
  const minutes = Math.ceil(wordCount / wordsPerMinute)
  return `${minutes} min read`
}
