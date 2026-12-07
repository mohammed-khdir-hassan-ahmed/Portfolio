import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

const projectShowcases = [
  [
    {
      name: "Dental Clinic Website",
      designation: "Next.js · Online Booking",
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Dental Clinic — Appointments",
      designation: "Responsive Patient UI",
      src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Dental Clinic — Services",
      designation: "Tailwind CSS · React",
      src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1600&auto=format&fit=crop",
    },
  ],
  [
    {
      name: "Digital Cafe Menu",
      designation: "Next.js · QR Mobile Menu",
      src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Cafe Menu — Categories",
      designation: "Interactive UI",
      src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Cafe Menu — Specials",
      designation: "Mobile-First Design",
      src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1600&auto=format&fit=crop",
    },
  ],
  [
    {
      name: "Restaurant Platform",
      designation: "React · Tailwind CSS",
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Restaurant — Dishes",
      designation: "Fast Ordering Flow",
      src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Restaurant — Table View",
      designation: "Bootstrap · JavaScript",
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop",
    },
  ],
  [
    {
      name: "Interactive Portfolio",
      designation: "Next.js · Three.js · WebGL",
      src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Portfolio — UI Craft",
      designation: "shadcn/ui · Dark & Light",
      src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Portfolio — Components",
      designation: "Motion · Custom Shaders",
      src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1600&auto=format&fit=crop",
    },
  ],
];

export default function AnimatedTestimonialsDemo() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {projectShowcases.map((slides, index) => (
        <AnimatedTestimonials key={index} testimonials={slides} />
      ))}
    </div>
  );
}
