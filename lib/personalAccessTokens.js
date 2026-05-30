import crypto from 'crypto';
import { connectToDatabase } from '@/lib/mongodb';
import PersonalAccessToken from '@/models/PersonalAccessToken';

const TOKEN_PREFIX = 'bw_pat_';

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function createTokenString() {
  return `${TOKEN_PREFIX}${crypto.randomBytes(24).toString('hex')}`;
}

export function sanitizePersonalToken(tokenDoc) {
  return {
    id: String(tokenDoc._id),
    name: tokenDoc.name,
    prefix: tokenDoc.prefix,
    createdAt: tokenDoc.createdAt,
    updatedAt: tokenDoc.updatedAt,
    lastUsedAt: tokenDoc.lastUsedAt,
    revokedAt: tokenDoc.revokedAt,
  };
}

export async function listPersonalAccessTokens(userId) {
  await connectToDatabase();
  const tokens = await PersonalAccessToken.find({ userId }).sort({ createdAt: -1 }).lean();
  return tokens.map(sanitizePersonalToken);
}

export async function createPersonalAccessToken({ userId, name }) {
  await connectToDatabase();

  const plainTextToken = createTokenString();
  const token = await PersonalAccessToken.create({
    userId,
    name,
    prefix: plainTextToken.slice(0, 14),
    tokenHash: hashToken(plainTextToken),
  });

  return {
    token: sanitizePersonalToken(token),
    plainTextToken,
  };
}

export async function revokePersonalAccessToken({ userId, tokenId }) {
  await connectToDatabase();

  const token = await PersonalAccessToken.findOne({ _id: tokenId, userId });
  if (!token) {
    return null;
  }

  token.revokedAt = new Date();
  await token.save();

  return sanitizePersonalToken(token);
}

export async function authenticatePersonalAccessToken(rawToken) {
  if (!rawToken) {
    return null;
  }

  await connectToDatabase();

  const token = await PersonalAccessToken.findOne({
    tokenHash: hashToken(rawToken),
    revokedAt: null,
  });

  if (!token) {
    return null;
  }

  token.lastUsedAt = new Date();
  await token.save();

  return {
    tokenId: String(token._id),
    userId: token.userId,
    name: token.name,
  };
}
