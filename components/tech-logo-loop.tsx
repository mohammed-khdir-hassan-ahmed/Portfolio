"use client";

import LogoLoop from "@/components/LogoLoop";
import {
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";

const techLogos = [
  { node: <SiHtml5 />, title: "HTML5", hoverColor: "#e34f26" },
  { node: <SiCss />, title: "CSS3", hoverColor: "#1572b6" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", hoverColor: "#38bdf8" },
  { node: <SiBootstrap />, title: "Bootstrap", hoverColor: "#7952b3" },
  { node: <SiJavascript />, title: "JavaScript", hoverColor: "#f7df1e" },
  { node: <FaJava />, title: "Java", hoverColor: "#f89820" },
  { node: <SiReact />, title: "React.js", hoverColor: "#61dafb" },
  { node: <SiNextdotjs />, title: "Next.js" },
  { node: <SiGit />, title: "Git", hoverColor: "#f05032" },
  { node: <SiGithub />, title: "GitHub" },
];

export function TechLogoLoop() {
  return (
    <div className="w-full py-4">
      <LogoLoop
        logos={techLogos}
        speed={90}
        direction="left"
        logoHeight={42}
        gap={52}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutWidth={0.14}
        labels="below"
        muted={0.35}
        scrollBoost={0.25}
        ariaLabel="Technologies I work with"
      />
    </div>
  );
}
