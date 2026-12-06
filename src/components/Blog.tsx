import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { coverThumb, sortedPosts } from '../utils/posts';
import { createBlogUrl } from '../utils/slugify';
import Reveal from './ui/Reveal';

const colors = ['glass-sky', 'glass-rose', 'glass-mint'];

const Blog = () => {
  const latest = sortedPosts().slice(0, 3);

  return (
    <section id="writing" className="section">
      <div className="container">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Writing</p>
            <h2 className="section-title mt-3">Notes &amp; essays</h2>
          </div>
          <Link to="/blog" className="btn btn-secondary btn-sm self-start sm:self-auto">
            All posts
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {latest.map((post, i) => (
            <Reveal key={post.id} delay={i * 80}>
              <Link to={createBlogUrl(post.title)} className={`glass glass-hover group flex h-full flex-col overflow-hidden rounded-card ${colors[i % 3]}`}>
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
                  <h3 className="mt-3 flex-1 font-display text-[24px] leading-snug tracking-[-0.015em]">{post.title}</h3>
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
    </section>
  );
};

export default Blog;
