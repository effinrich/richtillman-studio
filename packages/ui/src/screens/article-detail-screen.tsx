import { ArrowLeft } from "lucide-react"

import { Badge } from "../badge"
import { GlassPanel } from "../glass-panel"
import { PortfolioLayout } from "../layout/portfolio-layout"
import type { ArticleCardModel } from "../models"

type ArticleDetailScreenProps = {
  article: ArticleCardModel
  backHref?: string
}

export function ArticleDetailScreen({ article, backHref = "/insights" }: ArticleDetailScreenProps) {
  return (
    <PortfolioLayout activeItem="insights">
      <main className="relative z-10 mx-auto max-w-4xl px-6 pt-32 pb-24">
        <a
          href={backHref}
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/50 transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to Insights
        </a>

        <header className="mb-12">
          <div className="mb-6 flex items-center gap-4">
            <Badge variant="Gold">{article.category}</Badge>
            <span className="font-mono text-[10px] text-white/50">{article.publishedAt}</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span className="font-mono text-[10px] text-white/50">{article.readTime}</span>
          </div>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
            {article.title}
          </h1>
        </header>

        <article className="prose prose-invert max-w-none">
          {(article.content ?? []).map((paragraph, index) => (
            <p key={index} className="mb-6 text-lg leading-relaxed text-white/70">
              {paragraph}
            </p>
          ))}
        </article>

        <GlassPanel className="mt-16 rounded-2xl border-l-4 border-l-gold p-8">
          <h2 className="mb-2 text-xl font-bold">Key Takeaway</h2>
          <p className="text-sm leading-relaxed text-white/60">{article.excerpt}</p>
        </GlassPanel>
      </main>
    </PortfolioLayout>
  )
}
