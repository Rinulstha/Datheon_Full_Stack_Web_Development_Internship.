
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">

        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-500">
            My recent work
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Featured Projects
          </h2>

          <p className="mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
            Some of the projects I've worked on while learning and
            developing my skills.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-7 transition hover:-translate-y-1 hover:border-violet-400 dark:border-zinc-800 dark:bg-zinc-900"
            >
              {/* Project Header */}
              <div className="mb-7 flex items-center justify-between">
                <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">
                  {project.category}
                </span>

                <span className="text-sm text-zinc-400">
                  0{project.id}
                </span>
              </div>

              <h3 className="text-2xl font-bold transition group-hover:text-violet-500">
                {project.title}
              </h3>

              <p className="mt-4 flex-1 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mt-7 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-zinc-100 px-3 py-1.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="mt-8 flex items-center gap-5 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-violet-500"
                >
                   
                  Source Code
                </a>

                {project.live !== "#" && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-violet-500"
                  >
                    <ExternalLink size={17} />
                    Live Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://github.com/Rinulstha"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 px-6 py-3 font-medium transition hover:border-violet-500 hover:text-violet-500 dark:border-zinc-700"
          >
            View More on GitHub
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}
