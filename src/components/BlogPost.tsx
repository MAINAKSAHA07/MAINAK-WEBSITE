import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Link2, Linkedin } from 'lucide-react';
import { blogs } from '../data/blogs';
import { matchSlug } from '../utils/slugify';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogs.find((b) => matchSlug(slug || '', b.title));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (post) document.title = `${post.title} · Mainak Saha`;
    return () => {
      document.title = 'Mainak Saha · Backend & Applied AI Engineer';
    };
  }, [post]);

  if (!post) {
    return (
      <div className="container flex min-h-[70vh] flex-col items-start justify-center pt-24">
        <h1 className="section-title">That post doesn’t exist.</h1>
        <Link to="/blog" className="btn btn-secondary mt-8">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} /> All posts
        </Link>
      </div>
    );
  }

  const url = typeof window !== 'undefined' ? window.location.href : '';
  const copyLink = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <article className="pb-16 pt-28 md:pt-36">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 md:px-8 page-enter">
        <Link to="/blog" className="link-quiet inline-flex items-center gap-2 text-[14.5px]">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          All posts
        </Link>

        <p className="mt-10 font-mono text-[12.5px] text-deep-lavender">{post.category}</p>
        <h1 className="mt-3 font-display font-light leading-[1.05] tracking-[-0.025em] [font-size:clamp(2.25rem,5.5vw,3.75rem)]">
          {post.title}
        </h1>
        <p className="mt-5 text-[19px] leading-relaxed text-ink-secondary">{post.excerpt}</p>
        <p className="mt-6 font-mono text-[12.5px] text-ink-muted">
          {post.author} · {post.date} · {post.readTime}
        </p>

        {post.image && (
          <div className="mt-10 overflow-hidden rounded-[28px] bg-pastel-lavender p-2.5">
            <img src={post.image} alt="" className="aspect-[16/9] w-full rounded-[20px] object-cover" />
          </div>
        )}

        <div className="post-body mt-12" dangerouslySetInnerHTML={{ __html: post.content }} />

        <div className="mt-16 flex flex-wrap items-center gap-3 border-t hairline pt-8">
          <span className="mr-2 text-[14.5px] text-ink-secondary">Share this post</span>
          <a
            href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(post.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <Linkedin className="h-4 w-4" strokeWidth={1.75} /> LinkedIn
          </a>
          <button type="button" onClick={copyLink} className="btn btn-secondary btn-sm">
            {copied ? <Check className="h-4 w-4" strokeWidth={2} /> : <Link2 className="h-4 w-4" strokeWidth={1.75} />}
            {copied ? 'Copied' : 'Copy link'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;
