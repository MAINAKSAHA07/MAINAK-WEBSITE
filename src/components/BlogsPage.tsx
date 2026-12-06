import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { createBlogUrl } from '../utils/slugify';
import { coverThumb, sortedPosts } from '../utils/posts';
import Reveal from './ui/Reveal';

const tints = ['glass-sky', 'glass-rose', 'glass-mint', 'glass-peach', 'glass-lavender', 'glass-butter'];

const BlogsPage = () => {
  const posts = useMemo(sortedPosts, []);
  const categories = useMemo(() => ['All', ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? posts : posts.filter((p) => p.category === active);

  return (
    <div className="container pb-16 pt-32 md:pt-40">
      <div className="page-enter">
        <p className="eyebrow">Writing</p>
        <h1 className="mt-3 font-display font-light leading-[1] tracking-[-0.03em] [font-size:clamp(2.75rem,7vw,5rem)]">
          Notes &amp; essays
        </h1>
        <p className="section-lede">On robotics, AI and building software.</p>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-[14px] transition-colors ${
                active === c ? 'btn-primary' : 'glass text-ink-secondary hover:text-ink-text'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((post, i) => (
          <Reveal key={post.id} delay={(i % 3) * 70}>
            <Link to={createBlogUrl(post.title)} className={`glass glass-hover group flex h-full flex-col overflow-hidden rounded-card ${tints[post.id % tints.length]}`}>
              <div className="px-2.5 pt-2.5">
                <div className="overflow-hidden rounded-[14px] bg-ink-surface">
                  <img
                    src={coverThumb(post.image)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6 pt-5">
                <p className="font-mono text-[12px] text-ink-secondary">
                  {post.category} · {post.readTime}
                </p>
                <h2 className="mt-3 font-display text-[24px] leading-snug tracking-[-0.015em]">{post.title}</h2>
                <p className="mt-3 line-clamp-3 flex-1 text-[15px] leading-relaxed text-ink-secondary">{post.excerpt}</p>
                <div className="mt-6 flex items-center justify-between text-[14px] text-ink-secondary">
                  <span>{post.date}</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-200 ease-brand group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;
