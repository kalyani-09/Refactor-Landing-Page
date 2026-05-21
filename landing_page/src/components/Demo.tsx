import { Triangle } from 'lucide-react';
import { useRef, useCallback, useEffect } from 'react';
import '../App.css';

const Demo = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const replayAnimations = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const animatedEls = section.querySelectorAll('.animate-fade-up');
    animatedEls.forEach((el) => {
      el.classList.remove('animate-fade-up');
    });

    void section.offsetWidth;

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

    const handleNavClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href') === '#demo') {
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
    <section className="section-demo text-center" id="demo" ref={sectionRef}>
      <div className="container flex-col items-center">
        <span className="badge badge-green mb-4 animate-fade-up delay-100">See It In Action</span>
        <h2 className="animate-fade-up delay-200">From messy to maintainable</h2>
        <p className="subtitle-large text-muted mb-8 animate-fade-up delay-300">Watch how Refaktr transforms real AI-generated code</p>

        {/* Browser Mockup Wrapper - The Video Section */}
        <div className="mockup-wrapper animate-fade-up delay-400" style={{ marginTop: '2rem', maxWidth: '1000px', width: '100%' }}>



          <div className="mockup-glow"></div>
          <div className="mockup-window text-left">

            {/* Mockup Header Toolbar */}
            <div className="mockup-toolbar">
              <div className="toolbar-left">
                <div className="tool-icon bg-blue">
                  <div className="dropbox-box"></div>
                </div>
                <div className="tool-icon bg-orange">
                  <Triangle size={12} fill="white" className="rotate-icon" />
                </div>

              </div>
              <div className="toolbar-title">
                Watch Me Turn Bad Code Into Clean Code
              </div>
              <div className="toolbar-right">

                <button className="btn-explore-dash">Demo Video</button>
              </div>
            </div>

            {/* Mockup Content Area: Video */}
            <div className="mockup-content" style={{ padding: 0, display: 'flex', height: '100%' }}>
              <video
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                controls
                autoPlay
                muted
                loop
                style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '400px' }}
                poster="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Demo;
