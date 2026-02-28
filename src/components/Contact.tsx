export function Contact() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
        联系方式
      </h2>
      <p className="text-sm sm:text-base text-slate-300/90 max-w-xl">
        如果你对我的项目感兴趣，或希望进一步交流合作，欢迎通过以下方式联系我。
      </p>

      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <a
          href="mailto:you@example.com"
          className="group flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 transition hover:border-sky-500/80 hover:bg-slate-900"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/15 text-xs font-semibold text-sky-300">
            @
          </span>
          <div className="space-y-0.5">
            <div className="font-medium">Email</div>
            <div className="text-xs text-slate-400">you@example.com</div>
          </div>
        </a>

        <a
          href="https://github.com/your-github"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 transition hover:border-sky-500/80 hover:bg-slate-900"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-700/60 text-xs font-semibold">
            GH
          </span>
          <div className="space-y-0.5">
            <div className="font-medium">GitHub</div>
            <div className="text-xs text-slate-400">github.com/your-github</div>
          </div>
        </a>

        <a
          href="https://your-social-link.com"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 transition hover:border-sky-500/80 hover:bg-slate-900"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-fuchsia-500/20 text-xs font-semibold text-fuchsia-200">
            ☼
          </span>
          <div className="space-y-0.5">
            <div className="font-medium">Social</div>
            <div className="text-xs text-slate-400">your-social-link.com</div>
          </div>
        </a>
      </div>
    </div>
  )
}

