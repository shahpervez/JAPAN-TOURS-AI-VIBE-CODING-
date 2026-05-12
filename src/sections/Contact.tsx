import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const smoothEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden"
    >
      {/* Background Image with parallax zoom */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ scale: bgScale }}
      >
        <img
          src="/images/contact-background.jpg"
          alt="Cherry blossoms framing Mount Fuji and a red pagoda"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Subtle dark overlay for form readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,10,10,0.1) 0%, rgba(10,10,10,0.3) 100%)',
          }}
        />
      </motion.div>

      {/* Form Panel */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 w-full py-20">
          <motion.div
            className="glass-form max-w-[480px] p-10 md:p-16"
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: smoothEase }}
          >
            <h3 className="font-serif text-kimono text-2xl md:text-3xl font-light leading-snug">
              Want to join us, but still have questions?
            </h3>
            <p className="tracked-out text-mousetype mt-6">Leave a request</p>

            <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  type="text"
                  placeholder="Your name"
                  className="input-hairline w-full py-3 font-body text-sm text-kimono placeholder:text-kimono/40"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="input-hairline w-full py-3 font-body text-sm text-kimono placeholder:text-kimono/40"
                />
              </div>
              <div>
                <textarea
                  placeholder="Comment"
                  rows={3}
                  className="input-hairline w-full py-3 font-body text-sm text-kimono placeholder:text-kimono/40 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full py-4 rounded-full font-body text-sm font-medium transition-colors duration-300"
                style={{
                  background: isHovered ? '#D4F87A' : '#F5E8D3',
                  color: '#0A0A0A',
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <span className="tracked-out" style={{ fontSize: '12px' }}>
                  Send
                </span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
