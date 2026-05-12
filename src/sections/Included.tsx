import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Plane, Bus, Building2 } from 'lucide-react';

const smoothEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const cards = [
  {
    icon: Users,
    title: 'Guides',
    description: '2 awesome guides who know everything about Japan!',
  },
  {
    icon: Plane,
    title: 'Flights',
    description: 'Routes: Moscow \u2014 Osaka, Tokyo \u2014 Moscow',
  },
  {
    icon: Bus,
    title: 'Transfers',
    description: 'From the airport to the hotels',
  },
  {
    icon: Building2,
    title: 'Hotels',
    description: 'Comfortable accommodation, 2 people per room (breakfasts included)',
  },
];

function GlassCard({
  card,
  index,
}: {
  card: (typeof cards)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = card.icon;

  return (
    <motion.div
      custom={index}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            delay: i * 0.15,
            ease: smoothEase,
          },
        }),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative glass-panel p-8 cursor-pointer transition-all duration-300"
      style={{
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        borderColor: isHovered
          ? 'rgba(212, 248, 122, 0.5)'
          : 'rgba(255, 255, 255, 0.12)',
        boxShadow: isHovered
          ? '0 0 40px rgba(212, 248, 122, 0.08), 0 8px 32px rgba(0, 0, 0, 0.4)'
          : '0 2px 12px rgba(0,0,0,0.3)',
        background: 'rgba(255,255,255,0.04)',
      }}
    >
      <motion.div
        animate={{ scale: isHovered ? 1.1 : 1 }}
        transition={{ duration: 0.3, ease: smoothEase }}
      >
        <Icon className="w-5 h-5 text-lime" strokeWidth={1.5} />
      </motion.div>
      <p className="tracked-out text-white/90 mt-4" style={{ fontSize: '11px' }}>{card.title}</p>
      <p className="font-body text-sm text-white/50 mt-3 leading-relaxed">
        {card.description}
      </p>
    </motion.div>
  );
}

export function Included() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="included"
      ref={sectionRef}
      className="relative bg-[#111111] py-[120px] md:py-[140px]"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Heading with hairline rule */}
        <motion.div
          className="flex items-center gap-6 mb-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="font-display text-white whitespace-nowrap"
            style={{ fontSize: 'clamp(40px, 7vw, 88px)', lineHeight: 1, fontWeight: 900 }}
          >
            WHAT'S INCLUDED
          </h2>
          <motion.div
            className="flex-1 hairline"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, ease: smoothEase }}
            style={{ transformOrigin: 'left' }}
          />
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {cards.map((card, i) => (
            <GlassCard key={card.title} card={card} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
