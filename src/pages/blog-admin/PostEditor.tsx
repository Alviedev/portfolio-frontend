import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Link } from "../../components/LocalLink";
import { allTags, blogPosts } from "../../data/posts";
import type { BlogPost, PostLang } from "../../types/post";
import { slugify, uniqueSlug } from "../../lib/slug";
import { normalizeBbcode, postSummary } from "../../lib/bbcode";
import { formatPostDate, readingMinutes } from "../../lib/postMeta";
import { downloadPostFile, writePostFile } from "../../lib/fileSystemAccess";
import { usePostsDirectory } from "../../lib/usePostsDirectory";
import BbcodeToolbar from "../../components/BbcodeToolbar";
import BbcodePreview from "../../components/BbcodePreview";
import { PostTags } from "../../components/PostMeta";

/** Today on this computer's calendar (toISOString would give the UTC date, a day ahead in the evening). */
function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

interface DraftState {
  slug: string;
  title: string;
  date: string;
  /** Comma-separated while editing. */
  tags: string;
  lang: PostLang;
  summary: string;
  content: string;
}

const draftKeyFor = (id: string | undefined) => `blog-draft:${id ?? "new"}`;

function loadDraft(id: string | undefined): Partial<DraftState> | null {
  try {
    const raw = localStorage.getItem(draftKeyFor(id));
    if (raw) return JSON.parse(raw) as Partial<DraftState>;
  } catch {
    // ignore a malformed draft
  }
  return null;
}

const parseTags = (s: string) =>
  [...new Set(s.split(",").map((t) => t.trim()).filter(Boolean))];

