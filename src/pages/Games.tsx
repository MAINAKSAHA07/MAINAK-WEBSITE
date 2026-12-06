import React from 'react';
import GameCard from '../components/games/GameCard';

const games = [
  {
    title: 'Interactive Balls',
    description: 'Move your cursor to interact with balls that react to position and motion.',
    image: '/assets/ball_light.png',
    path: '/games/interactive-balls',
  },
  {
    title: 'Stack Game',
    description: 'Click or press space to stack blocks as high as you can.',
    image: '/assets/stack.png',
    path: '/games/stack-game',
  },
];

const Games: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-hidden pb-16 pt-24 text-ink-text">
      <div className="container relative z-20">
        <h1 className="section-title">Games</h1>
        <p className="section-lede">Small interactive experiments built for the browser.</p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <GameCard
              key={game.path}
              title={game.title}
              description={game.description}
              image={game.image}
              path={game.path}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Games;
