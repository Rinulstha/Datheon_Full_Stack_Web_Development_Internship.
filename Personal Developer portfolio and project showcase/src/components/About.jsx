
import { GraduationCap, Code2, Lightbulb } from "lucide-react";
import { education } from "../data/portfolioData";

const highlights = [
  {
    icon: Code2,
    title: "Development",
    description: "Building scalable and maintainable web applications.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Enjoy learning new technologies and solving problems.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Computer Science and Information Technology.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">

        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-500">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            About Me
          </h2>

          <p className="mt-4 max-w-2xl leading-8 text-zinc-600 dark:text-zinc-400">
            I'm a Computer Science student and aspiring Full Stack
            Developer passionate about building modern web
            applications. I enjoy working with frontend and backend
            technologies, exploring new tools and continuously
            improving my development skills.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-violet-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-violet-500/50"
              >
                <div className="mb-5 inline-flex rounded-xl bg-violet-100 p-3 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                  <Icon size={24} />
                </div>

                <h3 className="mb-3 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-zinc-500 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Education */}
        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-violet-100 p-3 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
              <GraduationCap size={25} />
            </div>

            <div>
              <p className="text-sm text-violet-500">
                Education
              </p>

              <h3 className="mt-2 text-lg font-semibold">
                {education.degree}
              </h3>

              <p className="mt-2 text-zinc-500 dark:text-zinc-400">
                {education.institution} · {education.university}
              </p>

              <p className="mt-2 text-sm text-zinc-400">
                {education.period} · {education.status}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
