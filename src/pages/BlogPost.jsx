import { useParams, Link, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { loadBlogPosts } from '../utils/markdown';
import './BlogPost.css';

export default function BlogPost() {
  const { slug } = useParams();
  const posts = loadBlogPosts();
  const post = posts.find((p) => p.slug === slug);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Find adjacent posts for prev/next navigation
  const currentIndex = posts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? posts[currentIndex - 1] : null;

  return (
    <main className="post-page">
      <article className="post-article">
        {/* Back link */}
        <Link to="/blog" className="post-back">← Back to Blog</Link>

        {/* Header */}
        <header className="post-header">
          <div className="post-tags">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                to={`/blog?tag=${encodeURIComponent(tag)}`}
                className="post-tag"
              >
                {tag}
              </Link>
            ))}
          </div>
          <h1 className="post-title">{post.title}</h1>
          <div className="post-meta">
            <span className="post-date">{formattedDate}</span>
            <span className="post-author">Shahaan Khan</span>
          </div>
        </header>

        {/* Markdown body */}
        <div className="post-body">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ children }) => <h2 className="post-h2">{children}</h2>,
              h3: ({ children }) => <h3 className="post-h3">{children}</h3>,
              p: ({ children }) => <p className="post-p">{children}</p>,
              ul: ({ children }) => <ul className="post-ul">{children}</ul>,
              ol: ({ children }) => <ol className="post-ol">{children}</ol>,
              li: ({ children }) => <li className="post-li">{children}</li>,
              blockquote: ({ children }) => (
                <blockquote className="post-blockquote">{children}</blockquote>
              ),
              code: ({ inline, className, children }) => {
                if (inline) {
                  return <code className="post-code-inline">{children}</code>;
                }
                return (
                  <pre className="post-code-block">
                    <code className={className}>{children}</code>
                  </pre>
                );
              },
              strong: ({ children }) => <strong className="post-strong">{children}</strong>,
              a: ({ href, children }) => (
                <a href={href} className="post-link" target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Post navigation */}
        <nav className="post-nav">
          {prevPost ? (
            <Link to={`/blog/${prevPost.slug}`} className="post-nav-link post-nav-prev">
              <span className="post-nav-label">← Older</span>
              <span className="post-nav-title">{prevPost.title}</span>
            </Link>
          ) : (
            <div />
          )}
          {nextPost ? (
            <Link to={`/blog/${nextPost.slug}`} className="post-nav-link post-nav-next">
              <span className="post-nav-label">Newer →</span>
              <span className="post-nav-title">{nextPost.title}</span>
            </Link>
          ) : (
            <div />
          )}
        </nav>

        {/* Footer */}
        <footer className="post-footer">
          <div className="post-footer-line" />
          <p className="post-footer-text">
            Thanks for reading. Feel free to{' '}
            <a href="mailto:shahaank.us@gmail.com" className="post-link">reach out</a>{' '}
            if you want to discuss this further.
          </p>
          <Link to="/blog" className="btn btn-ghost post-footer-btn">
            ← More Posts
          </Link>
        </footer>
      </article>
    </main>
  );
}
