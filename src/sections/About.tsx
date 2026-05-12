import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const smoothEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const cities = [
  {
    days: 'Days 1-3',
    name: 'Osaka',
    photos: ['/images/about-osaka-1.jpg', '/images/about-osaka-2.jpg'],
  },
  {
    days: 'Days 4-6',
    name: 'Kyoto',
    photos: ['/images/about-kyoto-1.jpg', '/images/about-kyoto-2.jpg'],
  },
  {
    days: 'Days 7-10',
    name: 'Tokyo',
    photos: ['/images/about-tokyo-1.jpg', '/images/about-tokyo-2.jpg'],
  },
];

function PhotoCluster({ photos, index }: { photos: string[]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const rotations = [
    [-3, 2],
    [2, -3],
    [-2, 3],
  ];

  return (
    <div
      className="relative flex items-start gap-2"
      style={{ minHeight: '140px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {photos.map((photo, pi) => {
        const baseRotation = rotations[index][pi];
        const hoverRotation = isHovered
          ? pi === 0
            ? baseRotation - 4
            : baseRotation + 4
          : baseRotation;

        return (
          <motion.img
            key={pi}
            src={photo}
            alt=""
            className="w-[140px] md:w-[160px] h-auto object-cover rounded-sm border-4 border-white shadow-lg cursor-pointer"
            loading="lazy"
            animate={{
              rotate: hoverRotation,
              x: isHovered ? (pi === 0 ? -8 : 8) : 0,
            }}
            transition={{ duration: 0.4, ease: smoothEase }}
            style={{
              transformOrigin: 'center center',
            }}
          />
        );
      })}
    </div>
  );
}

/**
 * Individual city cluster with its own viewport-triggered reveal.
 * Each city has its own useInView so they animate independently
 * as the user scrolls through the timeline — like turning pages
 * in a travel journal.
 */
function CityCluster({
  city,
  index,
}: {
  city: (typeof cities)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className="relative"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
      animate={
        isInView
          ? { opacity: 1, y: 0 }
          : prefersReducedMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 40 }
      }
      transition={{
        duration: 0.8,
        delay: index * 0.2,
        ease: smoothEase,
      }}
    >
      {/* Node dot */}
      <div
        className="absolute -left-[calc(0.5rem+1px)] top-1 w-2.5 h-2.5 rounded-full border-2 border-white/60 bg-transparent"
        style={{ transform: 'translateX(-50%)' }}
      />

      <div className="space-y-3">
        <p className="tracked-out" style={{ color: '#888888', fontSize: '10px' }}>{city.days}</p>
        <p className="font-body text-xl font-semibold text-white">
          {city.name}
        </p>
        <PhotoCluster photos={city.photos} index={index} />
      </div>
    </motion.div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: smoothEase },
    },
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#0A0A0A] py-[120px] md:py-[140px]"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Heading with hairline rules */}
        <motion.div
          className="flex items-center gap-6 mb-20"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="flex-1 hairline"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, ease: smoothEase }}
            style={{ transformOrigin: 'right' }}
          />
          <h2
            className="font-display text-white text-center whitespace-nowrap"
            style={{ fontSize: 'clamp(40px, 7vw, 88px)', lineHeight: 1, fontWeight: 900 }}
          >
            ABOUT THE TOUR
          </h2>
          <motion.div
            className="flex-1 hairline"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, ease: smoothEase }}
            style={{ transformOrigin: 'left' }}
          />
        </motion.div>

        {/* Two-column content */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Left column - text */}
          <div className="space-y-10">
            <motion.p
              variants={itemVariants}
              className="font-body text-sm leading-relaxed text-white/70"
            >
              We've planned a simple and convenient 10-day itinerary for your trip
              to Japan. You'll visit three cities:{" "}
              <motion.span
                className="text-lime font-medium"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                Osaka, Kyoto, and Tokyo.
              </motion.span>
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="font-body text-sm leading-relaxed text-white/70"
            >
              No need to worry about routes, schedules, or finding places —
              everything is already organized. We'll show you where to go, what to
              see, and where to eat, so you can simply{" "}
              <motion.span
                className="text-lime font-medium"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                enjoy the journey.
              </motion.span>
            </motion.p>
          </div>

          {/* Right column - timeline with per-city viewport reveals */}
          <div className="relative pl-8 lg:pl-12">
            {/* Vertical hairline */}
            <div className="absolute left-0 top-0 bottom-0 hairline-vertical" />

            <div className="space-y-16">
              {cities.map((city, i) => (
                <CityCluster key={city.name} city={city} index={i} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
