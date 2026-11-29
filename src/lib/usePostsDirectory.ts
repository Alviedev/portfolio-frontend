import { useCallback, useEffect, useState } from "react";
import {
  choosePostsDirectory,
  forgetPostsDirectory,
  getRememberedPostsDirectory,
  isFileSystemAccessSupported,
} from "./fileSystemAccess";

export type PostsDirectoryStatus = "unsupported" | "disconnected" | "connected" | "connecting";

export function usePostsDirectory() {
  const supported = isFileSystemAccessSupported();
  const [directory, setDirectory] = useState<FileSystemDirectoryHandle | null>(null);
  const [status, setStatus] = useState<PostsDirectoryStatus>(supported ? "disconnected" : "unsupported");

  useEffect(() => {
    if (!supported) return;
    getRememberedPostsDirectory().then((handle) => {
      if (handle) {
        setDirectory(handle);
        setStatus("connected");
      }
    });
  }, [supported]);

  const connect = useCallback(async () => {
    setStatus("connecting");
    try {
      const handle = await choosePostsDirectory();
      setDirectory(handle);
      setStatus("connected");
      return handle;
    } catch {
      setStatus("disconnected");
      return null;
    }
  }, []);

  const disconnect = useCallback(async () => {
    await forgetPostsDirectory();
    setDirectory(null);
    setStatus("disconnected");
  }, []);

  return { supported, directory, status, connect, disconnect };
}
