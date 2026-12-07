import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Languages,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Stethoscope,
  Terminal,
  Utensils,
  Workflow,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { CopyEmailButton } from "@/components/copy-email-button";
import { GrainMass } from "@/components/grain-mass";
import { InteractiveBackground } from "@/components/interactive-background";
import { ThemeSpecularButton } from "@/components/theme-specular-button";
import { ScrollToTopSling } from "@/components/scroll-to-top-sling";
import { ThemeGlowCursor } from "@/components/theme-glow-cursor";
import { TechLogoLoop } from "@/components/tech-logo-loop";
import AnimatedTestimonialsDemo from "@/components/animated-testimonials-demo";
import TechText from "@/components/TechText";
import Lanyard from "@/components/Lanyard";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const skillGroups = [
  {
    title: "Frontend & Frameworks",
    icon: Code2,
    accent:
      "bg-violet-500/12 text-violet-600 dark:text-violet-400 border-violet-500/20",
    description: "Modern component-driven architecture and high-speed web apps.",
    skills: ["Next.js", "React.js", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Styling & Design",
    icon: Layers,
    accent:
      "bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/20",
    description: "User-centric interfaces shaped by design thinking & clarity.",
    skills: [
      "Tailwind CSS",
      "Bootstrap",
      "Design Thinking",
      "Wireframing",
      "Responsive UI",
    ],
  },
  {
    title: "Workflow & Delivery",
    icon: Workflow,
    accent:
      "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    description: "Structured execution, version control, and team alignment.",
    skills: [
      "Git & GitHub",
      "Project Management Tools",
      "Problem-Solving",
      "Strong Communication",
      "Computer Literacy",
    ],
  },
];

const languages = [
  { name: "Persian", level: 70, bar: "from-violet-500 to-indigo-500" },
  { name: "English", level: 60, bar: "from-sky-500 to-emerald-500" },
];

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <InteractiveBackground />
      <ThemeGlowCursor />

      {/* Ambient Top Aurora Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[560px] overflow-hidden">
        <div className="absolute left-1/2 top-[-180px] h-[460px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500/20 via-sky-500/15 to-emerald-500/20 blur-3xl dark:from-violet-600/25 dark:via-indigo-500/15 dark:to-emerald-500/20" />
      </div>

      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section id="about" className="relative overflow-x-clip">
          <GrainMass className="-z-10 opacity-90 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_90%)]" />
          <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]" />

          {/* Full-width Desktop 3D Lanyard Overlay — drag freely anywhere across the Hero */}
          <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
            <Lanyard
              frontImage="/image/lanyard-card.jpg"
              frontHandle="@hamasha027"
              backImage="/image/logo.png"
              backLines={["07719776307", "07510278487"]}
              backTelegram="@hamasha027"
              imageFit="cover"
              finish="glossy"
              metal="silver"
              strapColor="#111111"
              cardColor="#ffffff"
              anchor="right"
              cornerRadius={0.35}
              size={0.56}
              strapLength={0.42}
              interactive
              intro
            />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-4 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="flex flex-col gap-6 lg:col-span-7">
             

                <div className="space-y-4">
                  <div className="flex flex-col -space-y-3 sm:-space-y-4">
                    <div className="relative h-20 w-full sm:h-24">
                      <TechText
                        text="Mohammed Kh."
                        align="left"
                        fontWeight={700}
                        fontSize={112}
                        accentColor="#8b5cf6"
                        reveal="letter"
                        dashLength={4}
                        dashGap={2}
                        specks={15}
                        intro="assemble"
                        introDuration={1.6}
                        clickKick
                        guides={false}
                      />
                    </div>
                    <div className="relative h-20 w-full sm:h-24 text-violet-600 dark:text-violet-400">
                      <TechText
                        text="Hassan"
                        align="left"
                        fontWeight={700}
                        fontSize={112}
                        color="currentColor"
                        accentColor="#0ea5e9"
                        reveal="letter"
                        dashLength={4}
                        dashGap={2}
                        specks={15}
                        intro="assemble"
                        introDuration={1.9}
                        clickKick
                        guides={false}
                      />
                    </div>
                  </div>
                  <p className="font-mono text-sm font-medium tracking-wide text-muted-foreground sm:text-base">
                    Next.js Developer &amp; Web Designer
                  </p>
                  <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    Detail-oriented Front-End Developer turning ideas into fast,
                    memorable web products. I combine{" "}
                    <span className="font-medium text-foreground">
                      Design Thinking
                    </span>
                    ,{" "}
                    <span className="font-medium text-foreground">
                      wireframing
                    </span>
                    , and modern{" "}
                    <span className="font-medium text-foreground">Next.js</span>{" "}
                    engineering to ship polished digital experiences.
                  </p>
                </div>

                <div className="flex flex-nowrap items-center gap-1.5 sm:gap-2.5">
                  <Badge
                    variant="accent"
                    className="px-2.5 py-1 text-[10px] sm:px-3.5 sm:text-xs"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-emerald-500 animate-pulse sm:size-2" />
                    Available Freelance &amp; Projects
                  </Badge>
                  <Badge
                    variant="outline"
                    className="px-2.5 py-1 text-[10px] text-muted-foreground backdrop-blur-sm sm:px-3 sm:text-xs"
                  >
                    <MapPin className="size-3 shrink-0 text-violet-500" />
                    Sulaymaniyah, Qalatdizah
                  </Badge>
                </div>

                <div className="grid grid-cols-2 items-center gap-2.5 pt-2 sm:flex sm:flex-wrap sm:gap-3">
                  <ThemeSpecularButton
                    href="#projects"
                    variant="primary"
                    size="md"
                    className="w-full !px-3 !text-xs sm:w-auto sm:!px-6 sm:!text-sm"
                  >
                    Explore Projects
                    <ArrowUpRight className="size-3.5 sm:size-4" />
                  </ThemeSpecularButton>
                  <ThemeSpecularButton
                    href="#contact"
                    variant="secondary"
                    size="md"
                    className="w-full !px-3 !text-xs sm:w-auto sm:!px-6 sm:!text-sm"
                  >
                    <Mail className="size-3.5 sm:size-4" />
                    Get in Touch
                  </ThemeSpecularButton>
                </div>
              </div>

              {/* Full-width Mobile 3D Lanyard — tall playground so pulling down never clips */}
              <div className="pointer-events-none relative z-20 -mx-4 -mt-8 -mb-[440px] h-[860px] w-screen sm:-mx-6 lg:hidden">
                <Lanyard
                  frontImage="/image/lanyard-card.jpg"
                  frontHandle="@hamasha027"
                  backImage="/image/logo.png"
                  backLines={["07719776307", "07510278487"]}
                  backTelegram="@hamasha027"
                  imageFit="cover"
                  finish="glossy"
                  metal="silver"
                  strapColor="#111111"
                  cardColor="#ffffff"
                  anchor="center"
                  cornerRadius={0.35}
                  size={0.34}
                  strapLength={0}
                  elasticity={0.3}
                  interactive
                  intro
                />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section
          id="projects"
          className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                Selected Work
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Featured Projects
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Real-world freelance products crafted for local clinics, cafes,
              and restaurants with a focus on speed and usability.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Project 1: Dental Clinic Website */}
            <Card className="group overflow-hidden rounded-3xl border-border/80 p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5">
              <div className="relative border-b border-border/60 bg-gradient-to-br from-emerald-500/12 via-sky-500/8 to-transparent p-6 sm:p-8">
                <div className="rounded-2xl border border-border/80 bg-background/95 p-4 shadow-md backdrop-blur-sm transition-transform duration-300 group-hover:scale-[1.01]">
                  <div className="flex items-center justify-between border-b border-border/60 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        <Stethoscope className="size-4" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold">SmileCare Dental</p>
                        <p className="text-[10px] text-muted-foreground">
                          Patient Portal &amp; Booking
                        </p>
                      </div>
                    </div>
                    <Badge variant="accent" className="text-[10px]">
                      <CheckCircle2 className="size-3" />
                      Online Booking
                    </Badge>
                  </div>
                  <div className="mt-3.5 grid grid-cols-3 gap-2">
                    {["09:30 AM", "11:00 AM", "02:15 PM"].map((slot, i) => (
                      <div
                        key={slot}
                        className={`rounded-xl border px-2.5 py-2 text-center font-mono text-[11px] transition-colors ${
                          i === 1
                            ? "border-emerald-500/50 bg-emerald-500 text-white font-semibold shadow-sm"
                            : "border-border/70 bg-secondary/40 text-muted-foreground"
                        }`}
                      >
                        {slot}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">
                      Dental Clinic Website
                    </CardTitle>
                    <Badge variant="secondary" className="font-mono text-[11px]">
                      2025
                    </Badge>
                  </div>
                  <CardDescription className="text-sm leading-relaxed">
                    Developed a responsive and user-friendly website using
                    Next.js to improve patient engagement, present dental
                    treatments clearly, and streamline online appointment
                    booking.
                  </CardDescription>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Next.js",
                    "React.js",
                    "Tailwind CSS",
                    "Responsive UI",
                    "Wireframing",
                  ].map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="rounded-lg font-mono text-[11px]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>

            {/* Project 2: Digital Menus & Platforms */}
            <Card className="group overflow-hidden rounded-3xl border-border/80 p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/5">
              <div className="relative border-b border-border/60 bg-gradient-to-br from-amber-500/12 via-rose-500/8 to-transparent p-6 sm:p-8">
                <div className="rounded-2xl border border-border/80 bg-background/95 p-4 shadow-md backdrop-blur-sm transition-transform duration-300 group-hover:scale-[1.01]">
                  <div className="flex items-center justify-between border-b border-border/60 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                        <Utensils className="size-4" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold">
                          Cafe &amp; Bistro Menu
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          Interactive Mobile Platform
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-[10px]">
                      QR Menu
                    </Badge>
                  </div>
                  <div className="mt-3.5 space-y-2">
                    {[
                      { name: "Specialty Espresso", price: "3,500 IQD" },
                      { name: "Artisan Iced Latte", price: "4,500 IQD" },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between rounded-xl border border-border/70 bg-secondary/40 px-3 py-2 text-xs"
                      >
                        <span className="font-medium">{item.name}</span>
                        <span className="font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">
                      Digital Menus &amp; Cafe Platforms
                    </CardTitle>
                    <Badge variant="secondary" className="font-mono text-[11px]">
                      2025
                    </Badge>
                  </div>
                  <CardDescription className="text-sm leading-relaxed">
                    Created interactive, mobile-friendly online menus and
                    digital platforms for local cafes and restaurants,
                    delivering instant browsing and a modern dining experience.
                  </CardDescription>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Next.js",
                    "JavaScript",
                    "Tailwind CSS",
                    "Bootstrap",
                    "Mobile-First",
                  ].map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="rounded-lg font-mono text-[11px]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Skills & Continuous Learning Section */}
        <section
          id="skills"
          className="border-y border-border/60 bg-secondary/30 py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                Capabilities
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Skills &amp; Craft
              </h2>
            </div>

            <div className="mb-10">
              <TechLogoLoop />
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {skillGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <Card
                    key={group.title}
                    className="rounded-3xl bg-card/90 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20"
                  >
                    <CardHeader>
                      <div
                        className={`mb-2 flex size-11 items-center justify-center rounded-2xl border ${group.accent}`}
                      >
                        <Icon className="size-5" />
                      </div>
                      <CardTitle className="text-lg">{group.title}</CardTitle>
                      <CardDescription>{group.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="rounded-lg px-3 py-1 text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Continuous Learning Banner */}
            <Card className="mt-6 flex-col items-start justify-between gap-4 rounded-3xl border-violet-500/20 bg-gradient-to-r from-violet-500/8 via-card to-sky-500/8 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20">
                  <Sparkles className="size-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold tracking-tight">
                    Continuous Learning in Web Technologies
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Passionate about staying updated with modern web development
                    trends, frameworks, and performance optimization.
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="shrink-0 rounded-full font-mono">
                <Cpu className="size-3 text-violet-500" />
                Always Evolving
              </Badge>
            </Card>
          </div>
        </section>

        {/* Testimonials Section */}
        <section
          id="testimonials"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="mb-4 space-y-2 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Testimonials
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              What People Say
            </h2>
          </div>
          <AnimatedTestimonialsDemo />
        </section>

        {/* Experience, Education & Languages */}
        <section
          id="experience"
          className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mb-12 space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Background
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Experience &amp; Education
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Experience */}
            <Card className="rounded-3xl lg:col-span-7">
              <CardHeader>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase className="size-4 text-violet-500" />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Experience
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="relative border-l-2 border-violet-500/30 pl-6">
                  <span className="absolute -left-[7px] top-1.5 size-3 rounded-full bg-violet-600 ring-4 ring-background" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold">
                      Freelance Web Developer
                    </h3>
                    <Badge variant="secondary" className="rounded-full font-mono text-xs">
                      <Calendar className="size-3" />
                      January 2025 — Present
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Independent · Sulaymaniyah, Iraq
                  </p>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                    <li className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet-500" />
                      <span>
                        <strong className="font-medium text-foreground">
                          Dental Clinic Website:
                        </strong>{" "}
                        Developed a responsive and user-friendly website using
                        Next.js to improve patient engagement and online
                        booking.
                      </span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-500" />
                      <span>
                        <strong className="font-medium text-foreground">
                          Digital Menus &amp; Platforms:
                        </strong>{" "}
                        Created interactive, mobile-friendly online menus and
                        platforms for local cafes and restaurants.
                      </span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Education & Languages */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <Card className="rounded-3xl">
                <CardHeader>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <GraduationCap className="size-4 text-sky-500" />
                    <span className="font-mono text-xs uppercase tracking-wider">
                      Education
                    </span>
                  </div>
                  <CardTitle className="pt-1 text-lg">
                    Sulaymaniyah Polytechnic University
                  </CardTitle>
                  <CardDescription className="font-mono text-xs">
                    2022 — 2026
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="rounded-3xl">
                <CardHeader>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Languages className="size-4 text-emerald-500" />
                    <span className="font-mono text-xs uppercase tracking-wider">
                      Languages
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {languages.map((lang) => (
                    <div key={lang.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{lang.name}</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {lang.level}%
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${lang.bar}`}
                          style={{ width: `${lang.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="border-t border-border/60 bg-secondary/30 py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[28px] bg-gradient-to-br from-violet-500/25 via-border/60 to-emerald-500/25 p-[1px] shadow-xl shadow-black/5 dark:shadow-black/30">
              <Card className="relative overflow-hidden rounded-[27px] border-0 bg-card/95 p-8 sm:p-12">
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <Badge variant="accent" className="px-3.5 py-1">
                      Open to Opportunities
                    </Badge>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                      Let&apos;s build something{" "}
                      <span className="bg-gradient-to-r from-violet-600 to-sky-500 bg-clip-text text-transparent dark:from-violet-400 dark:to-emerald-400">
                        extraordinary
                      </span>
                      .
                    </h2>
                    <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Need a modern Next.js website, a digital menu platform, or
                      a front-end developer to join your team? Reach out
                      directly by email or phone.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <ThemeSpecularButton
                        href="mailto:hamakhdir494@gmail.com"
                        variant="primary"
                        size="md"
                      >
                        <Mail className="size-4" />
                        Send Email
                      </ThemeSpecularButton>
                      <CopyEmailButton email="hamakhdir494@gmail.com" />
                    </div>
                  </div>

                  <div className="space-y-3 lg:col-span-5">
                    <a
                      href="mailto:hamakhdir494@gmail.com"
                      className="flex items-center gap-3.5 rounded-2xl border border-border/70 bg-secondary/45 p-4 transition-all hover:border-violet-500/40 hover:bg-accent"
                    >
                      <Mail className="size-4 shrink-0 text-violet-500" />
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">Email</p>
                        <p className="truncate text-sm font-medium">
                          hamakhdir494@gmail.com
                        </p>
                      </div>
                    </a>

                    <a
                      href="tel:07510278484"
                      className="flex items-center gap-3.5 rounded-2xl border border-border/70 bg-secondary/45 p-4 transition-all hover:border-sky-500/40 hover:bg-accent"
                    >
                      <Phone className="size-4 shrink-0 text-sky-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Phone</p>
                        <p className="font-mono text-sm font-medium">
                          0751 027 8484 · 0771 977 6307
                        </p>
                      </div>
                    </a>

                    <div className="flex items-center gap-3.5 rounded-2xl border border-border/70 bg-secondary/45 p-4">
                      <MapPin className="size-4 shrink-0 text-emerald-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Location</p>
                        <p className="text-sm font-medium">
                          Sulaymaniyah, Qalatdizah
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Mohammed Kh. Hassan. All rights reserved.</p>
          <p className="font-mono">
            Built with Next.js, Tailwind CSS &amp; shadcn/ui
          </p>
        </div>
      </footer>

      <ScrollToTopSling />
    </div>
  );
}
