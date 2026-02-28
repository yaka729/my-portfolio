import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Section } from './components/Section'
import { projects } from './data/projects'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Header />

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 py-10 sm:py-14">
        <Section id="home">
          <Hero
            title="Hi, I'm Your Name"
            subtitle="前端开发工程师 / React & TypeScript 爱好者，专注于打造细腻的交互体验与高质量的前端架构。"
            avatarUrl="https://avatars.githubusercontent.com/u/9919?v=4"
          />
        </Section>

        <Section id="about">
          <About />
        </Section>

        <Section id="projects">
          <Projects projects={projects} />
        </Section>

        <Section id="contact">
          <Contact />
        </Section>
      </main>

      <Footer />
    </div>
  )
}

export default App
