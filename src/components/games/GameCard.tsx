import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface GameCardProps {
  title: string;
  description: string;
  image: string;
  path: string;
}

const GameCard: React.FC<GameCardProps> = ({ title, description, image, path }) => {
  return (
    <div className="surface overflow-hidden transition-colors duration-150 ease-brand hover:bg-ink-raised">
      <div className="relative h-44 overflow-hidden border-b border-[var(--hairline)] bg-ink-deep">
        <img src={image} alt="" className="h-full w-full object-cover opacity-90" />
      </div>
      <div className="p-5">
        <h3 className="text-[17px] font-medium text-ink-text">{title}</h3>
        <p className="mt-2 text-[13px] leading-5 text-ink-secondary">{description}</p>
        <Link
          to={path}
          className="mt-4 inline-flex items-center gap-2 text-[13px] text-ink-secondary transition-colors hover:text-ink-text"
        >
          Play
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
};

export default GameCard;
