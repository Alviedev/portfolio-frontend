import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Link } from "../../components/LocalLink";
import { blogPosts, categories as knownCategories } from "../../data/posts";
import type { BlogPost } from "../../types/post";
import { slugify, uniqueSlug } from "../../lib/slug";
import { downloadPostFile, writePostFile } from "../../lib/fileSystemAccess";
import { usePostsDirectory } from "../../lib/usePostsDirectory";
import BbcodeToolbar from "../../components/BbcodeToolbar";
import BbcodePreview from "../../components/BbcodePreview";

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

interface DraftState {
  slug: string;
  title: string;
  category: string;
  date: string;
  content: string;
}

function draftKeyFor(id: string | undefined) {
  return `blog-draft:${id ?? "new"}`;
}

function loadDraft(id: string | undefined): Partial<DraftState> | null {
  try {
    const raw = localStorage.getItem(draftKeyFor(id));
    if (raw) return JSON.parse(raw) as Partial<DraftState>;
  } catch {
    // ignore malformed draft
  }
  return null;
}

export default function PostEditor() {
  const { id } = useParams<{ id?: string }>();
  const isEditMode = Boolean(id);
  const existingPost = isEditMode ? blogPosts.find((p) => p.id === id) : undefined;
  const navigate = useNavigate();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { supported, directory, connect } = usePostsDirectory();

  const defaults: DraftState = existingPost
    ? {
        slug: existingPost.id,
        title: existingPost.title,
        category: existingPost.category,
        date: existingPost.date,
        content: existingPost.content,
      }
    : {
        slug: "",
        title: "",
        category: knownCategories[0] ?? "Personal",
        date: todayIso(),
        content: "",
      };

  // A draft only exists once the user has typed something; opening the editor never creates one.
  const [restoredDraft, setRestoredDraft] = useState(() => loadDraft(id) !== null);
  const [form, setForm] = useState<DraftState>(() => ({ ...defaults, ...loadDraft(id) }));
  const dirty = useRef(false);
  const [slugTouched, setSlugTouched] = useState(isEditMode);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [showPreview, setShowPreview] = useState(true);

  useEffect(() => {
    if (dirty.current) localStorage.setItem(draftKeyFor(id), JSON.stringify(form));
  }, [form, id]);

  if (isEditMode && !existingPost) {
    return (
      <div className="max-w-3xl mx-auto py-16 text-center">
        <h2 className="text-red-500 mb-4">Post "{id}" not found</h2>
        <Link to="/blog/manage" className="text-blue-500 hover:underline">
          Back to manager
        </Link>
      </div>
    );
  }

  function discardDraft() {
    localStorage.removeItem(draftKeyFor(id));
    dirty.current = false;
    setRestoredDraft(false);
  }

  function update<K extends keyof DraftState>(key: K, value: DraftState[K]) {
    dirty.current = true;
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "title" && !slugTouched && !isEditMode) {
        next.slug = uniqueSlug(value as string, blogPosts.map((p) => p.id));
      }
      return next;
    });
  }

  async function handleSave() {
    setError(null);
    setNotice(null);

    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }
    if (!form.content.trim()) {
      setError("Content is required.");
      return;
    }

    const finalId = isEditMode ? (id as string) : form.slug || slugify(form.title);
    if (!isEditMode && blogPosts.some((p) => p.id === finalId)) {
      setError(`A post with id "${finalId}" already exists. Change the slug.`);
      return;
    }

    const record: BlogPost = {
      id: finalId,
      title: form.title.trim(),
      category: form.category.trim() || "Uncategorized",
      date: form.date || todayIso(),
      content: form.content,
    };
    const filename = `${finalId}.json`;
    const contents = `${JSON.stringify(record, null, 2)}\n`;

    setStatus("saving");
    try {
      if (supported) {
        const dir = directory ?? (await connect());
        if (dir) {
          await writePostFile(dir, filename, contents);
          discardDraft();
          setStatus("saved");
          navigate("/blog/manage");
          return;
        }
      }
      downloadPostFile(filename, contents);
      setNotice(`Downloaded ${filename} — move it into src/data/posts/ to publish it.`);
      setStatus("idle");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save post.");
      setStatus("idle");
    }
  }

  const inputClass =
    "w-full p-2 rounded-lg border-2 border-line bg-paper text-ink placeholder:text-ink-soft/60";

  async function handleCopy() {
    const record: BlogPost = {
      id: isEditMode ? (id as string) : form.slug || slugify(form.title),
      title: form.title.trim(),
      category: form.category.trim() || "Uncategorized",
      date: form.date || todayIso(),
      content: form.content,
    };
    await navigator.clipboard.writeText(`${JSON.stringify(record, null, 2)}\n`);
    setNotice("Copied JSON to clipboard.");
  }

  return (
    <div className="max-w-4xl mx-auto py-16">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="text-4xl font-bold text-pico-header-text">
          {isEditMode ? `Edit "${form.title}"` : "New Post"}
        </h1>
        <button
          type="button"
          onClick={() => setShowPreview((v) => !v)}
          className="px-3 py-1 text-sm rounded border border-pico-text hover:bg-pico-header-text hover:text-pico-header transition-colors shrink-0"
        >
          {showPreview ? "Hide preview" : "Show preview"}
        </button>
      </div>

      {error && <div className="mb-4 p-3 rounded bg-red-100 text-red-800 text-sm">{error}</div>}
      {notice && (
        <div className="mb-4 p-3 rounded bg-emerald-100 text-emerald-900 text-sm">{notice}</div>
      )}
      {restoredDraft && (
        <div className="mb-4 p-3 rounded bg-amber-100 text-amber-900 text-sm flex items-center justify-between gap-4">
          <span>Restored an unsaved draft from this browser.</span>
          <button
            type="button"
            onClick={() => {
              discardDraft();
              setForm(defaults);
            }}
            className="underline hover:opacity-70 shrink-0"
          >
            Discard draft
          </button>
        </div>
      )}

      <div>
        <div>
          <label className="block text-sm mb-1">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            className={`${inputClass} mb-4`}
          />

          <label className="block text-sm mb-1">Slug (post URL id)</label>
          <input
            type="text"
            value={form.slug}
            disabled={isEditMode}
            onChange={(e) => {
              setSlugTouched(true);
              update("slug", slugify(e.target.value));
            }}
            className={`${inputClass} mb-4 disabled:opacity-60`}
          />

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm mb-1">Category</label>
              <input
                type="text"
                list="category-options"
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
                className={inputClass}
              />
              <datalist id="category-options">
                {knownCategories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
            <div>
              <label className="block text-sm mb-1">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <label className="block text-sm mb-1">Content (BBCode)</label>
          <BbcodeToolbar textareaRef={textareaRef} value={form.content} onChange={(v) => update("content", v)} />
          <textarea
            ref={textareaRef}
            value={form.content}
            onChange={(e) => update("content", e.target.value)}
            className={`${inputClass} font-mono text-sm min-h-[500px]`}
          />

          <div className="flex gap-2 mt-4">
            <button
              type="button"
              onClick={handleSave}
              disabled={status === "saving"}
              className="px-4 py-2 rounded bg-blue-600 text-white hover:opacity-90 disabled:opacity-50"
            >
              {status === "saving" ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 rounded bg-gray-200 text-black hover:bg-gray-300"
            >
              Copy JSON
            </button>
            <button
              type="button"
              onClick={() => {
                discardDraft();
                navigate("/blog/manage");
              }}
              className="px-4 py-2 rounded bg-gray-200 text-black hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>

        {showPreview && (
          <div className="mt-8">
            <div className="text-sm mb-1">Preview</div>
            <div className="border border-pico-text/30 bg-black/15 rounded p-4">
              <h2 className="text-2xl font-bold mb-1">{form.title || "Untitled"}</h2>
              <div className="text-sm text-pico-text mb-4">
                {form.date} | {form.category}
              </div>
              <BbcodePreview content={form.content} className="text-pico-header-text" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
