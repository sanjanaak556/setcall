
function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold tracking-wide text-white">
              SC
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                SetCall
              </h1>
              <p className="text-xs tracking-wide text-slate-500">
                PRODUCTION WORKSPACE
              </p>
            </div>
          </a>

          {/* Navigation */}
          <nav className="hidden items-center gap-8 sm:flex">
            <a
              href="#workspace"
              className="text-sm font-medium text-slate-900"
            >
              Workspace
            </a>

            <a
              href="#about"
              className="text-sm font-medium text-slate-500 transition hover:text-slate-900"
            >
              About
            </a>
          </nav>

          {/* Header status */}
          <div className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-medium text-slate-600">
              Ready to plan
            </span>
          </div>

        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">

        {/* Welcome section */}
        <section id="about" className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate-500">
            Your production starts here
          </p>

          <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Every shoot deserves
            <span className="text-slate-500"> a well-planned day.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
            Organise your shoot details, scenes and cast in one simple
            digital call sheet. Keep your entire production team on the
            same page.
          </p>
        </section>

        {/* Workspace placeholder */}
        <section
          id="workspace"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
        >
          <div className="flex flex-col items-center justify-center py-10 text-center sm:py-16">

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
              <span className="text-3xl" role="img" aria-label="Film camera">
                🎬
              </span>
            </div>

            <h3 className="text-xl font-semibold text-slate-900">
              Your workspace is ready
            </h3>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
              Your call sheets will be organised here. Start by preparing
              your production details, scenes and cast.
            </p>

            <div className="mt-8 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-5 py-3">
              <p className="text-sm font-medium text-slate-500">
                Your production workspace awaits
              </p>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-center sm:flex-row sm:px-8">
          <p className="text-sm font-semibold text-slate-700">
            SetCall
          </p>

          <p className="text-xs text-slate-500">
            Simple planning. Smoother productions.
          </p>
        </div>
      </footer>

    </div>
  )
}

export default App
