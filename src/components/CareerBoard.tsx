import { useState } from "react";
import { Briefcase, Mail } from "lucide-react";
import type { JobOpening } from "../lib/content";

interface CareerBoardProps {
  jobs: JobOpening[];
  applyEmail: string;
}

const DIVISIONS = ["All", "Accounts", "Software Development"] as const;

export default function CareerBoard({ jobs, applyEmail }: CareerBoardProps) {
  const [division, setDivision] = useState<(typeof DIVISIONS)[number]>("All");

  const filteredJobs =
    division === "All" ? jobs : jobs.filter((job) => job.division === division);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter career openings by division"
        className="mb-8 flex flex-wrap justify-center gap-2"
      >
        {DIVISIONS.map((item) => {
          const active = division === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setDivision(item)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? "bg-accent text-white"
                  : "border border-line bg-surface text-heading hover:border-accent hover:text-accent"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6">
        {filteredJobs.map((job) => (
          <article
            key={job.code}
            className="rounded-xl border border-line bg-surface p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Briefcase className="h-5 w-5 text-accent" />
                <h3 className="font-heading text-xl font-bold text-heading">
                  {job.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-body">
                  {job.division}
                </span>
                <span className="bg-accent/10 rounded-full px-3 py-1 text-xs font-semibold text-accent">
                  Job Code: {job.code}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-body">
              {job.description}
            </p>

            <div className="mt-4">
              <h4 className="text-sm font-semibold text-heading">Key Skills</h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-body">
                {job.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <p className="text-xs text-body">
                Mention job code{" "}
                <strong className="text-heading">{job.code}</strong> in the
                subject line.
              </p>
              <a
                href={`mailto:${applyEmail}?subject=${encodeURIComponent(`Application for ${job.code} - ${job.title}`)}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto sm:py-2"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Apply via Email</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
