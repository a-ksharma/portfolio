import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { hasNonEmptyUrl, publicAssetExists } from "@/lib/public-assets";

function getRepoLabel(url: string, totalRepos: number): string {
  if (totalRepos <= 1) {
    return "Source";
  }
  try {
    const pathname = new URL(url).pathname.replace(/\/+$/, "");
    const segment = pathname.split("/").filter(Boolean).pop();
    return segment ? `Source (${segment})` : "Source";
  } catch {
    return "Source";
  }
}

function ProjectEntry({ project }: { project: Project }) {
  const showImage = Boolean(project.image) && publicAssetExists(project.image);
  const repoUrls = [project.repoUrl1, project.repoUrl2].filter(hasNonEmptyUrl);
  const hasLive = hasNonEmptyUrl(project.liveUrl);

  return (
    <article className="space-y-4 border-b border-[var(--rule)] pb-10 last:border-b-0 last:pb-0">
      {showImage && project.image && (
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-[var(--rule)] bg-[var(--bg-subtle)]">
          <Image
            src={project.image}
            alt={project.imageAlt?.trim() || `${project.title} screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 680px"
            className="object-cover"
          />
        </div>
      )}

      <div className="prose-measure space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">
            {project.title}
          </h3>

          {(repoUrls.length > 0 || hasLive) && (
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
              {repoUrls.map((repoUrl) => (
                <a
                  key={repoUrl}
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-7 items-center gap-1 text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent-hover)]"
                >
                  <span>{getRepoLabel(repoUrl, repoUrls.length)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
              {hasLive && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-7 items-center gap-1 text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent-hover)]"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>

        <p className="text-base leading-relaxed text-[var(--text)]">
          {project.summary}
        </p>

        {project.whatIBuilt.length > 0 && (
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--muted)]">
            {project.whatIBuilt.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}

        {project.stack.length > 0 && (
          <ul
            aria-label={`${project.title} technologies`}
            className="flex flex-wrap gap-2 pt-1"
          >
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-[var(--rule)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--text)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const sorted = [...projects].sort((a, b) => a.order - b.order);
  const featuredProjects = sorted.filter((p) => p.featured);
  const otherProjects = sorted.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[var(--rule)] py-12 sm:py-16"
    >
      <div className="space-y-10">
        <h2
          id="projects-heading"
          className="text-2xl font-bold tracking-tight text-[var(--text)]"
        >
          Projects
        </h2>

        {featuredProjects.length > 0 && (
          <div className="space-y-10">
            {featuredProjects.map((project) => (
              <ProjectEntry key={project.slug} project={project} />
            ))}
          </div>
        )}

        {otherProjects.length > 0 && (
          <div className="space-y-8 border-t border-[var(--rule)] pt-10">
            <h3 className="text-lg font-semibold text-[var(--muted)]">
              Other projects
            </h3>
            <div className="space-y-10">
              {otherProjects.map((project) => (
                <ProjectEntry key={project.slug} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
