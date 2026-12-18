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
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold">Blog posts</h1>
        <Link to="/blog/manage/new" className="btn btn-cobalt">
          + New post
        </Link>
      </div>

      <div className="mb-6 text-sm text-ink-soft">
        {!supported && (
          <p>
            This browser can't save files directly. Saved posts download as files to move into
            src/data/posts/ yourself, and deleting is done by hand.
          </p>
        )}
        {supported && status !== "connected" && (
          <button type="button" onClick={connect} className="btn btn-paper btn-sm">
            {status === "connecting" ? "Connecting…" : "Connect the src/data/posts folder"}
          </button>
        )}
        {supported && status === "connected" && (
          <p className="flex flex-wrap items-center gap-2">
            <span>Connected to “{directory?.name}”: saving and deleting write straight to disk.</span>
            <button type="button" onClick={disconnect} className="link">
              Disconnect
            </button>
          </p>
        )}
        <p className="mt-2">
          After adding a post or changing a title or tags, run <code className="font-mono">npm run og</code> to
          draw its link-preview card.
        </p>
      </div>

      {error && <p className="mb-4 rounded-xl border-2 border-line bg-tomato px-4 py-3 font-semibold text-paper">{error}</p>}

      <ul className="space-y-4">
        {blogPosts.map((post) => (
          <li key={post.id} className="sticker flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <p className="text-lg font-extrabold">{post.title}</p>
              <p className="text-sm text-ink-soft">
                {post.date} · {(post.lang ?? "en").toUpperCase()} · {post.tags.join(", ") || "no tags"} · {post.id}.json
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Link to={`/blog/${post.id}`} className="btn btn-paper btn-sm">
                View
              </Link>
              <Link to={`/blog/manage/${post.id}/edit`} className="btn btn-paper btn-sm">
                Edit
              </Link>
              <button
                type="button"
                onClick={() => handleDelete(post.id)}
                disabled={deletingId === post.id}
                className="btn btn-tomato btn-sm disabled:opacity-50"
              >
                {deletingId === post.id ? "Deleting…" : "Delete"}
              </button>
            </div>
          </li>
        ))}
        {blogPosts.length === 0 && <p className="text-ink-soft">No posts yet.</p>}
      </ul>
    </div>
  );
}
