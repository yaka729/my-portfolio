import { skills } from '../data/skills'

export function About() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
        关于我
      </h2>
      <div className="grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <p className="text-sm sm:text-base leading-relaxed text-slate-300/90">
          我是一名前端开发工程师，专注于使用 React 与 TypeScript
          构建高质量的 Web
          应用，从交互体验到工程架构都保持高度关注。日常工作中，我喜欢通过设计系统、组件抽象和自动化工具来提升团队协作效率。
        </p>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Skills
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-100"
              >
                <span className="mr-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

