import { useEffect, useRef, useCallback } from 'react';
import { CheckCircle2 } from 'lucide-react';

const BottomCTA = () => {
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

    // Use IntersectionObserver to replay animations when CTA re-enters viewport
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

    return () => {
      observer.disconnect();
    };
  }, [replayAnimations]);

  return (
    <section className="section-cta text-center" ref={sectionRef}>
      <div className="container flex-col items-center cta-content-wrapper">
        <h1 className="animate-fade-up delay-100">Ready to ship cleaner code?</h1>
        <p className="subtitle-large text-muted mb-8 animate-fade-up delay-200">
          Join thousands of developers cleaning up their AI-generated codebases.
        </p>

        <div className="cta-form mb-6 justify-center animate-fade-up delay-300" style={{ display: 'flex' }}>
          <input type="email" placeholder="your@email.com" className="input-field" />
          <button className="btn btn-primary flex items-center gap-2">
            Join Waitlist <span style={{ fontSize: '1.2rem' }}>→</span>
          </button>
        </div>

        <div className="hero-perks flex items-center justify-center gap-6 animate-fade-up delay-400">
          <div className="flex items-center gap-2 perk">
            <CheckCircle2 size={16} className="text-accent" />
            <span>Free during beta</span>
          </div>
          <div className="flex items-center gap-2 perk">
            <CheckCircle2 size={16} className="text-accent" />
            <span>No credit card</span>
          </div>
          <div className="flex items-center gap-2 perk">
            <CheckCircle2 size={16} className="text-accent" />
            <span>Launch Q1 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BottomCTA;
