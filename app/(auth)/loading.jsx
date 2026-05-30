export default function AuthLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#f7fffd] via-[#eef8ff] to-[#fff4ec] px-4">
      <section className="w-full max-w-md rounded-2xl border border-white/70 bg-white/75 p-8 text-center shadow-2xl backdrop-blur-xl">
        <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-teal-200 border-t-teal-500" />
        <h1 className="text-2xl font-semibold text-slate-900">Opening secure access</h1>
        <p className="mt-2 text-sm text-slate-600">Loading the sign-in experience...</p>
      </section>
    </main>
  );
}
