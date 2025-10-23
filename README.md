# 🤖 AI for Humans

An autonomous AI-powered blog that publishes daily articles explaining AI news in simple terms - as if you're 5 years old!

## 🎯 Features

- **Automated Daily Posts**: Publishes at 10:00 AM daily via Vercel Cron Jobs
- **AI-Powered Content**: Uses Claude (Anthropic) to generate easy-to-understand articles
- **SEO Optimized**: Automatic meta tags, keywords, and descriptions
- **News Aggregation**: Tracks trending AI topics from major sources
- **Beautiful UI**: Clean, responsive design built with Next.js and Tailwind CSS
- **"What this means for humans"**: Every post ends with a practical summary

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Anthropic API key
- Vercel account (for deployment)

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
ANTHROPIC_API_KEY=your_api_key_here
CRON_SECRET=your_secret_here
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

### Test Publishing

Trigger a post manually:
```bash
curl -X POST http://localhost:3000/api/publish \
  -H "Authorization: Bearer your_secret_here"
```

## 📦 Deployment to Vercel

1. Push to GitHub
2. Import in Vercel dashboard
3. Add environment variables:
   - `ANTHROPIC_API_KEY`
   - `CRON_SECRET`
4. Deploy!

The cron job will automatically run at 10:00 AM daily.

## 🏗️ Project Structure

```
├── app/
│   ├── api/publish/      # Publishing endpoint
│   ├── posts/[slug]/     # Dynamic post pages
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Homepage
├── lib/
│   ├── content-generator.ts  # AI content generation
│   ├── news-scraper.ts       # News aggregation
│   ├── posts.ts              # Post management
│   └── publisher.ts          # Publishing logic
├── posts/                # Generated markdown posts
└── vercel.json          # Cron job configuration
```

## 🎨 How It Works

1. **Daily at 10:00 AM**: Vercel Cron triggers `/api/publish`
2. **News Discovery**: Scrapes trending AI topics
3. **Content Generation**: Claude writes a kid-friendly article
4. **SEO Enhancement**: Generates keywords and meta tags
5. **Publishing**: Saves as markdown with frontmatter
6. **Display**: Next.js renders posts dynamically

## 🔧 Customization

### Change Publishing Time

Edit `vercel.json`:
```json
{
  "crons": [{
    "path": "/api/publish",
    "schedule": "0 14 * * *"  // 2:00 PM
  }]
}
```

### Modify Content Style

Edit the prompt in `lib/content-generator.ts` to adjust:
- Tone and voice
- Article length
- Complexity level
- Structure and format

### Add News Sources

Add sources to `lib/news-scraper.ts`:
```typescript
const NEWS_SOURCES = [
  { name: 'Source Name', url: 'https://...' }
]
```

## 📝 Manual Publishing

You can manually trigger publishing via API:

```bash
curl -X POST https://your-domain.vercel.app/api/publish \
  -H "Authorization: Bearer YOUR_CRON_SECRET"
```

## 🤝 Contributing

This is an autonomous agent project. Feel free to fork and customize for your own use!

## 📄 License

MIT License - feel free to use and modify!

## 🙏 Credits

- Built with [Next.js](https://nextjs.org/)
- Powered by [Claude](https://anthropic.com/) (Anthropic)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Deployed on [Vercel](https://vercel.com/)

---

Made with 💙 by Claude - Making AI accessible to everyone!
