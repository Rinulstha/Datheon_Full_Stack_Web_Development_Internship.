
import { Mail, ArrowUpRight } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-zinc-100/70 dark:bg-zinc-900/40">
      <div className="container-custom">

        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-500">
            Get in touch
          </p>

          <h2 className="text-3xl font-bold sm:text-5xl">
            Let's Build Something
            <span className="text-violet-500"> Together.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-zinc-600 dark:text-zinc-400">
            I'm open to internship opportunities, collaborations
            and interesting projects. Feel free to reach out!
          </p>

          <a
            href={`mailto:${personalInfo.email}`}
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-violet-600 px-7 py-4 font-medium text-white transition hover:bg-violet-700"
          >
            <Mail size={19} />
            Say Hello
            <ArrowUpRight size={18} />
          </a>

          <div className="mt-12 flex justify-center gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-zinc-300 p-4 transition hover:border-violet-500 hover:text-violet-500 dark:border-zinc-700"
            >
              Github
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-zinc-300 p-4 transition hover:border-violet-500 hover:text-violet-500 dark:border-zinc-700"
            >
              Linkedin
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
