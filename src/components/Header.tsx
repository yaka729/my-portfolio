const sections = [
  { id: 'home', label: '首页' },
  { id: 'about', label: '关于我' },
  { id: 'projects', label: '项目' },
  { id: 'contact', label: '联系' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:py-4">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-sky-500 via-fuchsia-500 to-emerald-400" />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-slate-100">
              Your Name
            </span>
            <span className="text-[11px] text-slate-400">
              Frontend Developer · Portfolio
            </span>
          </div>
        </div>

        <nav className="hidden gap-4 text-xs font-medium text-slate-300 sm:flex">
          {sections.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-full px-3 py-1 text-[13px] transition hover:bg-slate-800/70 hover:text-sky-200"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

