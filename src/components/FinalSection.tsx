import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function FinalSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "start 30%"] // Triggers opacity when top of element hits 70% of viewport, until 30%
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [140, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="min-h-screen flex items-center justify-center text-center bg-[#07100b] p-10 lg:p-20 relative z-10">
      <div ref={ref}>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-emerald-500 font-semibold tracking-[0.5em] uppercase mb-6 text-xs"
        >
          Ready?
        </motion.p>
        
        <motion.h2
          style={{ y: titleY, opacity: titleOpacity }}
          className="text-6xl md:text-7xl lg:text-9xl font-black leading-[0.85] tracking-tighter"
        >
          Start Your<br />Vietnam Story
        </motion.h2>
        
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ delay: 0.3 }}
          className="mt-12 px-10 py-5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-black text-lg transition-colors shadow-[0_40px_100px_rgba(0,0,0,0.6)] cursor-pointer tracking-widest"
        >
          Plan The Trip
        </motion.button>
      </div>
    </section>
  );
}
