import { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import Link from "next/link"
import { ProjectCard } from "@/components/project-card"
import { Breadcrumb, PortfolioPageShell } from "@/components/portfolio-ui"
import {
  categoryBySlug,
  categories,
  projectsInCategory,
} from "@/lib/projects"

export const metadata: Metadata = {
  title: "Category · Tech Portfolio",
}

export function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }))
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  return (
    <Suspense fallback={<p>Loading category...</p>}>
      <CategoryContent params={params} />
    </Suspense>
  )
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const cat = categoryBySlug[category]

  if (!cat) {
    notFound()
  }

  const categoryProjects = projectsInCategory(category)

  return (
    <PortfolioPageShell
      title={cat.name}
      description={cat.description}
      backHref="/portfolio/tech"
      backLabel="Back to Tech Portfolio"
      contentClassName="project-listing-content"
    >
      <Breadcrumb
        items={[
          { label: "Tech Portfolio", href: "/portfolio/tech" },
          { label: cat.name },
        ]}
        className="mb-6"
      />

      <section className="mb-10">
        <div className="world-grid project-grid" aria-label={`${cat.name} projects`}>
          {categoryProjects.length > 0 ? (
            categoryProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                categorySlug={category}
                className="min-h-[620px]"
              />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-muted-foreground">
                No projects in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      <div className="mt-12 flex items-center justify-between border-t border-border/40 pt-8">
        <Link
          href="/portfolio/tech"
          className="inline-flex items-center gap-2 text-[10px] font-mono text-lilac hover:text-lilac transition-colors"
        >
          <span aria-hidden="true">←</span> Back to Tech Portfolio
        </Link>
        <span className="text-[9px] text-muted-foreground">
          {cat.name} · {categoryProjects.length} project{categoryProjects.length !== 1 ? "s" : ""}
        </span>
      </div>
    </PortfolioPageShell>
  )
}
