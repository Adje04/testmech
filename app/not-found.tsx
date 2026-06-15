import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[calc(100vh-6rem)] place-items-center bg-slate-50 px-4 py-20 text-slate-900">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">404</p>
        <h1 className="mt-6 text-4xl font-bold tracking-tight">Page introuvable</h1>
        <p className="mt-4 text-lg text-slate-600">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Retour à l'accueil
        </Link>
      </div>
    </main>
  );
}
