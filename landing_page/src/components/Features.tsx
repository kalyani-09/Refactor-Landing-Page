import { useState, useEffect, useRef, useCallback } from 'react';
import image from "../assets/screenshot-feature.png";
import Card from './Card';

const featureData = [
  {
    image: image,
    title: "Architecture Intelligence",
    description: "Understands and improves your entire project structure, not just isolated code snippets.",
  },
  {
    image: image,
    title: "Style-Preserving Refactoring",
    description: "Improves your code effortlessly without destroying the developer's unique style and conventions.",
  },
  {
    image: image,
    title: "Production Readiness Scoring",
    description: "Gives you a clear, measurable improvement path to ensure your code is ready to ship.",
  },
  {
    image: image,
    title: "Root-Cause Debugging",
    description: "Finds out exactly why errors happen across multiple files, not just where they crashed.",
  },
  {
    image: image,
    title: "Safe Refactor Preview",
    description: "Lets you clearly see proposed changes, fully understand them, and confidently approve them.",
  }
];

const Features = () => {
  const [activeIndex, setActiveIndex] = useState(0);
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

    // Use IntersectionObserver to replay animations when features re-enters viewport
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

    // Also listen for clicks on the Features nav link
    const handleNavClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href') === '#features') {
        setTimeout(() => replayAnimations(), 100);
      }
    };
    document.addEventListener('click', handleNavClick);

    return () => {
      observer.disconnect();
      document.removeEventListener('click', handleNavClick);
    };
  }, [replayAnimations]);

  const handleCardClick = (index: number) => {
    setActiveIndex(index);
  };

  const totalCards = featureData.length;
  const rotateAngle = -(activeIndex * (360 / totalCards));

  return (
    <section className="section-features text-center" id="features" ref={sectionRef}>
      <div className="container flex-col items-center">
        <span className="badge badge-green mb-4 animate-fade-up delay-100">Why Refaktr.ai</span>
        <h2 className="animate-fade-up delay-200">Best-in-class features</h2>
        <p className="subtitle-large text-muted mb-8 text-center animate-fade-up delay-300" style={{ margin: '0 auto', maxWidth: '600px' }}>
          Discover the strongest points that make Refaktr the ultimate AI coding companion.
        </p>
      </div>

      <div className="features-carousel-container mt-12 animate-fade-up delay-400">
        <div
          className="carousel-3d"
          style={{ transform: `translateZ(-400px) rotateY(${rotateAngle}deg)` }}
        >
          {featureData.map((feature, idx) => {
            const angle = idx * (360 / totalCards);
            return (
              <Card
                key={idx}
                image={feature.image}
                title={feature.title}
                description={feature.description}
                index={idx + 1}
                isActive={idx === activeIndex}
                onClick={() => handleCardClick(idx)}
                style={{
                  '--card-transform': `rotateY(${angle}deg) translateZ(400px)`,
                } as React.CSSProperties}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
