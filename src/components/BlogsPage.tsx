import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { blogs } from '../data/blogs';
import { Blog, createBlogUrl } from '../utils/slugify';

const BlogsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative z-20 min-h-screen pb-16 pt-24">
      <div className="container">
        <h1 className="section-title">Blog</h1>
        <p className="section-lede">Essays and notes on robotics, AI, and building software.</p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...blogs]
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((blog: Blog) => (
              <button
                key={blog.id}
                type="button"
                onClick={() => navigate(createBlogUrl(blog.title))}
                className="surface flex flex-col overflow-hidden text-left transition-colors duration-150 ease-brand hover:bg-ink-raised"
              >
                <div className="relative h-44 overflow-hidden border-b border-[var(--hairline)] bg-ink-deep">
                  <img src={blog.image} alt="" className="h-full w-full object-cover opacity-90" />
                  <span className="absolute left-3 top-3 rounded-control border border-[var(--hairline)] bg-ink-bg/90 px-2.5 py-1 font-mono text-[11px] text-ink-secondary">
                    {blog.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex items-center gap-2 text-ink-muted">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span className="mono-meta">{blog.readTime}</span>
                  </div>
                  <h2 className="line-clamp-2 text-[17px] font-medium text-ink-text">{blog.title}</h2>
                  <p className="mt-2 line-clamp-3 flex-1 text-[13px] leading-5 text-ink-secondary">
                    {blog.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 border-t border-[var(--hairline)] pt-4 text-[13px] text-ink-secondary">
                    Read
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>
              </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default BlogsPage;
