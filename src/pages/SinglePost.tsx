import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../data/posts";
import { Helmet } from "react-helmet-async";
import { excerpt } from "../lib/bbcode";
import BbcodePreview from "../components/BbcodePreview";

export default function SinglePost() {
  const { id } = useParams(); // Get the post ID from the URL
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="text-center">
        <h2 className="text-red-500 mb-4">Post not found</h2>
        <Link to="/blog" className="text-blue-500 hover:underline">
          Back to blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | My Blog</title>
        <meta name="description" content={post.title} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={excerpt(post.content, 30)} />
        <meta
          property="og:url"
          content={`https://www.alvie.dev/blog/${post.id}`}
        />
      </Helmet>
      <div className="max-w-7xl mx-auto p-4">
        <h1 className="text-3xl font-bold">{post.title}</h1>
        <div className="text-sm text-pico-text mt-2">
          {post.date} | {post.category}
        </div>
        <BbcodePreview content={post.content} className="mt-4 text-pico-header-text" />
      </div>
    </>
  );
}
