import { lazy, Suspense, type ReactNode } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Blog from "./pages/Blog";
import SinglePost from "./pages/SinglePost";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import CV from "./pages/CV";

// Only reference the blog editor in dev, so production builds don't emit its chunks at all.
const PostManager = import.meta.env.DEV
  ? lazy(() => import("./pages/blog-admin/PostManager"))
  : () => null;
const PostEditor = import.meta.env.DEV
  ? lazy(() => import("./pages/blog-admin/PostEditor"))
  : () => null;

function lazyPage(element: ReactNode) {
  return <Suspense fallback={null}>{element}</Suspense>;
}

export default function App() {
  return (
    <div className="bg-pico-bg text-pico-text font-mono">
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="projects" element={<Projects />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:id" element={<SinglePost />} />
            <Route path="contact" element={<Contact />} />
            <Route path="cv" element={<CV />} />
            {import.meta.env.DEV && (
              <>
                <Route path="blog/manage" element={lazyPage(<PostManager />)} />
                <Route path="blog/manage/new" element={lazyPage(<PostEditor />)} />
                <Route path="blog/manage/:id/edit" element={lazyPage(<PostEditor />)} />
              </>
            )}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
}
