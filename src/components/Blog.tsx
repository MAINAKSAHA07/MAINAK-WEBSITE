import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { sortedPosts } from '../utils/posts';
import { createBlogUrl } from '../utils/slugify';
import Reveal from './ui/Reveal';

const colors = ['bg-pastel-sky', 'bg-pastel-rose', 'bg-pastel-mint'];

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
              <Link to={createBlogUrl(post.title)} className={`lift group flex h-full flex-col rounded-card p-7 ${colors[i % 3]}`}>
                <p className="font-mono text-[12px] text-ink-secondary">
                  {post.category} · {post.readTime}
                </p>
                <h3 className="mt-4 flex-1 font-display text-[23px] leading-snug tracking-[-0.015em]">{post.title}</h3>
                <div className="mt-8 flex items-center justify-between text-[13.5px] text-ink-secondary">
                  <span>{post.date}</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" strokeWidth={1.75} />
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
