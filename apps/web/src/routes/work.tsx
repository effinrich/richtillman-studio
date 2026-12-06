import { createFileRoute } from "@tanstack/react-router"

import { getInDevelopment } from "#/features/content/queries/in-development"
import { getProjects } from "#/features/content/queries/projects"
import { WorkPage } from "#/features/work/work-page"

export const Route = createFileRoute("/work")({
  loader: async () => {
    const [projects, inDevelopment] = await Promise.all([getProjects(), getInDevelopment()])

    return { projects, inDevelopment }
  },
  component: WorkRoute
})

function WorkRoute() {
  const { projects, inDevelopment } = Route.useLoaderData()
  return <WorkPage projects={projects} inDevelopment={inDevelopment} />
}
