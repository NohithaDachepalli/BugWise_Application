import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { revokePersonalAccessToken } from '@/lib/personalAccessTokens';

export async function DELETE(_request, { params }) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!mongoose.Types.ObjectId.isValid(params.id)) {
    return NextResponse.json({ error: 'Token not found.' }, { status: 404 });
  }

  const token = await revokePersonalAccessToken({ userId, tokenId: params.id });

  if (!token) {
    return NextResponse.json({ error: 'Token not found.' }, { status: 404 });
  }

  return NextResponse.json({ token });
}
