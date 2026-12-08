import { NextRequest, NextResponse } from 'next/server'
import sitemap from '@/app/sitemap'
import { SITE_URL } from '@/lib/seo'

const INDEXNOW_KEY = 'daa1ac92d4f2446e8ee6d20663173b0f'
const INDEXNOW_HOST = 'artichaud-studio.fr'
const INDEXNOW_KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`

// Même liste que le sitemap : une page ajoutée au sitemap est aussi envoyée à IndexNow.
function getAllUrls(): string[] {
  return sitemap().map((entry) => entry.url)
}

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  const expectedSecret = process.env.INDEXNOW_SECRET

  if (!expectedSecret) {
    console.error('INDEXNOW_SECRET non configurée')
    return NextResponse.json({ error: 'Configuration serveur manquante' }, { status: 500 })
  }

  if (authHeader !== `Bearer ${expectedSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const urlList = getAllUrls()

  const body = {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList,
  }

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const text = await response.text()
    return NextResponse.json(
      { error: 'IndexNow submission failed', status: response.status, detail: text },
      { status: 500 }
    )
  }

  return NextResponse.json({
    success: true,
    submitted: urlList.length,
    urls: urlList,
  })
}

export async function GET() {
  return NextResponse.json({
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urls: getAllUrls().length,
  })
}
