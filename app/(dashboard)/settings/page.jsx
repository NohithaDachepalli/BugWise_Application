import { ExtensionTokenManager } from '@/components/ExtensionTokenManager';
import { auth } from '@clerk/nextjs/server';
import { listPersonalAccessTokens } from '@/lib/personalAccessTokens';

export default async function SettingsPage() {
  const { userId } = await auth();
  const tokens = await listPersonalAccessTokens(userId);

  return <ExtensionTokenManager initialTokens={tokens} />;
}
