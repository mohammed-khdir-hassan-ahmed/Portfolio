"use client";

import * as React from "react";
import {
  Briefcase,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

const CV_PDF_PATH = "/cv/Mohammed-Kh-Hassan-CV.pdf";

const cvSkills = [
  "Next.js",
  "React.js",
  "JavaScript",
  "HTML5 & CSS",
  "Tailwind CSS",
  "Bootstrap",
  "Java",
  "Git & GitHub",
  "UI/UX & Wireframing",
  "Problem-Solving",
  "Project Management",
  "Team Collaboration",
];

export function CvSection() {
  const [open, setOpen] = React.useState(false);
  const [viewMode, setViewMode] = React.useState<"styled" | "pdf">("styled");

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <section
      id="cv"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
          Curriculum Vitae
        </p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          My Resume &amp; CV
        </h2>
      </div>

      {/* Interactive CV Preview Card */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className="group relative cursor-pointer overflow-hidden rounded-3xl border border-border/80 bg-card/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl sm:p-8"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-violet-500/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-500">
                <FileText className="size-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                  Mohammed Kh. Hassan
                </h3>
                <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                  Next.js Developer &amp; Web Designer · Sulaymaniyah, Qalatdizah
                </p>
              </div>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Detail-oriented Next.js Developer and Web Designer with a strong
              foundation in Front-End development, Design Thinking, wireframing,
              and building modern user-centric web applications.
            </p>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary/60 px-3 py-1 text-xs font-medium">
                <Briefcase className="size-3.5 text-violet-500" />
                Freelance Web Developer (2025 – Present)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary/60 px-3 py-1 text-xs font-medium">
                <GraduationCap className="size-3.5 text-sky-500" />
                Sulaymaniyah Polytechnic University (2022–2026)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary/60 px-3 py-1 text-xs font-medium">
                <Languages className="size-3.5 text-emerald-500" />
                Kurdish · English · Persian
              </span>
            </div>
          </div>

          <div
            className="flex flex-col gap-2.5 sm:flex-row lg:flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-foreground px-5 text-sm font-semibold text-background transition-all hover:opacity-90"
            >
              <Eye className="size-4" />
              View Full CV
            </button>
            <a
              href={CV_PDF_PATH}
              download="Mohammed-Kh-Hassan-CV.pdf"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-border bg-secondary/70 px-5 text-sm font-semibold text-foreground transition-colors hover:border-violet-500/40 hover:bg-accent"
            >
              <Download className="size-4 text-violet-500" />
              Download PDF
            </a>
          </div>
        </div>
      </div>

      {/* Full CV Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 bg-card/80 px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-2">
                <FileText className="size-4 text-violet-500" />
                <span className="text-sm font-semibold">
                  Mohammed Kh. Hassan — CV
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-xl border border-border bg-secondary/50 p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setViewMode("styled")}
                    className={`rounded-lg px-2.5 py-1 font-medium transition-colors ${
                      viewMode === "styled"
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Resume View
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("pdf")}
                    className={`rounded-lg px-2.5 py-1 font-medium transition-colors ${
                      viewMode === "pdf"
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Original PDF
                  </button>
                </div>

                <a
                  href={CV_PDF_PATH}
                  download="Mohammed-Kh-Hassan-CV.pdf"
                  className="inline-flex h-8 items-center gap-1.5 rounded-xl bg-violet-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  <Download className="size-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <a
                  href={CV_PDF_PATH}
                  target="_blank"
                  rel="noreferrer noopener"
                  title="Open PDF in new tab"
                  className="inline-flex size-8 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ExternalLink className="size-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close CV modal"
                  className="inline-flex size-8 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            {viewMode === "pdf" ? (
              <div className="h-[76vh] w-full bg-muted/30">
                <iframe
                  src={CV_PDF_PATH}
                  title="Mohammed Kh. Hassan CV PDF"
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="overflow-y-auto p-5 sm:p-8">
                <div className="space-y-7">
                  {/* Header */}
                  <div className="flex flex-col justify-between gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        Mohammed Kh. Hassan
                      </h3>
                      <p className="mt-1 text-sm font-medium text-violet-600 dark:text-violet-400">
                        Web Developer · Next.js Developer &amp; Web Designer
                      </p>
                    </div>
                    <div className="space-y-1 text-xs text-muted-foreground sm:text-right">
                      <p className="flex items-center gap-1.5 sm:justify-end">
                        <Phone className="size-3.5 text-sky-500" />
                        0751 027 8484 · 0771 977 6307
                      </p>
                      <p className="flex items-center gap-1.5 sm:justify-end">
                        <Mail className="size-3.5 text-violet-500" />
                        hamakhdir494@gmail.com
                      </p>
                      <p className="flex items-center gap-1.5 sm:justify-end">
                        <MapPin className="size-3.5 text-emerald-500" />
                        Sulaymaniyah, Qalatdizah
                      </p>
                    </div>
                  </div>

                  {/* Profile */}
                  <div className="space-y-2">
                    <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                      <Sparkles className="size-3.5" />
                      Profile
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Detail-oriented Next.js Developer and Web Designer with a
                      strong foundation in Front-End development and
                      user-centric design. Skilled in Design Thinking,
                      wireframing, complex problem-solving, project management
                      tools, and collaborative teamwork to deliver fast,
                      polished digital experiences.
                    </p>
                  </div>

                  {/* Experience & Education */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-3 rounded-2xl border border-border/70 bg-card/60 p-5">
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                        <Briefcase className="size-3.5" />
                        Experience
                      </h4>
                      <div>
                        <p className="text-sm font-semibold">
                          Freelance Web Developer
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Jan 2025 – Present
                        </p>
                        <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-muted-foreground">
                          <li>
                            Built a full-featured Dental Clinic Website with
                            Next.js, enhancing patient engagement and online
                            booking.
                          </li>
                          <li>
                            Designed and developed digital menus and web
                            platforms for local cafes and restaurants.
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-3 rounded-2xl border border-border/70 bg-card/60 p-5">
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                        <GraduationCap className="size-3.5" />
                        Education &amp; Languages
                      </h4>
                      <div>
                        <p className="text-sm font-semibold">
                          Sulaymaniyah Polytechnic University
                        </p>
                        <p className="text-xs text-muted-foreground">
                          2022 – 2026
                        </p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          Continuous Learning in Modern Web Technologies.
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div>
                          <div className="flex justify-between text-xs">
                            <span>English</span>
                            <span className="font-mono text-muted-foreground">
                              60%
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
                            <div className="h-full w-[60%] rounded-full bg-violet-500" />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs">
                            <span>Persian</span>
                            <span className="font-mono text-muted-foreground">
                              70%
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
                            <div className="h-full w-[70%] rounded-full bg-sky-500" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="space-y-3">
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                      Technical &amp; Soft Skills
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {cvSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-border/80 bg-secondary/60 px-3 py-1.5 text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
