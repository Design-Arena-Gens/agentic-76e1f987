import Link from 'next/link'
import { getPosts } from '@/lib/posts'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const posts = await getPosts()

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            🤖 AI for Humans
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Making AI news simple - explained like you&apos;re 5!
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Fresh AI insights posted daily at 10:00 AM
          </p>
        </header>

        <div className="space-y-6">
          {posts.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
              <p className="text-gray-600 dark:text-gray-300">
                No posts yet. Check back soon for daily AI insights!
              </p>
            </div>
          ) : (
            posts.map((post) => (
              <article
                key={post.slug}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <Link href={`/posts/${post.slug}`}>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 hover:text-blue-600 dark:hover:text-blue-400">
                    {post.title}
                  </h2>
                </Link>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                  {post.readTime && <span>📖 {post.readTime}</span>}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {post.excerpt}
                </p>
                <Link
                  href={`/posts/${post.slug}`}
                  className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                >
                  Read more →
                </Link>
              </article>
            ))
          )}
        </div>

        <footer className="text-center mt-12 text-gray-500 dark:text-gray-400">
          <p className="text-sm">
            Autonomous AI blog powered by Claude
          </p>
        </footer>
      </div>
    </main>
  )
}
