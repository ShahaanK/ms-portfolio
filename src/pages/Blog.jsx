import { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { BlogCard, TagFilter } from '../components';
import { loadBlogPosts } from '../utils/markdown';
import { useScrollReveal } from '../utils/useScrollReveal';
import './Blog.css';

const ALL_TAGS = [
  'Research Paper Reviews',
  'AI Industry Commentary',
  'Student & Researcher Life',
  'Technical Tutorials',
];

export default function Blog() {
  const [activeTag, setActiveTag] = useState(null);
  const location = useLocation();

  const posts = useMemo(() => loadBlogPosts(), []);

  useScrollReveal();

  // Check for tag query param on mount
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tagParam = params.get('tag');
    if (tagParam && ALL_TAGS.includes(tagParam)) {
      setActiveTag(tagParam);
    }
  }, [location.search]);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredPosts = activeTag
    ? posts.filter((post) => post.tags.includes(activeTag))
    : posts;

  return (
    <main className="blog-page">
      <section className="blog-header">
        <div className="blog-header-glow" />
        <div className="blog-header-content">
          <div className="section-label">Blog</div>
          <h1 className="section-title blog-title">Thoughts & Writing</h1>
          <p className="section-desc">
            Research paper reviews, AI industry takes, reflections on student life,
            and technical deep dives. A window into how I think and work.
          </p>
        </div>
      </section>

      <section className="blog-content">
        <div className="reveal">
          <TagFilter
            tags={ALL_TAGS}
            activeTag={activeTag}
            onTagChange={setActiveTag}
          />
        </div>

        {filteredPosts.length === 0 ? (
          <div className="blog-empty">
            <p>No posts yet for this tag. Check back soon.</p>
          </div>
        ) : (
          <div className="blog-grid" key={activeTag || 'all'}>
            {filteredPosts.map((post) => (
              <BlogCard
                key={post.slug}
                slug={post.slug}
                title={post.title}
                date={post.date}
                tags={post.tags}
                excerpt={post.excerpt}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}