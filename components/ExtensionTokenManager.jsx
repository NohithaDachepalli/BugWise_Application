'use client';

import { useState, useTransition } from 'react';
import { Copy, KeyRound, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

function formatDate(value) {
  if (!value) {
    return 'Never';
  }

  return new Date(value).toLocaleString();
}

export function ExtensionTokenManager({ initialTokens }) {
  const [tokens, setTokens] = useState(initialTokens);
  const [tokenName, setTokenName] = useState('My VS Code Extension');
  const [latestToken, setLatestToken] = useState('');
  const [isPending, startTransition] = useTransition();

  function copyText(value, label = 'Copied to clipboard.') {
    navigator.clipboard.writeText(value);
    toast.success(label);
  }

  function createToken() {
    startTransition(async () => {
      try {
        const response = await fetch('/api/extension/tokens', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: tokenName }),
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to create token.');
        }

        setTokens((current) => [data.token, ...current]);
        setLatestToken(data.plainTextToken);
        toast.success('Extension token created. Copy it now because it will only be shown once.');
      } catch (error) {
        toast.error(error.message || 'Failed to create token.');
      }
    });
  }

  function revokeToken(tokenId) {
    startTransition(async () => {
      try {
        const response = await fetch(`/api/extension/tokens/${tokenId}`, {
          method: 'DELETE',
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to revoke token.');
        }

        setTokens((current) =>
          current.map((token) => (token.id === tokenId ? data.token : token))
        );
        toast.success('Token revoked.');
      } catch (error) {
        toast.error(error.message || 'Failed to revoke token.');
      }
    });
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-border/70 bg-background/70 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-teal-600 dark:text-emerald-400">VS Code Access</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">Personal extension tokens</h1>
            <p className="mt-3 max-w-3xl text-sm text-slate-500 dark:text-slate-400">
              Create a personal token for the BugWise VS Code extension. Each token belongs to your account and can be revoked any time.
            </p>
          </div>
          <div className="rounded-3xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-100">
            Copy new tokens immediately. For safety, the full token is only shown once.
          </div>
        </div>
      </section>

      <section className="surface-soft rounded-[28px] p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-teal-500/10 p-3 text-teal-600 dark:text-emerald-300">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Create a token</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Use a clear name so you know which device or teammate is using it.</p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_auto]">
          <input
            value={tokenName}
            onChange={(event) => setTokenName(event.target.value)}
            placeholder="Example: Ashu laptop"
            className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
          />
          <button
            type="button"
            disabled={isPending || !tokenName.trim()}
            onClick={createToken}
            className="rounded-2xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? 'Working...' : 'Create token'}
          </button>
        </div>

        {latestToken ? (
          <div className="mt-5 rounded-[24px] border border-emerald-500/25 bg-emerald-500/10 p-5">
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">New token</p>
            <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <code className="overflow-x-auto rounded-2xl bg-white/80 px-4 py-3 text-sm text-slate-900 dark:bg-slate-900/60 dark:text-slate-100">
                {latestToken}
              </code>
              <button
                type="button"
                onClick={() => copyText(latestToken, 'Token copied.')}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-500/30 px-4 py-3 text-sm font-medium text-emerald-800 transition hover:bg-emerald-500/10 dark:text-emerald-200"
              >
                <Copy className="h-4 w-4" />
                Copy token
              </button>
            </div>
          </div>
        ) : null}
      </section>

      <section className="surface-soft rounded-[28px] p-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Your active tokens</h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Revoke any token you no longer trust or use.
        </p>

        <div className="mt-5 grid gap-4">
          {tokens.length ? (
            tokens.map((token) => (
              <div
                key={token.id}
                className="rounded-[24px] border border-border/70 bg-background/70 p-5"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-base font-semibold text-foreground">{token.name}</p>
                      <span className="rounded-full border border-border/70 px-3 py-1 text-xs font-medium text-slate-500 dark:text-slate-300">
                        {token.prefix}...
                      </span>
                      {token.revokedAt ? (
                        <span className="rounded-full bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-600 dark:text-rose-300">
                          Revoked
                        </span>
                      ) : (
                        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Created: {formatDate(token.createdAt)}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Last used: {formatDate(token.lastUsedAt)}</p>
                  </div>
                  {!token.revokedAt ? (
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => revokeToken(token.id)}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-500/25 px-4 py-3 text-sm font-medium text-rose-600 transition hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:text-rose-300"
                    >
                      <Trash2 className="h-4 w-4" />
                      Revoke
                    </button>
                  ) : null}
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-600 dark:text-slate-400">
              No extension tokens yet. Create one above to connect VS Code.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
