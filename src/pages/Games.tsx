import GameCard from '../components/games/GameCard';

const games = [
  {
    title: 'Interactive Balls',
    description: 'Move your cursor and watch the balls react to its position and motion.',
    image: '/assets/ball_light.png',
    path: '/games/interactive-balls',
    tint: 'bg-pastel-sky',
  },
  {
    title: 'Stack Game',
    description: 'Click or press space to stack blocks as high as you can.',
    image: '/assets/stack.png',
    path: '/games/stack-game',
    tint: 'bg-pastel-peach',
  },
];

const Games = () => (
  <div className="container pb-16 pt-32 md:pt-40">
    <div className="page-enter">
      <p className="eyebrow">Playground</p>
      <h1 className="mt-3 font-display font-light leading-[1] tracking-[-0.03em] [font-size:clamp(2.75rem,7vw,5rem)]">
        Small things for fun
      </h1>
      <p className="section-lede">Browser experiments I built for fun.</p>
    </div>
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {games.map((g) => (
        <GameCard key={g.path} {...g} />
      ))}
    </div>
  </div>
);

export default Games;
