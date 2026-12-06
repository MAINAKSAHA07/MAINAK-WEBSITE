import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, User, Calendar, ArrowLeft, Share2, Bookmark, ThumbsUp, MessageCircle } from 'lucide-react';
import { blogs } from '../data/blogs';
import { Blog, matchSlug } from '../utils/slugify';

interface ShareOption {
  name: string;
  url: string;
}

interface Comment {
  id: number;
  author: string;
  content: string;
  date: string;
}

interface BlogInteraction {
  likes: number;
  comments: Comment[];
  isLiked: boolean;
  isBookmarked: boolean;
}

const BlogPost: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [showShareMenu, setShowShareMenu] = useState<boolean>(false);
  const [likes, setLikes] = useState<number>(0);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState<string>('');
  const [showComments, setShowComments] = useState<boolean>(false);

  const blog = blogs.find(blog => matchSlug(slug || '', blog.title));

  // Load interactions from localStorage
  useEffect(() => {
    if (blog) {
      const storedInteractions = localStorage.getItem(`blog_${blog.id}`);
      if (storedInteractions) {
        const interactions: BlogInteraction = JSON.parse(storedInteractions);
        setLikes(interactions.likes);
        setComments(interactions.comments);
        setIsLiked(interactions.isLiked);
        setIsBookmarked(interactions.isBookmarked);
      } else {
        // Initialize with default values if no stored data exists
        setLikes(blog.likes);
        setComments([
          {
            id: 1,
            author: 'John Doe',
            content: 'Great article! Very informative and well-written.',
            date: '2 days ago'
          },
          {
            id: 2,
            author: 'Jane Smith',
            content: 'I learned a lot from this. Thanks for sharing!',
            date: '1 day ago'
          }
        ]);
      }
    }
  }, [blog]);

  // Save interactions to localStorage whenever they change
  useEffect(() => {
    if (blog) {
      const interactions: BlogInteraction = {
        likes,
        comments,
        isLiked,
        isBookmarked
      };
      localStorage.setItem(`blog_${blog.id}`, JSON.stringify(interactions));
    }
  }, [blog, likes, comments, isLiked, isBookmarked]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!blog) {
    return (
      <div className="relative z-20 flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="section-title">Post not found</h1>
          <p className="mt-3 text-ink-secondary">That article does not exist.</p>
          <button onClick={() => navigate('/blog')} className="btn btn-secondary mt-8">
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleShare = (url: string) => {
    window.open(url, '_blank');
    setShowShareMenu(false);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now(), // Use timestamp for unique ID
        author: 'You',
        content: newComment,
        date: new Date().toLocaleDateString('en-US', { 
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };
      setComments([...comments, comment]);
      setNewComment('');
    }
  };

  const shareOptions: ShareOption[] = [
    { name: 'Twitter', url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title)}&url=${encodeURIComponent(window.location.href)}` },
    { name: 'LinkedIn', url: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(blog.title)}` },
    { name: 'Facebook', url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}` },
    { name: 'Email', url: `mailto:?subject=${encodeURIComponent(blog.title)}&body=${encodeURIComponent(window.location.href)}` }
  ];

  return (
    <div className="relative z-20 min-h-screen py-24">
      <div className="mx-auto max-w-3xl px-6 md:px-8">
        <button
          onClick={() => navigate('/blog')}
          className="link-quiet mb-8 inline-flex items-center gap-2 text-[14px]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Blog
        </button>
        <article className="surface overflow-hidden">
          <img src={blog.image} alt="" className="h-72 w-full object-cover opacity-90 md:h-96" />
          <div className="p-6 md:p-8">
            <p className="mono-meta">{blog.category}</p>
            <h1 className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)] font-medium leading-tight tracking-[-0.02em] text-ink-text">
              {blog.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-ink-muted">
              <span className="inline-flex items-center gap-1.5 text-[13px]">
                <User className="h-3.5 w-3.5" strokeWidth={1.5} />
                {blog.author}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[13px]">
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                {blog.date}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[13px]">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                {blog.readTime}
              </span>
            </div>
            <div
              className="prose prose-invert mt-8 max-w-none text-ink-secondary prose-headings:font-medium prose-headings:text-ink-text prose-a:text-ink-text"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            <div className="mt-8 border-t border-[var(--hairline)] pt-6">
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <button
                  onClick={handleLike}
                  className={`inline-flex items-center gap-2 rounded-control border px-3 py-2 text-[13px] transition-colors ${
                    isLiked
                      ? 'border-accent/40 bg-ink-raised text-ink-text'
                      : 'border-[var(--hairline)] text-ink-secondary hover:bg-ink-raised'
                  }`}
                >
                  <ThumbsUp className="h-4 w-4" strokeWidth={1.5} />
                  <span className="font-mono tabular-nums">{likes}</span>
                </button>

                <button
                  onClick={() => setShowComments(!showComments)}
                  className="inline-flex items-center gap-2 rounded-control border border-[var(--hairline)] px-3 py-2 text-[13px] text-ink-secondary transition-colors hover:bg-ink-raised"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  <span className="font-mono tabular-nums">{comments.length}</span>
                </button>

                <button
                  onClick={handleBookmark}
                  className={`inline-flex items-center gap-2 rounded-control border px-3 py-2 text-[13px] transition-colors ${
                    isBookmarked
                      ? 'border-accent/40 bg-ink-raised text-ink-text'
                      : 'border-[var(--hairline)] text-ink-secondary hover:bg-ink-raised'
                  }`}
                >
                  <Bookmark className="h-4 w-4" strokeWidth={1.5} />
                </button>

                <div className="relative">
                  <button
                    onClick={() => setShowShareMenu(!showShareMenu)}
                    className="inline-flex items-center gap-2 rounded-control border border-[var(--hairline)] px-3 py-2 text-[13px] text-ink-secondary transition-colors hover:bg-ink-raised"
                  >
                    <Share2 className="h-4 w-4" strokeWidth={1.5} />
                  </button>

                  {showShareMenu && (
                    <div className="absolute right-0 z-10 mt-2 w-44 rounded-control border border-[var(--hairline)] bg-ink-surface py-1">
                      {shareOptions.map((option) => (
                        <button
                          key={option.name}
                          onClick={() => handleShare(option.url)}
                          className="w-full px-3 py-2 text-left text-[13px] text-ink-secondary hover:bg-ink-raised hover:text-ink-text"
                        >
                          {option.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {showComments && (
                <div className="mt-6">
                  <h3 className="text-[16px] font-medium text-ink-text">Comments</h3>
                  <form onSubmit={handleAddComment} className="mb-6 mt-4">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment"
                      className="input-field"
                      rows={3}
                    />
                    <button type="submit" className="btn btn-secondary btn-nav mt-3">
                      Post Comment
                    </button>
                  </form>

                  <div className="space-y-3">
                    {comments.map((comment) => (
                      <div key={comment.id} className="surface-raised p-4">
                        <div className="mb-2 flex items-start justify-between gap-3">
                          <span className="text-[14px] font-medium text-ink-text">{comment.author}</span>
                          <span className="mono-meta">{comment.date}</span>
                        </div>
                        <p className="text-[14px] text-ink-secondary">{comment.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogPost;