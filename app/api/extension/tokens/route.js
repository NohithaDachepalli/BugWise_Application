import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { createPersonalAccessToken, listPersonalAccessTokens } from '@/lib/personalAccessTokens';

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const tokens = await listPersonalAccessTokens(userId);
  return NextResponse.json({ tokens });
}

export async function POST(request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const name = String(body.name || '').trim();

  if (!name) {
    return NextResponse.json({ error: 'Token name is required.' }, { status: 400 });
  }

  const { token, plainTextToken } = await createPersonalAccessToken({ userId, name });

  return NextResponse.json({
    token,
    plainTextToken,
  });
}
