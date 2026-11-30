import { notFound } from "next/navigation"
import { Suspense } from "react"
import { ProjectOverview } from "@/components/project-overview"
import { projectBySlug, projects } from "@/lib/projects"

export function generateStaticParams() {
  const params = []
  for (const project of projects) {
    for (const category of project.categories) {
      params.push({ category, project: project.slug })
    }
  }
  return params
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ category: string; project: string }>
}) {
  return (
    <Suspense fallback={<p>Loading project...</p>}>
      <ProjectContent params={params} />
    </Suspense>
  )
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ category: string; project: string }>
}) {
  const { category, project: slug } = await params
  const project = projectBySlug[slug]

  if (!project) {
    notFound()
  }

  return <ProjectOverview project={project} categorySlug={category} />
}
