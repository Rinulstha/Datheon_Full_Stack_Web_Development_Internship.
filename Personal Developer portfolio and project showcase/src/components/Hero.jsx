
import {
  ArrowDown,
  ArrowUpRight,
 
  MapPin,
} from "lucide-react";

import { personalInfo } from "../data/portfolioData";

export default function Hero() {
  return (
    <section
      id="home"
      className="container-custom flex min-h-screen items-center pt-24"
    >
      <div className="grid w-full items-center gap-14 md:grid-cols-2">

        {/* Left Content */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            Available for opportunities
          </div>

          <p className="mb-4 text-lg font-medium text-zinc-500 dark:text-zinc-400">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Rinul
            <br />
            <span className="text-violet-500">Shrestha.</span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-zinc-700 dark:text-zinc-200 sm:text-2xl">
            Full Stack Developer
          </h2>

          <p className="mt-5 max-w-lg text-base leading-8 text-zinc-600 dark:text-zinc-400">
            {personalInfo.description}
          </p>

          <div className="mt-6 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            <MapPin size={16} />
            {personalInfo.location}
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 font-medium text-white transition hover:bg-violet-700"
            >
              View Projects
              <ArrowUpRight size={18} />
            </a>

            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-zinc-300 px-6 py-3.5 font-medium transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              View Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-zinc-500 transition hover:text-violet-500"
            >
             github
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-500 transition hover:text-violet-500"
            >
              linkedin
            </a>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
          <div className="absolute h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative w-full rounded-3xl border border-zinc-200 bg-white p-7 shadow-xl shadow-zinc-200/40 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/30">
            <div className="mb-7 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-2 text-xs text-zinc-400">
                developer.js
              </span>
            </div>

            <div className="space-y-4 font-mono text-sm leading-7">
              <p>
                <span className="text-violet-500">const</span>{" "}
                <span className="text-blue-500">developer</span> = {"{"}
              </p>

              <p className="pl-5">
                name: <span className="text-green-500">"Rinul"</span>,
              </p>

              <p className="pl-5">
                role: <span className="text-green-500">"Full Stack Developer"</span>,
              </p>

              <p className="pl-5">
                passion: <span className="text-green-500">"Building products"</span>,
              </p>

              <p className="pl-5">
                learning: <span className="text-green-500">"Every day"</span>,
              </p>

              <p>{"};"}</p>

              <p className="pt-3 text-violet-500">
                // Turning ideas into reality.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-3 rounded-xl border border-zinc-200 bg-white px-5 py-3 shadow-lg dark:border-zinc-700 dark:bg-zinc-800 sm:-right-7">
            <p className="text-sm font-semibold">React + Node.js</p>
            <p className="text-xs text-zinc-500">My development stack</p>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 animate-bounce text-zinc-400 md:block"
        aria-label="Scroll to about"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
