import { useState } from "react";
import { Link } from "../../components/LocalLink";
import { blogPosts } from "../../data/posts";
import { deletePostFile } from "../../lib/fileSystemAccess";
import { usePostsDirectory } from "../../lib/usePostsDirectory";

export default function PostManager() {
  const { supported, directory, status, connect, disconnect } = usePostsDirectory();
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    if (!window.confirm(`Delete "${id}"? This cannot be undone.`)) return;

    setError(null);
    setDeletingId(id);
    try {
      const dir = directory ?? (await connect());
      if (!dir) {
        setError(
          `Couldn't access the posts folder. Manually delete src/data/posts/${id}.json.`
        );
        return;
      }
      await deletePostFile(dir, `${id}.json`);
      // Vite's dev server picks up the file removal and hot-reloads the glob import.
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete post.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="max-w-4xl mx-auto py-16">
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <h1 className="text-4xl font-bold text-pico-header-text">Manage Posts</h1>
        <Link
          to="/blog/manage/new"
          className="px-4 py-2 rounded bg-blue-600 text-white hover:opacity-90"
        >
          + New Post
        </Link>
      </div>

      <div className="mb-6 text-sm text-pico-text">
        {!supported && (
          <p>
            Your browser doesn't support direct file saving. New/edited posts will download
            as files you move into src/data/posts/ yourself, and deletes must be done by hand.
          </p>
        )}
        {supported && status !== "connected" && (
          <button
            type="button"
            onClick={connect}
            className="px-3 py-1 rounded bg-gray-200 text-black hover:bg-gray-300"
          >
            {status === "connecting" ? "Connecting..." : "Connect src/data/posts folder"}
          </button>
        )}
        {supported && status === "connected" && (
          <p className="flex items-center gap-2 flex-wrap">
            <span>Connected to "{directory?.name}" — saves and deletes write straight to disk.</span>
            <button type="button" onClick={disconnect} className="underline hover:opacity-70">
              Disconnect
            </button>
          </p>
        )}
      </div>

      {error && (
        <div className="mb-4 p-3 rounded bg-red-100 text-red-800 text-sm">{error}</div>
      )}

      <div className="space-y-4">
        {blogPosts.map((post) => (
          <div
            key={post.id}
            className="p-4 border rounded-lg flex items-center justify-between gap-4"
          >
            <div>
              <div className="font-bold">{post.title}</div>
              <div className="text-sm text-pico-text">
                {post.date} | {post.category} | {post.id}.json
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <Link
                to={`/blog/${post.id}`}
                className="px-3 py-1 text-sm rounded bg-gray-200 text-black hover:bg-gray-300"
              >
                View
              </Link>
              <Link
                to={`/blog/manage/${post.id}/edit`}
                className="px-3 py-1 text-sm rounded bg-gray-200 text-black hover:bg-gray-300"
              >
                Edit
              </Link>
              <button
                type="button"
                onClick={() => handleDelete(post.id)}
                disabled={deletingId === post.id}
                className="px-3 py-1 text-sm rounded bg-red-600 text-white hover:opacity-90 disabled:opacity-50"
              >
                {deletingId === post.id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        ))}
        {blogPosts.length === 0 && (
          <p className="text-pico-text">No posts yet. Create your first one.</p>
        )}
      </div>
    </div>
  );
}
