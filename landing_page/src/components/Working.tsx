import { useRef, useEffect, useCallback } from 'react';
import { ChevronRight, TerminalSquare, BarChart2, ScanEye, CheckCircle2 } from 'lucide-react';

const Working = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const replayAnimations = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const animatedEls = section.querySelectorAll('.animate-fade-up');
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

    // Also listen for clicks on the How It Works nav link
    const handleNavClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href') === '#how-it-works') {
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
    <section className="section-steps text-center" id="how-it-works" ref={sectionRef}>
      <div className="container flex-col items-center">
        <span className="badge badge-green mb-4 animate-fade-up delay-100">How It Works</span>
        <h2 className="animate-fade-up delay-200">Four steps to production-ready code</h2>
        <p className="subtitle-large text-muted mb-8 text-center animate-fade-up delay-300" style={{ margin: '0 auto', maxWidth: '600px' }}>
          A seamless journey from messy to maintainable
        </p>

        <div className="steps-container mt-12 w-full animate-fade-up delay-400">
          <div className="steps-grid-modern">
            <div className="step-card-modern" style={{ "--theme-rgb": "0, 229, 153" } as React.CSSProperties}>
              <div className="step-connector-line"></div>
              <ChevronRight className="step-arrow" size={16} strokeWidth={3} />
              <div className="step-glow"></div>
              <div className="step-card-top">
                <div className="step-icon-box"><TerminalSquare size={20} /></div>
                <div className="step-number-badge">1</div>
              </div>
              <div className="step-card-content">
                <h4>Install Extension</h4>
                <p>Add Refaktr.ai to VS Code in one click</p>
              </div>
            </div>

            <div className="step-card-modern" style={{ "--theme-rgb": "59, 130, 246" } as React.CSSProperties}>
              <div className="step-connector-line"></div>
              <ChevronRight className="step-arrow" size={16} strokeWidth={3} />
              <div className="step-glow"></div>
              <div className="step-card-top">
                <div className="step-icon-box"><BarChart2 size={20} /></div>
                <div className="step-number-badge">2</div>
              </div>
              <div className="step-card-content">
                <h4>Scan Project</h4>
                <p>Refaktr analyzes your entire codebase structure</p>
              </div>
            </div>

            <div className="step-card-modern" style={{ "--theme-rgb": "16, 185, 129" } as React.CSSProperties}>
              <div className="step-connector-line"></div>
              <ChevronRight className="step-arrow" size={16} strokeWidth={3} />
              <div className="step-glow"></div>
              <div className="step-card-top">
                <div className="step-icon-box"><ScanEye size={20} /></div>
                <div className="step-number-badge">3</div>
              </div>
              <div className="step-card-content">
                <h4>Review Suggestions</h4>
                <p>Get detailed explanations and refactor previews</p>
              </div>
            </div>

            <div className="step-card-modern" style={{ "--theme-rgb": "6, 182, 212" } as React.CSSProperties}>
              <div className="step-glow"></div>
              <div className="step-card-top">
                <div className="step-icon-box"><CheckCircle2 size={20} /></div>
                <div className="step-number-badge">4</div>
              </div>
              <div className="step-card-content">
                <h4>Apply & Ship</h4>
                <p>Accept changes and deploy with confidence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Working;
