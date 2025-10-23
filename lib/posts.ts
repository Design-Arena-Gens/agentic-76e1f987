import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const postsDirectory = path.join(process.cwd(), 'posts')

export interface Post {
  slug: string
  title: string
  date: string
  excerpt: string
  contentHtml: string
  readTime?: string
  keywords?: string
  metaDescription?: string
  humanSummary?: string
}

export interface PostMetadata {
  slug: string
  title: string
  date: string
  excerpt: string
  readTime?: string
  keywords?: string
  metaDescription?: string
  humanSummary?: string
}

// Ensure posts directory exists
if (!fs.existsSync(postsDirectory)) {
  fs.mkdirSync(postsDirectory, { recursive: true })
}

export async function getPosts(): Promise<PostMetadata[]> {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)

      return {
        slug,
        title: data.title,
        date: data.date,
        excerpt: data.excerpt,
        readTime: data.readTime,
        keywords: data.keywords,
        metaDescription: data.metaDescription,
        humanSummary: data.humanSummary,
      }
    })

  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`)

    if (!fs.existsSync(fullPath)) {
      return null
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    const processedContent = await remark()
      .use(html, { sanitize: false })
      .process(content)
    const contentHtml = processedContent.toString()

    return {
      slug,
      contentHtml,
      title: data.title,
      date: data.date,
      excerpt: data.excerpt,
      readTime: data.readTime,
      keywords: data.keywords,
      metaDescription: data.metaDescription,
      humanSummary: data.humanSummary,
    }
  } catch (error) {
    console.error(`Error reading post ${slug}:`, error)
    return null
  }
}

export function savePost(slug: string, content: string, metadata: any) {
  const fullPath = path.join(postsDirectory, `${slug}.md`)

  const frontMatter = matter.stringify(content, metadata)

  fs.writeFileSync(fullPath, frontMatter, 'utf8')
}
