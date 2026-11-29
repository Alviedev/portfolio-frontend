import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Blog from "./pages/Blog";
import SinglePost from "./pages/SinglePost";
import Contact from "./pages/Contact";
import CV from "./pages/CV";
import { Scene } from "./pages/Scene";

const PostManager = lazy(() => import("./pages/blog-admin/PostManager"));
const PostEditor = lazy(() => import("./pages/blog-admin/PostEditor"));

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
            <Route path="scene" element={<Scene />} />
            {import.meta.env.DEV && (
              <Route
                path="blog/manage"
                element={
                  <Suspense fallback={null}>
                    <PostManager />
                  </Suspense>
                }
              />
            )}
            {import.meta.env.DEV && (
              <Route
                path="blog/manage/new"
                element={
                  <Suspense fallback={null}>
                    <PostEditor />
                  </Suspense>
                }
              />
            )}
            {import.meta.env.DEV && (
              <Route
                path="blog/manage/:id/edit"
                element={
                  <Suspense fallback={null}>
                    <PostEditor />
                  </Suspense>
                }
              />
            )}
          </Route>
        </Routes>
      </Router>
    </div>
  );
}
