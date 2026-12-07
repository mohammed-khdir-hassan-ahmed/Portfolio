import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

const projectShowcases = [
  Array.from({ length: 14 }, (_, i) => ({
    name: "Dental Clinic Website",
    designation: `Next.js · Online Booking · Screen ${i + 1}`,
    src: `/dent/${i + 1}.png`,
  })),
  [
    {
      name: "Digital Cafe Menu",
      designation: "Next.js · QR Mobile Menu · Screen 1",
      src: "/caffe/1.png",
    },
    {
      name: "Digital Cafe Menu",
      designation: "Next.js · QR Mobile Menu · Screen 2",
      src: "/caffe/2.png",
    },
    {
      name: "Digital Cafe Menu",
      designation: "Next.js · QR Mobile Menu · Screen 3",
      src: "/caffe/3.png",
    },
    {
      name: "Digital Cafe Menu",
      designation: "Next.js · QR Mobile Menu · Screen 4",
      src: "/caffe/4.png",
    },
    {
      name: "Digital Cafe Menu",
      designation: "Next.js · QR Mobile Menu · Screen 5",
      src: "/caffe/5.png",
    },
    {
      name: "Digital Cafe Menu",
      designation: "Next.js · QR Mobile Menu · Screen 6",
      src: "/caffe/6.png",
    },
    {
      name: "Digital Cafe Menu",
      designation: "Next.js · QR Mobile Menu · Screen 7",
      src: "/caffe/7.png",
    },
    {
      name: "Digital Cafe Menu",
      designation: "Next.js · QR Mobile Menu · Screen 8",
      src: "/caffe/8.png",
    },
  ],
  [
    "1.png",
    "Screenshot 2026-12-07 18522.png",
    "Screenshot 2026-12-07 185310.png",
    "Screenshot 2026-12-07 185336.png",
    "Screenshot 2026-12-07 185401.png",
    "Screenshot 2026-12-07 185435.png",
    "Screenshot 2026-12-07 185511.png",
    "Screenshot 2026-12-07 185531.png",
    "Screenshot 2026-12-07 185552.png",
    "Screenshot 2026-12-07 185628.png",
    "Screenshot 2026-12-07 185657.png",
  ].map((file, i) => ({
    name: "Glass Company Website",
    designation: `Next.js · Corporate Showcase · Screen ${i + 1}`,
    src: `/glass%20company/${encodeURIComponent(file)}`,
  })),
  [
    "Screenshot 2026-12-07 185925.png",
    "Screenshot 2026-12-07 190019.png",
    "Screenshot 2026-12-07 190045.png",
    "Screenshot 2026-12-07 190129.png",
    "Screenshot 2026-12-07 190155.png",
    "Screenshot 2026-12-07 190232.png",
    "Screenshot 2026-12-07 190352.png",
    "Screenshot 2026-12-07 190438.png",
  ].map((file, i) => ({
    name: "Malik Website",
    designation: `Next.js · Web Platform · Screen ${i + 1}`,
    src: `/malik/${encodeURIComponent(file)}`,
  })),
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
