import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const photo1Y = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const photo1R = useTransform(scrollYProgress, [0, 1], [0, -8]);

  const photo2Y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const photo2R = useTransform(scrollYProgress, [0, 1], [0, 10]);

  const photo3Y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const photo3X = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const photo3R = useTransform(scrollYProgress, [0, 1], [0, 14]);

  return (
    <section ref={containerRef} className="min-h-screen grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] items-center p-10 lg:p-[80px] gap-10 lg:gap-[60px]">
      <div className="z-20 relative">
        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-emerald-500 font-semibold tracking-[0.5em] uppercase mb-6 text-xs"
        >
          Vietnam Travel
        </motion.p>

        <motion.h1
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-[clamp(4rem,11vw,13rem)] leading-[0.85] font-black tracking-tighter"
        >
          Move<br />
          Through<br />
          Vietnam
        </motion.h1>

        <motion.p
          initial={{ y: 70, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-white/40 text-lg max-w-sm mt-8 leading-relaxed"
        >
          A scroll-driven cinematic journey from misty mountains to lantern
          towns, beaches, islands and modern cities.
        </motion.p>
      </div>

      <div className="relative h-[500px] lg:h-[620px] w-full">
        <motion.div style={{ y: photo1Y, rotate: photo1R }} className="absolute right-0 lg:right-[180px] top-0 lg:top-[20px] z-10">
          <motion.div
            initial={{ y: 160, rotate: 20, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0 }}
            className="w-[280px] lg:w-[420px] h-[380px] lg:h-[560px] rounded-[40px] bg-cover bg-center border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop")' }}
          />
        </motion.div>

        <motion.div style={{ y: photo2Y, rotate: photo2R }} className="absolute right-[40px] lg:right-[40px] top-[90px] z-20">
          <motion.div
            initial={{ y: 160, rotate: 20, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0.18 }}
            className="w-[280px] lg:w-[420px] h-[380px] lg:h-[560px] rounded-[40px] bg-cover bg-center border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=1200&auto=format&fit=crop")' }}
          />
        </motion.div>

        <motion.div style={{ y: photo3Y, x: photo3X, rotate: photo3R }} className="absolute left-[20px] lg:right-[310px] lg:left-auto top-[140px] lg:top-[180px] z-0">
          <motion.div
            initial={{ y: 160, rotate: 20, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0.36 }}
            className="w-[280px] lg:w-[420px] h-[380px] lg:h-[560px] rounded-[40px] bg-cover bg-center border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=1200&auto=format&fit=crop")' }}
          />
        </motion.div>

        <motion.div
          initial={{ scale: 0.6, rotate: -20, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.7, type: "spring", bounce: 0.4 }}
          className="absolute left-0 lg:left-10 bottom-[-20px] lg:bottom-10 p-6 w-72 bg-white/5 border border-white/10 backdrop-blur-[20px] rounded-[20px] z-30"
        >
          <p className="text-[10px] uppercase text-white/40 mb-1">Boarding Pass</p>
          <h3 className="text-3xl font-black">HAN → DAD</h3>
          <p className="border-t border-white/10 pt-4 mt-4 text-emerald-400 font-bold text-sm uppercase">Scroll to start</p>
        </motion.div>

      </div>
    </section>
  );
}
