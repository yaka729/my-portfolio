type HeroProps = {
  title: string
  subtitle: string
  avatarUrl: string
}

export function Hero({ title, subtitle, avatarUrl }: HeroProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-8 py-10 sm:px-10 sm:py-12 shadow-[0_0_80px_rgba(15,23,42,0.9)]">
      {/* 渐变光晕背景 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
      >
        <div className="absolute -top-32 -right-32 h-72 w-72 rounded-full bg-gradient-to-br from-purple-500/40 via-sky-400/30 to-fuchsia-500/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-gradient-to-tr from-emerald-400/30 via-cyan-400/20 to-blue-500/30 blur-3xl" />
      </div>

      <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-4">
          <p className="inline-flex items-center rounded-full border border-slate-700/70 bg-slate-900/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-300/80 backdrop-blur">
            Portfolio · 深色主题
          </p>
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight bg-gradient-to-r from-slate-50 via-sky-200 to-slate-300 bg-clip-text text-transparent">
              {title}
            </h1>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-slate-300/90 leading-relaxed">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <div className="relative h-24 w-24 sm:h-28 sm:w-28">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-400 via-fuchsia-500 to-emerald-400 opacity-80 blur-sm" />
            <div className="relative flex h-full w-full items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/80 p-[3px] backdrop-blur">
              <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-slate-800">
                {/* 头像 */}
                <img
                  src={avatarUrl}
                  alt="Avatar"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
