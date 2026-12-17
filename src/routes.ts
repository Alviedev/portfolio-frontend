import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

/** The public pages. Built twice: once at the root (English) and once under /es (Spanish). */
function pages(lang: "en" | "es") {
  const at = (p: string) => (lang === "en" ? p : p ? `es/${p}` : "es");
  const id = (name: string) => `${lang}-${name}`;
  const home = lang === "en" ? index("pages/Home.tsx", { id: id("home") }) : route("es", "pages/Home.tsx", { id: id("home") });
  return [
    home,
    route(at("projects"), "pages/Projects.tsx", { id: id("projects") }),
    route(at("projects/games"), "pages/Projects.tsx", { id: id("projects-games") }),
    route(at("projects/:id"), "pages/CaseStudy.tsx", { id: id("case-study") }),
    route(at("about"), "pages/About.tsx", { id: id("about") }),
    route(at("contact"), "pages/Contact.tsx", { id: id("contact") }),
    route(at("cv"), "pages/CV.tsx", { id: id("cv") }),
    route(at("blog"), "pages/Blog.tsx", { id: id("blog") }),
    route(at("blog/:id"), "pages/SinglePost.tsx", { id: id("post") }),
  ];
}

// The blog editor only exists on the local dev server; production builds leave it out entirely.
const devOnly =
  process.env.NODE_ENV === "production"
    ? []
    : [
        route("blog/manage", "pages/blog-admin/PostManager.tsx"),
        route("blog/manage/new", "pages/blog-admin/PostEditor.tsx", { id: "post-new" }),
        route("blog/manage/:id/edit", "pages/blog-admin/PostEditor.tsx", { id: "post-edit" }),
      ];

export default [
  layout("components/Layout.tsx", [...pages("en"), ...pages("es"), ...devOnly, route("*", "pages/NotFound.tsx")]),
] satisfies RouteConfig;
