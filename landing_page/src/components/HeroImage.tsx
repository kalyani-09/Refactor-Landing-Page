import { MessageSquare } from 'lucide-react';

const HeroImage = () => {
  return (
    <div className="hero-image-wrapper animate-fade-up delay-200">
      <div className="hero-3d-card">
        {/* Mock Editor */}
        <div className="mock-editor">
          <div className="mock-header">
            <div className="mac-dots">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <div className="mock-title">portfolio/main - Refaktr</div>
          </div>
          <div className="mock-body">
            <div className="mock-sidebar">
              <div className="skeleton short"></div>
              <div className="skeleton"></div>
              <div className="skeleton"></div>
              <div className="skeleton short"></div>
              <div className="skeleton"></div>
              <div className="skeleton" style={{ marginTop: '20px' }}></div>
              <div className="skeleton short"></div>
            </div>
            <div className="mock-code">
              <div className="code-line"><span className="keyword">import</span> React <span className="keyword">from</span> <span className="string">'react'</span>;</div>
              <div className="code-line"><span className="keyword">import</span> {"{"} optimize {"}"} <span className="keyword">from</span> <span className="string">'@refaktr/core'</span>;</div>
              <div className="code-line"><br/></div>
              <div className="code-line"><span className="keyword">export function</span> App() {"{"}</div>
              <div className="code-line indent">  <span className="comment">// AI generated mess cleaned up</span></div>
              <div className="code-line indent">  <span className="keyword">const</span> secureData = optimize(rawData);</div>
              <div className="code-line indent"><br/></div>
              <div className="code-line indent">  <span className="keyword">return</span> (</div>
              <div className="code-line indent-2">    &lt;<span className="tag">div</span> className=<span className="string">"app-root"</span>&gt;</div>
              <div className="code-line indent-3">      &lt;<span className="tag">CleanArchitecture</span> /&gt;</div>
              <div className="code-line indent-2">    &lt;/<span className="tag">div</span>&gt;</div>
              <div className="code-line indent">  );</div>
              <div className="code-line">{"}"}</div>
            </div>
          </div>
        </div>

        {/* Floating Copilot Widget */}
        <div className="mock-copilot-widget">
          <div className="copilot-header">
            <MessageSquare size={14} className="copilot-icon" />
            <span>Copilot</span>
          </div>
          <div className="copilot-body">
            <p className="copilot-text">To delete the node_modules folder in Linux, you can use the following command:</p>
            <div className="copilot-code-block">
              <code>rm -rf node_modules</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroImage;
