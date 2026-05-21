import { Zap, TrendingUp, Stethoscope, FileCode2, Users, ShieldCheck } from 'lucide-react';
import Card from './Card';

const Audience = () => {
  return (
    <section className="section-audience text-center" style={{ overflowX: 'hidden' }}>
      <div className="container flex-col items-center">
        <span className="badge badge-green mb-4">Who It's For</span>
        <h2>Built for developers who ship fast</h2>
        <p className="subtitle-large text-muted mb-8" style={{ maxWidth: '400px' }}>
          Discover the range of benefits and features that make our platform stand out.
        </p>
      </div>

      <div className="audience-scroll-container mt-8">
        <Card
          icon={<Zap size={48} />}
          title="AI Tool Power Users"
          description="Using Copilot or Cursor daily? Keep the speed, lose the mess."
          index={1}
        />
        <Card
          icon={<TrendingUp size={48} />}
          title="Startup Engineers"
          description="Move from MVP to scale-ready without a full rewrite."
          index={2}
        />
        <Card
          icon={<Stethoscope size={48} />}
          title="Inheriting Legacy Code"
          description="Understand and improve codebases you didn't write."
          index={3}
        />
        <Card
          icon={<FileCode2 size={48} />}
          title="Node/React Developers"
          description="Optimized for Express backends and React frontends."
          index={4}
        />
        <Card
          icon={<Users size={48} />}
          title="Learning Developers"
          description="Learn best practices while building real projects."
          index={5}
        />
        <Card
          icon={<ShieldCheck size={48} />}
          title="Technical Founders"
          description="Ship quality code without hiring a senior engineer."
          index={6}
        />
      </div>
    </section>
  );
};

export default Audience;
