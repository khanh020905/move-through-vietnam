import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function MapSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const linePathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  const dot1Scale = useTransform(scrollYProgress, [0.05, 0.15], [0, 1]);
  const dot1Opacity = useTransform(scrollYProgress, [0.05, 0.15], [0, 1]);

  const dot2Scale = useTransform(scrollYProgress, [0.3, 0.4], [0, 1]);
  const dot2Opacity = useTransform(scrollYProgress, [0.3, 0.4], [0, 1]);

  const dot3Scale = useTransform(scrollYProgress, [0.55, 0.65], [0, 1]);
  const dot3Opacity = useTransform(scrollYProgress, [0.55, 0.65], [0, 1]);

  const dot4Scale = useTransform(scrollYProgress, [0.75, 0.85], [0, 1]);
  const dot4Opacity = useTransform(scrollYProgress, [0.75, 0.85], [0, 1]);

  // Panel 1 (Sapa)
  const p1X = useTransform(scrollYProgress, [0, 0.15], ["80%", "0%"]);
  const p1R = useTransform(scrollYProgress, [0, 0.15], [8, 0]);
  const p1O = useTransform(scrollYProgress, [0, 0.15, 0.35, 0.45], [0, 1, 1, 0]);
  const p1Y = useTransform(scrollYProgress, [0.35, 0.45], ["0%", "-120%"]);
  const p1S = useTransform(scrollYProgress, [0.35, 0.45], [1, 0.85]);

  // Panel 2 (Hoi An)
  const p2Y = useTransform(scrollYProgress, [0.35, 0.45, 0.65, 0.75], ["110%", "0%", "0%", "-120%"]);
  const p2S = useTransform(scrollYProgress, [0.35, 0.45, 0.65, 0.75], [0.85, 1, 1, 0.85]);
  const p2O = useTransform(scrollYProgress, [0.35, 0.45, 0.65, 0.75], [0, 1, 1, 0]);

  // Panel 3 (Da Nang)
  const p3Y = useTransform(scrollYProgress, [0.65, 0.75], ["110%", "0%"]);
  const p3S = useTransform(scrollYProgress, [0.65, 0.75], [0.85, 1]);
  const p3O = useTransform(scrollYProgress, [0.65, 0.75], [0, 1]);

  return (
    <section ref={containerRef} className="h-[250vh] lg:h-[300vh] relative bg-[#09120d]">
      <div className="sticky top-0 h-screen grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] items-center p-10 lg:p-[80px] overflow-hidden">
        
        <div className="flex flex-col justify-center relative lg:h-full z-10 mt-20 lg:mt-0">
          <h2 className="text-5xl lg:text-7xl font-black leading-[0.85] tracking-tighter">
            Follow<br />the route
          </h2>
          <p className="text-white/40 text-lg lg:text-xl mt-6 max-w-sm leading-relaxed">
            The line draws while destinations reveal like a real travel map.
          </p>

          <svg className="w-full h-[40vh] lg:h-[80vh] mt-4 lg:mt-0 lg:absolute lg:top-1/2 lg:-translate-y-1/2 z-[-1]" viewBox="0 0 700 900" preserveAspectRatio="xMidYMid meet">
            <motion.path
              style={{ pathLength: linePathLength }}
              d="M110 100 C500 130, 220 280, 430 350 C660 430, 160 560, 330 690 C430 780, 520 770, 590 840"
              fill="none"
              stroke="#10b981"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <motion.circle style={{ scale: dot1Scale, opacity: dot1Opacity, transformOrigin: '110px 100px' }} cx="110" cy="100" r="16" fill="#10b981" />
            <motion.circle style={{ scale: dot2Scale, opacity: dot2Opacity, transformOrigin: '430px 350px' }} cx="430" cy="350" r="16" fill="#10b981" />
            <motion.circle style={{ scale: dot3Scale, opacity: dot3Opacity, transformOrigin: '330px 690px' }} cx="330" cy="690" r="16" fill="#10b981" />
            <motion.circle style={{ scale: dot4Scale, opacity: dot4Opacity, transformOrigin: '590px 840px' }} cx="590" cy="840" r="16" fill="#10b981" />
          </svg>
        </div>

        <div className="relative w-full h-[50vh] lg:h-[70vh] flex items-center justify-center lg:block lg:absolute lg:right-[80px]">
          
          <motion.div
            className="absolute lg:right-0 inset-0 lg:inset-auto lg:top-0 lg:w-[46vw] lg:h-full rounded-[40px] lg:rounded-[48px] bg-cover bg-center overflow-hidden shadow-[0_50px_120px_rgba(0,0,0,0.6)]"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1600&auto=format&fit=crop")', x: p1X, y: p1Y, rotate: p1R, scale: p1S, opacity: p1O }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent flex items-end p-8 lg:p-12">
              <div>
                <p className="text-emerald-500 font-semibold text-xs tracking-[0.5em] uppercase mb-2">Stop 01</p>
                <h3 className="text-5xl lg:text-6xl font-black">Sapa</h3>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="absolute lg:right-0 inset-0 lg:inset-auto lg:top-0 lg:w-[46vw] lg:h-full rounded-[40px] lg:rounded-[48px] bg-cover bg-center overflow-hidden shadow-[0_50px_120px_rgba(0,0,0,0.6)]"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=1600&auto=format&fit=crop")', y: p2Y, scale: p2S, opacity: p2O }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent flex items-end p-8 lg:p-12">
              <div>
                <p className="text-emerald-500 font-semibold text-xs tracking-[0.5em] uppercase mb-2">Stop 02</p>
                <h3 className="text-5xl lg:text-6xl font-black">Hoi An</h3>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="absolute lg:right-0 inset-0 lg:inset-auto lg:top-0 lg:w-[46vw] lg:h-full rounded-[40px] lg:rounded-[48px] bg-cover bg-center overflow-hidden shadow-[0_50px_120px_rgba(0,0,0,0.6)]"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=1600&auto=format&fit=crop")', y: p3Y, scale: p3S, opacity: p3O }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent flex items-end p-8 lg:p-12">
              <div>
                <p className="text-emerald-500 font-semibold text-xs tracking-[0.5em] uppercase mb-2">Stop 03</p>
                <h3 className="text-5xl lg:text-6xl font-black">Da Nang</h3>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
