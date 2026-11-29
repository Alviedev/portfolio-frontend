import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../data/posts";
import { Helmet } from "react-helmet-async";
import { excerpt } from "../lib/bbcode";
import { formatPostDate, readingTime } from "../lib/postMeta";
import BbcodePreview from "../components/BbcodePreview";

const siteUrl = import.meta.env.VITE_GAMEDEV_URL;

export default function SinglePost() {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl text-pico-header-text mb-4">Post not found</h2>
        <Link to="/blog" className="text-[#29adff] hover:underline">
          ← Back to blog
        </Link>
      </div>
    );
  }

  const description = excerpt(post.content, 155);

  return (
    <>
      <Helmet>
        <title>{`${post.title} | Alvaro Santana`}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        {siteUrl && <meta property="og:url" content={`${siteUrl}/blog/${post.id}`} />}
      </Helmet>
      <article className="max-w-[70ch] mx-auto py-10">
        <Link
          to="/blog"
          className="text-sm text-pico-text hover:text-pico-header-text transition-colors"
        >
          ← Back to blog
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold text-pico-header-text mt-6 leading-tight">
          {post.title}
        </h1>
        <div className="text-sm text-pico-text mt-3 mb-10">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.category} ·{" "}
          {readingTime(post.content)}
        </div>
        <BbcodePreview content={post.content} className="post-body" />
        <div className="mt-12 pt-6 border-t border-pico-text/30">
          <Link
            to="/blog"
            className="text-sm text-pico-text hover:text-pico-header-text transition-colors"
          >
            ← Back to blog
          </Link>
        </div>
      </article>
    </>
  );
}
