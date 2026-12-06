import React, { useEffect } from 'react';
import { Users, Trophy, Award } from 'lucide-react';

const achievements = [
  {
    title: 'Entrepreneurship Cell Secretary',
    organization: 'Terna Engineering College',
    description: 'Led initiatives to foster entrepreneurship and innovation among students',
    icon: Users,
    highlights: [
      'Organized startup competitions and workshops',
      'Mentored student entrepreneurs',
      'Built partnerships with industry leaders',
      'Managed a team of 150+ volunteers',
    ],
  },
  {
    title: 'McKinsey.org Forward Program',
    organization: 'McKinsey & Company',
    description:
      'Completed the McKinsey.org Forward program developing practical skills for the future of work',
    icon: Award,
    highlights: [
      'Applied the McKinsey approach to problem-solving',
      'Developed communication and influence skills',
      'Built adaptable mindsets and habits',
      'Planned a foundational digital toolkit',
    ],
    badge: true,
  },
  {
    title: 'Key Accomplishments',
    organization: 'Professional Achievements',
    description: 'Leadership and project delivery across student and product initiatives',
    icon: Trophy,
    highlights: [
      'Scaled student startups from ideation to implementation',
      'Organized competitions with 500+ participants',
      'Facilitated workshops and training sessions',
      'Led cross-functional teams to delivery',
    ],
  },
];

const Leadership = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '//cdn.credly.com/assets/utilities/embed.js';
    script.async = true;
    document.head.appendChild(script);
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <section id="leadership" className="section-padding relative z-20">
      <div className="container">
        <h2 className="section-title">Leadership</h2>
        <p className="section-lede">Teams, programs, and recognitions outside day-to-day engineering.</p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => {
            const CardTag = achievement.badge ? 'a' : 'article';
            const cardProps = achievement.badge
              ? {
                  href: 'https://www.credly.com/badges/2a32c60c-5e92-42c8-9174-1ca4d5f4421e',
                  target: '_blank',
                  rel: 'noopener noreferrer',
                }
              : {};

            return (
              <CardTag
                key={achievement.title}
                {...(cardProps as any)}
                className="surface block p-6 transition-colors duration-150 ease-brand hover:bg-ink-raised"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-[var(--hairline)] bg-ink-raised">
                    <achievement.icon className="h-[18px] w-[18px] text-ink-muted" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-medium text-ink-text">{achievement.title}</h3>
                    <p className="mt-1 text-[13px] text-ink-secondary">{achievement.organization}</p>
                  </div>
                </div>
                <p className="mt-4 text-[14px] leading-6 text-ink-secondary">{achievement.description}</p>
                {achievement.badge && (
                  <div className="mt-4 flex justify-center">
                    <div
                      data-iframe-width="150"
                      data-iframe-height="270"
                      data-share-badge-id="2a32c60c-5e92-42c8-9174-1ca4d5f4421e"
                      data-share-badge-host="https://www.credly.com"
                      className="credly-badge pointer-events-none"
                    />
                  </div>
                )}
                <ul className="mt-5 space-y-2">
                  {achievement.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-[13px] leading-5 text-ink-secondary">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardTag>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
