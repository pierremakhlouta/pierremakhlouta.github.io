import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Metrics, ProjectLinks } from "@/components/CaseStudy";
import { Container, Node, PageHeader, Terminus } from "@/components/layout";
import Screenshot from "@/components/Screenshot";
import { projects, type Project } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "PSells, Evenly and MacroLift: three projects, each built, tested and deployed like a production service.",
};

// Projects with no screenshots show their diagram instead.
const diagrams: Partial<Record<Project["slug"], ReactNode>> = {};

// Text always leads on the left so every project's node sits on the trace.
function ProjectEntry({ project }: { project: Project }) {
  const phones = project.hero.length > 0 && project.hero.every((s) => s.frame === "phone");
  // A diagram needs more room than a screenshot, so it sits full width under the text.
  const diagram = project.hero.length === 0;
  return (
    <article aria-labelledby={`${project.slug}-entry`} className="trace trace-fill py-12 md:py-20">
      <div className={`grid items-center gap-10 ${diagram ? "" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"}`}>
        <div>
          <h2 id={`${project.slug}-entry`} className="relative text-4xl font-bold tracking-[-0.035em] md:text-[3.5rem] md:leading-none">
            <Node />
            <Link href={`/projects/${project.slug}/`} className="hover:text-accent">
              {project.name}
            </Link>
          </h2>
          <p className="mt-4 text-lg leading-snug md:text-xl">{project.tagline}</p>
          <p className="mt-4 max-w-[52ch] text-muted">{project.summary}</p>
          <Metrics results={project.results.slice(0, 2)} className="mt-7 border-y border-rule py-5" />
          <p className="mt-7">
            <Link
              href={`/projects/${project.slug}/`}
              className="inline-block rounded-md bg-ink px-4 py-2.5 font-medium text-paper transition-colors hover:bg-accent"
            >
              {/* Phones show the short label; the project name stays in the accessible name. */}
              Read the <span className="max-sm:sr-only">{project.name} </span>case study
            </Link>
          </p>
          <ProjectLinks project={project} className="mt-5" />
        </div>
        <div className="min-w-0">
          {diagram ? (
            diagrams[project.slug]
          ) : phones ? (
            <div className="grid grid-cols-2 items-start gap-4 sm:gap-8">
              {project.hero.map((shot, i) => (
                <Screenshot
                  key={shot.alt}
                  shot={shot}
                  showCaption={false}
                  sizes="(min-width: 1024px) 272px, 45vw"
                  className={i % 2 === 1 ? "mt-12" : ""}
                />
              ))}
            </div>
          ) : (
            project.hero.map((shot) => (
              <Screenshot key={shot.alt} shot={shot} showCaption={false} sizes="(min-width: 1024px) 640px, 100vw" />
            ))
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" crumbs={[{ href: "/", label: "Home" }, { label: "Projects" }]}>
        <p className="text-lg md:text-xl">
          Each one is built, tested and deployed with the habits of a production service, from infrastructure in code
          to database rules that enforce who can see what.
        </p>
      </PageHeader>
      <Container>
        {projects.map((p) => (
          <ProjectEntry key={p.slug} project={p} />
        ))}
      </Container>
      <Terminus>
        <p className="max-w-[40ch] text-xl leading-snug md:text-2xl">
          All three repositories are public, with their architecture and design decisions written up alongside the code.
        </p>
      </Terminus>
    </>
  );
}