/** Ids of posts that existed when the dev server started; a new post must not reuse one. */
const existingIds = blogPosts.map((p) => p.id);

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
        date: existingPost.date,
        tags: existingPost.tags.join(", "),
        lang: existingPost.lang ?? "en",
        summary: existingPost.summary ?? "",
        content: existingPost.content,
      }
    : { slug: "", title: "", date: todayIso(), tags: "", lang: "en", summary: "", content: "" };

  // A draft only exists once something has been typed; opening the editor never creates one.
  const [restoredDraft, setRestoredDraft] = useState(() => loadDraft(id) !== null);
  const [form, setForm] = useState<DraftState>(() => ({ ...defaults, ...loadDraft(id) }));
  const dirty = useRef(false);
  const [slugTouched, setSlugTouched] = useState(isEditMode);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (dirty.current) localStorage.setItem(draftKeyFor(id), JSON.stringify(form));
  }, [form, id]);

  if (isEditMode && !existingPost) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="mb-4 text-3xl font-extrabold">Post “{id}” not found</h1>
        <Link to="/blog/manage" className="link">
          Back to posts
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
      if (key === "title" && !slugTouched && !isEditMode) next.slug = uniqueSlug(value as string, existingIds);
      return next;
    });
  }

  function buildRecord(): BlogPost {
    const record: BlogPost = {
      id: isEditMode ? (id as string) : form.slug || slugify(form.title),
      title: form.title.trim(),
      date: form.date || todayIso(),
      tags: parseTags(form.tags),
      lang: form.lang,
      content: normalizeBbcode(form.content),
    };
    if (form.summary.trim()) record.summary = form.summary.trim();
    return record;
  }

  async function handleSave() {
    setError(null);
    setNotice(null);
    if (!form.title.trim()) return setError("The post needs a title.");
    if (!form.content.trim()) return setError("The post is empty.");

    const record = buildRecord();
    if (!isEditMode && existingIds.includes(record.id)) {
      return setError(`A post called “${record.id}” already exists. Change the slug.`);
    }
    const filename = `${record.id}.json`;
    const contents = `${JSON.stringify(record, null, 2)}\n`;
    const titleChanged = existingPost?.title !== record.title || existingPost?.tags.join() !== record.tags.join();
    const cardReminder = titleChanged ? " Then run `npm run og` to draw its link-preview card." : "";

    setSaving(true);
    try {
      if (supported) {
        const dir = directory ?? (await connect());
        if (dir) {
          await writePostFile(dir, filename, contents);
          discardDraft();
          if (cardReminder) window.alert(`Saved ${filename}.${cardReminder}`);
          navigate("/blog/manage");
          return;
        }
      }
      downloadPostFile(filename, contents);
      setNotice(`Downloaded ${filename}: move it into src/data/posts/ to publish it.${cardReminder}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save the post.");
    } finally {
      setSaving(false);
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(`${JSON.stringify(buildRecord(), null, 2)}\n`);
    setNotice("Copied the post's JSON.");
  }

  const input = "w-full rounded-xl border-2 border-line bg-paper px-3 py-2 text-ink placeholder:text-ink-soft/70";
  const label = "mb-1 block text-sm font-bold";
  const preview = buildRecord();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/blog/manage" className="link text-sm">
            ← All posts
          </Link>
          <h1 className="mt-2 text-4xl font-extrabold">{isEditMode ? "Edit post" : "New post"}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handleSave} disabled={saving} className="btn btn-cobalt disabled:opacity-50">
            {saving ? "Saving…" : "Save"}
          </button>
          <button type="button" onClick={handleCopy} className="btn btn-paper">
            Copy JSON
          </button>
          <button
            type="button"
            onClick={() => {
              discardDraft();
              navigate("/blog/manage");
            }}
            className="btn btn-paper"
          >
            Cancel
          </button>
        </div>
      </div>

      {error && <p className="mb-4 rounded-xl border-2 border-line bg-tomato px-4 py-3 font-semibold text-paper">{error}</p>}
      {notice && <p className="on-fill mb-4 rounded-xl border-2 border-line bg-leaf px-4 py-3 font-semibold text-paper">{notice}</p>}
      {restoredDraft && (
        <div className="on-fill mb-4 flex items-center justify-between gap-4 rounded-xl border-2 border-line bg-sun px-4 py-3 font-semibold text-ink">
          <span>Picked up an unsaved draft from this browser.</span>
          <button
            type="button"
            onClick={() => {
              discardDraft();
              setForm(defaults);
            }}
            className="underline"
          >
            Throw it away
          </button>
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Writing */}
        <div className="space-y-4">
          <div>
            <label htmlFor="post-title" className={label}>Title</label>
            <input id="post-title" type="text" value={form.title} onChange={(e) => update("title", e.target.value)} className={`${input} text-lg font-bold`} />
          </div>

          <div className="grid gap-4 sm:grid-cols-[1fr_10rem_8rem]">
            <div>
              <label htmlFor="post-slug" className={label}>URL: /blog/…</label>
              <input
                id="post-slug"
                type="text"
                value={form.slug}
                disabled={isEditMode}
                onChange={(e) => {
                  setSlugTouched(true);
                  update("slug", slugify(e.target.value));
                }}
                className={`${input} font-mono text-sm disabled:opacity-60`}
              />
            </div>
            <div>
              <label htmlFor="post-date" className={label}>Date</label>
              <input id="post-date" type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className={input} />
            </div>
            <div>
              <label htmlFor="post-lang" className={label}>Written in</label>
              <select id="post-lang" value={form.lang} onChange={(e) => update("lang", e.target.value as PostLang)} className={input}>
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="post-tags" className={label}>Tags, separated by commas</label>
            <input
              id="post-tags"
              type="text"
              list="tag-options"
              value={form.tags}
              placeholder="Kamen Rider, Tokusatsu"
              onChange={(e) => update("tags", e.target.value)}
              className={input}
            />
            {allTags.length > 0 && (
              <p className="mt-1.5 flex flex-wrap gap-1.5 text-sm text-ink-soft">
                Used before:
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="chip hover:bg-sand"
                    onClick={() => update("tags", parseTags(`${form.tags},${tag}`).join(", "))}
                  >
                    + {tag}
                  </button>
                ))}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="post-summary" className={label}>
              Summary <span className="font-normal text-ink-soft">(optional: for the blog list and link previews; otherwise the opening lines are used)</span>
            </label>
            <textarea
              id="post-summary"
              value={form.summary}
              rows={2}
              maxLength={300}
              onChange={(e) => update("summary", e.target.value)}
              className={input}
            />
          </div>

          <div>
            <label htmlFor="post-content" className={label}>Post</label>
            <BbcodeToolbar textareaRef={textareaRef} value={form.content} onChange={(v) => update("content", v)} />
            <textarea
              id="post-content"
              ref={textareaRef}
              value={form.content}
              onChange={(e) => update("content", e.target.value)}
              className={`${input} min-h-[60vh] font-mono text-sm leading-relaxed`}
            />
            <p className="mt-1.5 text-sm text-ink-soft">
              {readingMinutes(form.content)} min read. Saving tidies spacing and indentation.
            </p>
          </div>
        </div>

        {/* Preview, laid out like the real post page */}
        <aside aria-label="Preview" className="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto">
          <p className="hand mb-2 text-2xl text-tomato">Preview</p>
          <div className="sticker p-6 sm:p-8">
            <p className="text-sm font-semibold text-ink-soft">{formatPostDate(preview.date)} · {readingMinutes(preview.content)} min read</p>
            <h2 lang={preview.lang} className="mt-2 text-4xl font-extrabold leading-tight">{preview.title || "Untitled"}</h2>
            <PostTags tags={preview.tags} className="mt-4" />
            <p className="mt-4 rounded-xl border-2 border-dashed border-ink/40 px-3 py-2 text-sm text-ink-soft">
              <span className="font-bold">In the list and previews: </span>
              {postSummary(preview, 200) || "…"}
            </p>
            <div lang={preview.lang} className="mt-8">
              <BbcodePreview content={preview.content} className="post-body" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
