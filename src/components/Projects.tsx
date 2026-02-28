import type { Project } from '../data/projects'

type ProjectsProps = {
  projects: Project[]
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
          Projects
        </h2>
        <p className="text-sm sm:text-base text-slate-400 max-w-xl">
          一些代表性的项目案例，涵盖前端工程化、交互体验以及性能优化等不同方向。
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/70 shadow-[0_18px_45px_rgba(15,23,42,0.9)] transition-transform duration-200 hover:-translate-y-1 hover:border-sky-500/70 hover:shadow-[0_24px_60px_rgba(8,47,73,0.9)]"
          >
            <div className="relative aspect-video overflow-hidden bg-slate-800">
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/20 via-fuchsia-500/10 to-emerald-400/20 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <img
                src={project.imageUrl}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col gap-4 px-5 py-4 sm:px-6 sm:py-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-slate-50">
                    {project.title}
                  </h3>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center text-xs font-medium text-sky-400 hover:text-sky-300"
                    >
                      查看项目
                    </a>
                  ) : null}
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-300/90">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-200/90"
                  >
                    <span className="mr-1 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

