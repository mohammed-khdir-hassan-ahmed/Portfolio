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
import {
  SiInstagram,
  SiSnapchat,
  SiWhatsapp,
  SiFacebook,
  SiTelegram,
} from "react-icons/si";
import { Navbar } from "@/components/navbar";
import { CopyEmailButton } from "@/components/copy-email-button";
import { GrainMass } from "@/components/grain-mass";
import { InteractiveBackground } from "@/components/interactive-background";
import { ThemeSpecularButton } from "@/components/theme-specular-button";
import { ScrollToTopSling } from "@/components/scroll-to-top-sling";
import { ThemeGlowCursor } from "@/components/theme-glow-cursor";
import { TechLogoLoop } from "@/components/tech-logo-loop";
import AnimatedTestimonialsDemo from "@/components/animated-testimonials-demo";
import { CvSection } from "@/components/cv-section";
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

const socials = [
  {
    name: "Instagram",
    handle: "@hamasha027",
    href: "https://www.instagram.com/hamasha027?bqrl=Y2VpcXliOHVzOGx2&utm_source=qr",
    icon: SiInstagram,
    color: "text-[#E1306C]",
  },
  {
    name: "Snapchat",
    handle: "hama_sha05",
    href: "https://www.snapchat.com/add/hama_sha05",
    icon: SiSnapchat,
    color: "text-amber-500 dark:text-[#FFFC00]",
  },
  {
    name: "WhatsApp",
    handle: "07719776307",
    href: "https://wa.me/9647719776307",
    icon: SiWhatsapp,
    color: "text-[#25D366]",
  },
  {
    name: "Facebook",
    handle: "Mohammed Kh Hassan",
    href: "https://www.facebook.com/share/1CWEaJbcAn/?mibextid=wwXIfr",
    icon: SiFacebook,
    color: "text-[#1877F2]",
  },
  {
    name: "Telegram",
    handle: "@hamasha027",
    href: "https://t.me/hamasha027",
    icon: SiTelegram,
    color: "text-[#229ED9]",
  },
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

            <div>
              <TechLogoLoop />
            </div>
          </div>
        </section>

        {/* Project Gallery Section */}
        <section
          id="projects"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="mb-10 space-y-2 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Project Gallery
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              My Projects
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

        {/* CV Section */}
        <CvSection />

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

                {/* Social Media Links */}
                <div className="mt-8 border-t border-border/60 pt-7">
                  <p className="mb-3.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Social Media
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                    {socials.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.name}
                          href={item.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group flex items-center gap-3 rounded-2xl border border-border/70 bg-secondary/40 px-3.5 py-3 transition-all hover:-translate-y-0.5 hover:border-violet-500/40 hover:bg-accent"
                        >
                          <Icon className={`size-5 shrink-0 ${item.color}`} />
                          <div className="min-w-0">
                            <p className="text-[11px] text-muted-foreground">
                              {item.name}
                            </p>
                            <p className="truncate text-xs font-medium">
                              {item.handle}
                            </p>
                          </div>
                        </a>
                      );
                    })}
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
          <div className="flex items-center gap-3">
            {socials.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={item.name}
                  title={`${item.name}: ${item.handle}`}
                  className="flex size-8 items-center justify-center rounded-full border border-border/70 bg-card/70 transition-all hover:scale-110 hover:border-violet-500/40"
                >
                  <Icon className={`size-4 ${item.color}`} />
                </a>
              );
            })}
          </div>
        </div>
      </footer>

      <ScrollToTopSling />
    </div>
  );
}
