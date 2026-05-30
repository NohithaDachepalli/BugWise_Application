import { NextResponse } from 'next/server';
import { authenticatePersonalAccessToken } from '@/lib/personalAccessTokens';

function extractBearerToken(request) {
  const header = request.headers.get('authorization') || '';

  if (!header.startsWith('Bearer ')) {
    return '';
  }

  return header.slice('Bearer '.length).trim();
}

export function getExtensionConfig() {
  return {
    apiKey: process.env.BUGWISE_EXTENSION_API_KEY || '',
    userId: process.env.BUGWISE_EXTENSION_USER_ID || 'extension-user',
    reporterName: process.env.BUGWISE_EXTENSION_REPORTER_NAME || 'VS Code Extension',
    reporterEmail: process.env.BUGWISE_EXTENSION_REPORTER_EMAIL || 'extension@bugwise.local',
  };
}

export async function authorizeExtensionRequest(request) {
  const token = extractBearerToken(request);

  const personalToken = await authenticatePersonalAccessToken(token);
  if (personalToken) {
    return {
      ok: true,
      config: {
        userId: personalToken.userId,
        reporterName: 'VS Code Extension',
        reporterEmail: 'extension@bugwise.local',
      },
      authType: 'personal-token',
    };
  }

  const config = getExtensionConfig();

  if (!config.apiKey) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Extension API is not configured on the server.' },
        { status: 503 }
      ),
    };
  }

  if (!token || token !== config.apiKey) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }

  return { ok: true, config, authType: 'shared-secret' };
}
