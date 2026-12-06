import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import InteractiveBalls from '../../components/games/InteractiveBalls';

const InteractiveBallsGame: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-hidden pb-16 pt-32 text-ink-text">
      <div className="container relative z-20">
        <Link to="/games" className="link-quiet mb-8 inline-flex items-center gap-2 text-[14px]">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Playground
        </Link>

        <h1 className="mt-2 font-display text-[44px] font-light tracking-[-0.03em]">Interactive Balls</h1>
        <p className="section-lede">Move your cursor and watch the field respond.</p>

        <div className="relative mt-10 h-[600px] overflow-hidden rounded-panel bg-pastel-sky">
          <InteractiveBalls />
        </div>
      </div>
    </div>
  );
};

export default InteractiveBallsGame;
