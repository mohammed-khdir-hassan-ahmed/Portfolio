"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { motion, AnimatePresence } from "motion/react";

import { useEffect, useState } from "react";

export type Testimonial = {
  quote?: string;
  name: string;
  designation: string;
  src: string;
};

const rotateAngles = [-8, 6, -5, 9, -7];

export const AnimatedTestimonials = ({
  testimonials,
  autoplay = false,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
}) => {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const isActive = (index: number) => {
    return index === active;
  };

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(handleNext, 5000);
      return () => clearInterval(interval);
    }
  }, [autoplay]);

  const randomRotateY = (index: number) => {
    return rotateAngles[index % rotateAngles.length];
  };

  return (
    <div className="w-full rounded-3xl border border-border/70 bg-card/60 p-5 font-sans antialiased shadow-xs backdrop-blur-xl sm:p-7">
      <div className="relative flex flex-col gap-6">
        {/* Stacked Rotating Project Images */}
        <div className="relative h-64 w-full sm:h-72">
          <AnimatePresence>
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={`${testimonial.src}-${index}`}
                initial={{
                  opacity: 0,
                  scale: 0.9,
                  z: -100,
                  rotate: randomRotateY(index),
                }}
                animate={{
                  opacity: isActive(index) ? 1 : 0.7,
                  scale: isActive(index) ? 1 : 0.95,
                  z: isActive(index) ? 0 : -100,
                  rotate: isActive(index) ? 0 : randomRotateY(index),
                  zIndex: isActive(index)
                    ? 40
                    : testimonials.length + 2 - index,
                  y: isActive(index) ? [0, -50, 0] : 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9,
                  z: 100,
                  rotate: randomRotateY(index),
                }}
                transition={{
                  duration: 0.4,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 origin-bottom"
              >
                <img
                  src={testimonial.src}
                  alt={testimonial.name}
                  width={500}
                  height={500}
                  draggable={false}
                  className="h-full w-full rounded-2xl object-cover object-center shadow-md"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Project Name + Prev/Next Arrows (No Description) */}
        <div className="flex items-center justify-between gap-4 pt-1">
          <motion.div
            key={active}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="min-w-0"
          >
            <h3 className="truncate text-lg font-bold text-foreground sm:text-xl">
              {testimonials[active].name}
            </h3>
            <p className="truncate font-mono text-xs text-muted-foreground">
              {testimonials[active].designation}
            </p>
          </motion.div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="group/button flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-background/90 shadow-sm transition-all hover:bg-accent active:scale-95 cursor-pointer"
            >
              <IconArrowLeft className="h-5 w-5 text-foreground transition-transform duration-300 group-hover/button:-translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="group/button flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-background/90 shadow-sm transition-all hover:bg-accent active:scale-95 cursor-pointer"
            >
              <IconArrowRight className="h-5 w-5 text-foreground transition-transform duration-300 group-hover/button:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
