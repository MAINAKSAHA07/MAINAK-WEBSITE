import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

interface GameCardProps {
  title: string;
  description: string;
  image: string;
  path: string;
  tint: string;
}

const GameCard = ({ title, description, image, path, tint }: GameCardProps) => (
  <Link to={path} className={`lift group block overflow-hidden rounded-panel p-3 ${tint}`}>
    <div className="overflow-hidden rounded-[20px] bg-ink-surface">
      <img src={image} alt="" className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-brand group-hover:scale-[1.03]" />
    </div>
    <div className="flex items-end justify-between gap-4 p-5">
      <div>
        <h2 className="font-display text-[26px] tracking-[-0.02em]">{title}</h2>
        <p className="mt-1 text-[15px] text-ink-secondary">{description}</p>
      </div>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink-text text-ink-bg">
        <Play className="h-4 w-4" strokeWidth={2} />
      </span>
    </div>
  </Link>
);

export default GameCard;
