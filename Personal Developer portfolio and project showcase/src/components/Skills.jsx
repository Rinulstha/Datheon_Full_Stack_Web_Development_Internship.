
import { skills } from "../data/portfolioData";
import { Code2 } from "lucide-react";

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-zinc-100/70 dark:bg-zinc-900/40">
      <div className="container-custom">

        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-500">
            What I work with
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Technical Skills
          </h2>

          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            Technologies and tools I use to build applications.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mb-6 flex items-center gap-3">
                <Code2 className="text-violet-500" size={23} />

                <h3 className="text-lg font-semibold">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-violet-400 hover:text-violet-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
