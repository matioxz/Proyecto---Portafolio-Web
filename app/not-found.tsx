export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#04070d] px-6 py-24 text-white">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">404</p>
        <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Pagina no encontrada</h1>
        <p className="mt-5 text-base text-slate-300">
          El enlace que abriste no existe o fue movido.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex rounded-full border border-cyan-300/40 bg-cyan-300/10 px-5 py-2 text-sm font-semibold text-white transition hover:bg-cyan-300/20"
        >
          Volver al portfolio
        </a>
      </div>
    </main>
  );
}
