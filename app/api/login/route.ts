import { NextRequest, NextResponse } from 'next/server'

const PASSWORD = 'agitese'

export async function POST(req: NextRequest) {
  const { password } = await req.json()

  if (password === PASSWORD) {
    const res = NextResponse.json({ ok: true })
    res.cookies.set('deck-auth', PASSWORD, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      // No maxAge = session cookie, expires when browser closes
    })
    return res
  }

  return NextResponse.json({ ok: false }, { status: 401 })
}
