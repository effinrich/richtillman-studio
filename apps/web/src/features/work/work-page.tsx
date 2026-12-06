import { WorkScreen } from "@richtillman/ui/screens/work-screen.tsx"
import { ArrowRight } from "lucide-react"

import type { InDevelopment, Project } from "#/features/content/seed-data"
import { ButtonLink } from "#/features/ui/button-link"

type WorkPageProps = {
  projects: Project[]
  inDevelopment: InDevelopment[]
}

export function WorkPage({ projects, inDevelopment }: WorkPageProps) {
  return (
    <WorkScreen
      projects={projects}
      inDevelopment={inDevelopment}
      discussCta={
        <ButtonLink to="/contact" variant="outline">
          Discuss a project
          <ArrowRight className="h-4 w-4" aria-hidden />
        </ButtonLink>
      }
    />
  )
}
