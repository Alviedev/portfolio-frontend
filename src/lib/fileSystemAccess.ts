const DB_NAME = "blog-editor";
const STORE_NAME = "handles";
const DIR_HANDLE_KEY = "postsDirectory";

export function isFileSystemAccessSupported(): boolean {
  return typeof window !== "undefined" && typeof window.showDirectoryPicker === "function";
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function idbGet<T>(key: string): Promise<T | undefined> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const request = tx.objectStore(STORE_NAME).get(key);
    request.onsuccess = () => resolve(request.result as T | undefined);
    request.onerror = () => reject(request.error);
  });
}

async function idbSet(key: string, value: unknown): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbDelete(key: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/** Returns a cached directory handle if permission is still (or becomes) granted, without prompting for a new folder. */
export async function getRememberedPostsDirectory(): Promise<FileSystemDirectoryHandle | null> {
  const handle = await idbGet<FileSystemDirectoryHandle>(DIR_HANDLE_KEY);
  if (!handle) return null;

  const permission = await handle.queryPermission({ mode: "readwrite" });
  if (permission === "granted") return handle;

  const requested = await handle.requestPermission({ mode: "readwrite" });
  return requested === "granted" ? handle : null;
}

/** Prompts the user to pick the src/data/posts folder and remembers it for next time. Must be called from a user gesture. */
export async function choosePostsDirectory(): Promise<FileSystemDirectoryHandle> {
  if (!window.showDirectoryPicker) {
    throw new Error("File System Access API is not supported in this browser.");
  }
  const handle = await window.showDirectoryPicker({ id: "blog-posts", mode: "readwrite" });
  await idbSet(DIR_HANDLE_KEY, handle);
  return handle;
}

export async function forgetPostsDirectory(): Promise<void> {
  await idbDelete(DIR_HANDLE_KEY);
}

export async function writePostFile(
  directory: FileSystemDirectoryHandle,
  filename: string,
  contents: string
): Promise<void> {
  const fileHandle = await directory.getFileHandle(filename, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(contents);
  await writable.close();
}

export async function deletePostFile(directory: FileSystemDirectoryHandle, filename: string): Promise<void> {
  await directory.removeEntry(filename);
}

export function downloadPostFile(filename: string, contents: string): void {
  const blob = new Blob([contents], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
