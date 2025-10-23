import { NextResponse } from 'next/server'
import { publishDailyPost } from '@/lib/publisher'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET || 'default-secret'

    // Verify authorization
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const result = await publishDailyPost()

    return NextResponse.json({
      success: true,
      message: 'Post published successfully',
      ...result
    })
  } catch (error: any) {
    console.error('Error publishing post:', error)
    return NextResponse.json(
      { error: 'Failed to publish post', details: error.message },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET || 'default-secret'

    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const result = await publishDailyPost()

    return NextResponse.json({
      success: true,
      message: 'Post published successfully',
      ...result
    })
  } catch (error: any) {
    console.error('Error publishing post:', error)
    return NextResponse.json(
      { error: 'Failed to publish post', details: error.message },
      { status: 500 }
    )
  }
}
