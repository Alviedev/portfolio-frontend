import { Helmet } from "react-helmet-async";
import { site } from "../site";

export default function About() {
  return (
    <div className="max-w-[70ch] mx-auto py-16">
      <Helmet>
        <title>{`About | ${site.name}`}</title>
      </Helmet>
      <h1 className="text-4xl font-bold text-pico-header-text mb-8 text-center">About Me</h1>
      <div className="post-body">
        {site.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
