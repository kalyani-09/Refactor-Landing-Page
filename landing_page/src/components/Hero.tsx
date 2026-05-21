import { useEffect, useRef, useCallback } from 'react';
import HeroImage from './HeroImage';

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const replayAnimations = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const animatedEls = section.querySelectorAll('.animate-fade-up');
    // Remove animation classes to reset
    animatedEls.forEach((el) => {
      el.classList.remove('animate-fade-up');
    });

    // Force reflow so the browser registers the removal
    void section.offsetWidth;

    // Re-add animation classes after a micro-delay
    requestAnimationFrame(() => {
      animatedEls.forEach((el) => {
        el.classList.add('animate-fade-up');
      });
    });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Use IntersectionObserver to replay animations when hero re-enters viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            replayAnimations();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    // Also listen for clicks on the Home nav link
    const handleNavClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href') === '#hero') {
        // Small delay so scroll completes before animation replays
        setTimeout(() => replayAnimations(), 100);
      }
    };
    document.addEventListener('click', handleNavClick);

    return () => {
      observer.disconnect();
      document.removeEventListener('click', handleNavClick);
    };
  }, [replayAnimations]);

  return (
    <section id="hero" className="hero" ref={sectionRef}>
      <div className="container flex-col items-center">
        <div className="hero-main-content">
          <div className="hero-text-content">
            <h1 className="hero-title animate-fade-up delay-100">
              Vibe code freely.<br />
              <span className="text-accent">Refaktr keeps it clean.</span>
            </h1>
            <p className="hero-subtitle animate-fade-up delay-200">
              Turn chaotic AI code into production-ready brilliance—while keeping your style intact.
            </p>

            <div className="cta-form animate-fade-up delay-300">
              <input type="email" placeholder="your@email.com" className="input-field" />
              <button className="btn btn-primary flex items-center gap-2">
                Join Waitlist <span style={{ fontSize: '1.2rem' }}>→</span>
              </button>
            </div>
          </div>

          <div className="animate-fade-up delay-400">
            <HeroImage />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
