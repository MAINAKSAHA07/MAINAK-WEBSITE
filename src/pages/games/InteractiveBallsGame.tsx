import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import InteractiveBalls from '../../components/games/InteractiveBalls';

const InteractiveBallsGame: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-hidden pb-16 pt-24 text-ink-text">
      <div className="container relative z-20">
        <Link to="/games" className="link-quiet mb-8 inline-flex items-center gap-2 text-[14px]">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Games
        </Link>

        <h1 className="section-title">Interactive Balls</h1>
        <p className="section-lede">Move your cursor and watch the field respond.</p>

        <div className="surface relative mt-10 h-[600px] overflow-hidden">
          <InteractiveBalls />
        </div>
      </div>
    </div>
  );
};

export default InteractiveBallsGame;
