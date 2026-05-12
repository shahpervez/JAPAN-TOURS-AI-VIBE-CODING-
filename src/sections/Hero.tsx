import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useScrollTo } from '@/hooks/useScrollTo';

const smoothEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const polaroids = [
  { src: '/videos/polaroid-1.mp4', img: '/images/about-kyoto-1.jpg', caption: '3 cities in Japan', isVideo: true },
  { src: '/videos/polaroid-2.mp4', img: '/images/about-osaka-1.jpg', caption: '10 days', isVideo: false },
  { src: '/videos/polaroid-3.mp4', img: '/images/about-kyoto-2.jpg', caption: 'gigabytes of photos', isVideo: false },
  { src: '/videos/polaroid-4.mp4', img: '/images/about-tokyo-2.jpg', caption: 'eat ramen', isVideo: true },
  { src: '/videos/polaroid-5.mp4', img: '/images/about-tokyo-1.jpg', caption: 'enjoy the vibe', isVideo: true },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTo = useScrollTo();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-linked parallax (Problem 2)
  // Uses target ref on hero section, maps scrollYProgress (0→1) to pixel translations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Parallax rates: mountains slowest (0.3x), text mid (0.5x), strip lateral (0.4x)
  // ~500px total travel at full scroll, so:
  // Mountains: 0→150px, Text: 0→250px, Strip: 0→-200px
  const bgY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 150]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 250]);
  const stripX = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -200]);

  // Show images as fallback where videos aren't available
  useEffect(() => {
    const checkVideos = async () => {
      for (let i = 0; i < polaroids.length; i++) {
        if (polaroids[i].isVideo) {
          try {
            const response = await fetch(polaroids[i].src, { method: 'HEAD' });
            if (!response.ok) {
              polaroids[i].isVideo = false;
            }
          } catch {
            polaroids[i].isVideo = false;
          }
        }
      }
    };
    checkVideos();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100vh' }}
    >
      {/* ═══════════════════════════════════════════════════════════
          LAYER 0 — Sky gradient (z-index: 1)
          Paints the background behind everything. Matches the warm
          dawn tones of the mountain photograph so the masked-out
          sky area of the image blends seamlessly.
       ═══════════════════════════════════════════════════════════ */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background:
            'linear-gradient(180deg, #e8dfd0 0%, #d4c9b4 25%, #c9bfa8 40%, #b8ad96 60%, #8a7e6a 100%)',
        }}
      />

      {/* ═══════════════════════════════════════════════════════════
          LAYER 1 — "JAPAN" display typography (z-index: 2)
          Sits BEHIND the mountain image. Only the upper ~40-50%
          of the letterforms should be visible above the peaks.
          Parallax: translateY at 0.5x scroll speed (mid-depth).
       ═══════════════════════════════════════════════════════════ */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center will-change-transform pointer-events-none"
        style={{ y: textY, zIndex: 2 }}
      >
        <h1
          className="font-display select-none whitespace-nowrap"
          style={{
            fontSize: 'clamp(140px, 22vw, 320px)',
            letterSpacing: '0.05em',
            lineHeight: 1,
            marginTop: '-12vh',
            WebkitTextStroke: '2.5px rgba(255, 255, 255, 0.75)',
            WebkitTextFillColor: 'rgba(255, 255, 255, 0.06)',
            color: 'rgba(255, 255, 255, 0.06)',
            textShadow: '0 2px 40px rgba(80, 60, 40, 0.3), 0 0 120px rgba(255, 255, 255, 0.08)',
            filter: 'drop-shadow(0 0 2px rgba(255,255,255,0.15))',
          }}
        >
          JAPAN
        </h1>
      </motion.div>

      {/* ═══════════════════════════════════════════════════════════
          LAYER 2 — Mountain landscape with mask (z-index: 3)
          The key to the layering illusion: a CSS mask-image makes
          the SKY portion of the photo transparent, so the JAPAN
          text from Layer 1 shows through. The mountain portion
          stays fully opaque, covering the bottom of the letters.
          Parallax: translateY at 0.3x scroll speed (slowest).
       ═══════════════════════════════════════════════════════════ */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{
          y: bgY,
          zIndex: 3,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            height: '120%',
            top: '-10%',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, transparent 28%, rgba(0,0,0,0.3) 33%, rgba(0,0,0,0.7) 38%, black 44%, black 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, transparent 28%, rgba(0,0,0,0.3) 33%, rgba(0,0,0,0.7) 38%, black 44%, black 100%)',
          }}
        >
          <img
            src="/images/hero-mountains.jpg"
            alt="Misty Japanese mountains at dawn"
            className="w-full h-full object-cover"
            loading="eager"
          />
          {/* Subtle warm overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(245,232,211,0.08) 0%, transparent 30%, rgba(10,10,10,0.4) 100%)',
            }}
          />
        </div>
      </motion.div>

      {/* ═══════════════════════════════════════════════════════════
          LAYER 3 — Foreground elements (z-index: 10)
          Kimono figure stays FIXED (no parallax transform) —
          acts as the visual anchor point for the composition.
          Cherry branch + Book button also at this level.
       ═══════════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
        {/* Kimono Figure — no parallax, anchored */}
        <div
          className="absolute bottom-0 right-[8%] md:right-[12%] pointer-events-auto"
          style={{ height: '75vh' }}
        >
          <img
            src="/images/hero-kimono.png"
            alt="Woman in floral kimono gazing at the valley"
            className="h-full w-auto object-contain"
            loading="eager"
          />
        </div>

        {/* Cherry Blossom Branch */}
        <div className="absolute top-0 right-0 w-[35%] max-w-[400px] pointer-events-none">
          <img
            src="/images/hero-cherry-branch.png"
            alt="Cherry blossom branch"
            className="w-full h-auto object-contain"
            loading="eager"
          />
        </div>

        {/* Book Button - floating near kimono */}
        <button
          onClick={() => scrollTo('contact')}
          data-cursor="pointer"
          className="absolute bottom-[18%] right-[6%] md:right-[8%] pointer-events-auto bg-cream/90 backdrop-blur-md text-mist tracked-out text-xs px-10 py-4 rounded-full hover:bg-gradient-to-t hover:from-[#E8A87C] hover:to-[#F5E8D3] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
        >
          Book
        </button>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          LAYER 4 — Polaroid card strip (z-index: 11)
          Parallax: translateX leftward at 0.4x scroll speed.
          Hover: lift + scale + sakura pink glow (Problem 4C).
       ═══════════════════════════════════════════════════════════ */}
      <motion.div
        className="absolute bottom-[8%] left-[5%] md:left-[8%] flex gap-4 will-change-transform pointer-events-auto"
        style={{ x: stripX, zIndex: 11 }}
      >
        {polaroids.map((card, i) => {
          const rotation = [-2, 1, -1, 2, -3][i];
          const isHovered = hoveredCard === i;

          return (
            <motion.div
              key={i}
              className="relative flex-shrink-0"
              data-cursor="pointer"
              style={{
                width: 'clamp(100px, 12vw, 140px)',
                transform: `rotate(${rotation}deg)`,
              }}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.4, ease: smoothEase }}
            >
              <div
                className="bg-white p-[6px] rounded-sm transition-shadow duration-400"
                style={{
                  boxShadow: isHovered
                    ? '0 20px 40px rgba(255, 184, 197, 0.2)'
                    : '0 8px 32px rgba(0, 0, 0, 0.3)',
                }}
              >
                <div
                  className="relative overflow-hidden bg-mist"
                  style={{ aspectRatio: '3/4' }}
                >
                  {card.isVideo ? (
                    <video
                      src={card.src}
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="w-full h-full object-cover"
                      aria-hidden="true"
                    />
                  ) : (
                    <img
                      src={card.img}
                      alt={card.caption}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  )}
                  {/* Warm sakura glow on hover */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: 'rgba(255, 184, 197, 0.1)' }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="text-[9px] text-mousetype font-body mt-1 px-1 pb-1">
                  {card.caption}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
