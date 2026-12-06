import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { blogs } from '../data/blogs';
import { createBlogUrl } from '../utils/slugify';

const Blog: React.FC = () => {
  const navigate = useNavigate();
  const sortedBlogs = [...blogs]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <section id="blog" className="section-padding relative z-20">
      <div className="container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="section-title">Writing</h2>
            <p className="section-lede">Notes on systems, AI, and building in public.</p>
          </div>
          <button
            onClick={() => navigate('/blog')}
            className="link-quiet inline-flex items-center gap-2 text-[14px]"
          >
            All posts
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {sortedBlogs.map((blog) => (
            <button
              key={blog.id}
              type="button"
              onClick={() => navigate(createBlogUrl(blog.title))}
              className="surface flex flex-col overflow-hidden text-left transition-colors duration-150 ease-brand hover:bg-ink-raised"
            >
              <div className="h-40 overflow-hidden border-b border-[var(--hairline)] bg-ink-deep">
                <img src={blog.image} alt="" className="h-full w-full object-cover opacity-90" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="mono-meta">{blog.category}</p>
                <h3 className="mt-2 line-clamp-2 text-[16px] font-medium text-ink-text">{blog.title}</h3>
                <p className="mt-2 line-clamp-3 flex-1 text-[13px] leading-5 text-ink-secondary">
                  {blog.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-2 text-ink-muted">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span className="mono-meta">{blog.readTime}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
