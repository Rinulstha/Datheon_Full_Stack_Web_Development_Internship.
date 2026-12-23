
import { ArrowUp } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-7 dark:border-zinc-800">
      <div className="container-custom flex flex-col items-center justify-between gap-4 sm:flex-row">

        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>

        <a
          href="#home"
          className="flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-violet-500"
        >
          Back to top
          <ArrowUp size={16} />
        </a>

      </div>
    </footer>
  );
}
