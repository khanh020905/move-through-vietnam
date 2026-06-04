import { motion } from 'motion/react';

export function PassportSection() {
  const stamps = [
    { name: "HANOI", image: "https://images.unsplash.com/photo-1555921015-5532091f6026?q=80&w=800&auto=format&fit=crop" },
    { name: "SAPA", image: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800&auto=format&fit=crop" },
    { name: "HOIAN", image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=800&auto=format&fit=crop" },
    { name: "PHUQUOC", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <section className="min-h-[120vh] px-10 py-24 lg:p-[120px_80px] bg-[#050806] text-white overflow-hidden">
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        className="text-emerald-500 font-semibold uppercase tracking-[0.5em] text-xs"
      >
        Passport Collection
      </motion.p>

      <motion.h2
        initial={{ y: 120, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-6xl md:text-8xl lg:text-9xl font-black leading-[0.85] tracking-tighter mt-6"
      >
        Collect<br />Vietnam<br />Moments
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-20" style={{ perspective: 1000 }}>
        {stamps.map((stamp, i) => {
          const rotation = -4 + (i % 2 === 0 ? i * 2 : -i * 2);
          return (
            <motion.div
              key={stamp.name}
              initial={{ y: 150, rotateX: 20, rotateZ: rotation + 10, opacity: 0, scale: 0.8 }}
              whileInView={{ y: 0, rotateX: 0, rotateZ: rotation, opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05, rotateZ: 0, y: -10, zIndex: 20 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{
                duration: 1.2,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="group relative h-[320px] lg:h-[380px] border border-white/10 rounded-[40px] overflow-hidden flex items-center justify-center cursor-pointer shadow-[0_20px_40px_rgba(0,0,0,0.5)] bg-[#0a0f0d]"
            >
              {/* Grayscale base image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-110 opacity-30"
                style={{ backgroundImage: `url(${stamp.image})`, filter: 'grayscale(100%)' }}
              />
              {/* Color image revealed on hover */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-[1.5s] ease-out group-hover:scale-110 opacity-0 group-hover:opacity-70"
                style={{ backgroundImage: `url(${stamp.image})` }} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent group-hover:opacity-60 transition-opacity duration-700" />
              
              <span className="relative z-10 text-3xl lg:text-[42px] font-black tracking-widest text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] transition-all duration-500 group-hover:scale-110">
                {stamp.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
