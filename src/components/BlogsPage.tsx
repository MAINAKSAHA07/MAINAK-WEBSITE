import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { createBlogUrl } from '../utils/slugify';
import { sortedPosts } from '../utils/posts';
import Reveal from './ui/Reveal';

const tints = ['bg-pastel-sky', 'bg-pastel-rose', 'bg-pastel-mint', 'bg-pastel-peach', 'bg-pastel-lavender', 'bg-pastel-butter'];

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
                active === c ? 'bg-ink-text text-ink-bg' : 'bg-ink-raised text-ink-secondary hover:text-ink-text'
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
            <Link to={createBlogUrl(post.title)} className={`lift group flex h-full flex-col rounded-card p-7 ${tints[post.id % tints.length]}`}>
              <p className="font-mono text-[12px] text-ink-secondary">
                {post.category} · {post.readTime}
              </p>
              <h2 className="mt-4 font-display text-[23px] leading-snug tracking-[-0.015em]">{post.title}</h2>
              <p className="mt-3 line-clamp-3 flex-1 text-[15px] leading-relaxed text-ink-secondary">{post.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-[13.5px] text-ink-secondary">
                <span>{post.date}</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" strokeWidth={1.75} />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;
