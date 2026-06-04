import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function CinemaSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const wordScale = useTransform(scrollYProgress, [0, 1], [1, 1.8]);
  const wordOpacity = useTransform(scrollYProgress, [0, 1], [0.1, 0.3]);

  // Image 1
  const img1Scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.5]);
  const img1X = useTransform(scrollYProgress, [0, 0.5], ["0%", "-80%"]);
  const img1R = useTransform(scrollYProgress, [0, 0.5], [0, -15]);
  const img1O = useTransform(scrollYProgress, [0, 0.5, 0.6], [1, 0.2, 0]); // fade out completely

  // Image 2
  const img2Scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 1.6]);
  const img2O = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0.2]);
  const img2R = useTransform(scrollYProgress, [0, 0.5, 1], [20, 0, 12]);
  const img2Y = useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "0%", "-80%"]);

  // Image 3
  const img3Scale = useTransform(scrollYProgress, [0.5, 1], [0.5, 1]);
  const img3O = useTransform(scrollYProgress, [0.5, 1], [0, 1]);
  const img3R = useTransform(scrollYProgress, [0.5, 1], [20, 0]);

  return (
    <section ref={containerRef} className="h-[300vh] bg-[#050806] relative">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        <motion.h2
          style={{ scale: wordScale, opacity: wordOpacity }}
          className="absolute text-[13vw] font-black text-white"
        >
          EXPLORE
        </motion.h2>

        <motion.div
          className="absolute w-[80vw] sm:w-[50vw] lg:w-[35vw] h-[55vh] rounded-[40px] bg-cover bg-center shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1570366583862-f91883984fde?q=80&w=1600&auto=format&fit=crop")', scale: img1Scale, x: img1X, rotate: img1R, opacity: img1O }}
        />

        <motion.div
          className="absolute w-[80vw] sm:w-[50vw] lg:w-[35vw] h-[55vh] rounded-[40px] bg-cover bg-center shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop")', scale: img2Scale, y: img2Y, rotate: img2R, opacity: img2O }}
        />

        <motion.div
          className="absolute w-[80vw] sm:w-[50vw] lg:w-[35vw] h-[55vh] rounded-[40px] bg-cover bg-center shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop")', scale: img3Scale, rotate: img3R, opacity: img3O }}
        />
      </div>
    </section>
  );
}
