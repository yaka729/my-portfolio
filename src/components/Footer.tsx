export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Your Name. All rights reserved.</span>
        <span className="text-slate-600">
          Built with React, TypeScript, Vite &amp; Tailwind CSS.
        </span>
      </div>
    </footer>
  )
}

