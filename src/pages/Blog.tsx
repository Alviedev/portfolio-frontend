import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import BlogFilters from "../components/BlogFilters";
import { blogPosts, categories } from "../data/posts";
import { excerpt } from "../lib/bbcode";
import { formatPostDate, readingTime } from "../lib/postMeta";

export default function Blog() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredPosts =
    activeFilter === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeFilter);

  return (
    <div className="max-w-3xl mx-auto py-16">
      <Helmet>
        <title>Blog | Alvaro Santana</title>
      </Helmet>
      <h1 className="text-4xl font-bold text-center mb-8 text-pico-header-text">Blog</h1>
      {categories.length > 1 && (
        <BlogFilters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
      )}
      <div className="space-y-6">
        {filteredPosts.map((post) => (
          <Link
            key={post.id}
            to={`/blog/${post.id}`}
            className="group block p-6 border border-pico-text/30 rounded-lg hover:border-pico-header hover:bg-black/10 transition-colors"
          >
            <h2 className="text-2xl font-bold text-pico-header-text group-hover:text-pico-header transition-colors">
              {post.title}
            </h2>
            <div className="text-sm text-pico-text mt-2 mb-4">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.category} ·{" "}
              {readingTime(post.content)}
            </div>
            <p className="post-body !text-base text-pico-header-text/90">
              {excerpt(post.content, 220)}
            </p>
            <span className="inline-block mt-4 text-sm text-[#29adff] group-hover:underline">
              Read more →
            </span>
          </Link>
        ))}
        {filteredPosts.length === 0 && (
          <p className="text-center text-pico-text">No posts yet.</p>
        )}
      </div>
    </div>
  );
}
