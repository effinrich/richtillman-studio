import type { ReactNode } from "react"
import { ProjectCard } from "../composites/project-card"
import { GlassPanel } from "../glass-panel"
import { PortfolioLayout } from "../layout/portfolio-layout"
import type { InDevelopmentModel, ProjectCardModel } from "../models"
import { SectionHeader } from "../section-header"
import { Tag } from "../tag"

type WorkScreenProps = {
  projects: ProjectCardModel[]
  inDevelopment: InDevelopmentModel[]
  discussCta: ReactNode
}

export function WorkScreen({ projects, inDevelopment, discussCta }: WorkScreenProps) {
  return (
    <PortfolioLayout activeItem="work">
      <main className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-24">
        <SectionHeader
          eyebrow="Selected Work"
          title={
            <>
              Portfolio <span className="neon-text">projects</span>
            </>
          }
          description="Selected work across design systems, frontend platforms, React Native, and developer tooling."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div key={project.slug} className={`stagger-${Math.min(index + 1, 6)}`}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {inDevelopment.length > 0 ? (
          <section className="mt-24 border-t border-white/10 pt-16">
            <div className="mb-10 flex items-center gap-3">
              <div className="h-px w-12 bg-gold/40" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
                In development
              </span>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {inDevelopment.map((item) => (
                <GlassPanel key={item.slug} className="rounded-2xl p-6">
                  <div className="mb-3 flex items-baseline justify-between gap-4">
                    <h2 className="text-lg font-bold text-white">{item.title}</h2>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-gold/70">
                      {item.status}
                    </span>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-white/50">{item.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </GlassPanel>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-16 text-center">{discussCta}</div>
      </main>
    </PortfolioLayout>
  )
}
