import { Helmet } from "react-helmet-async";
import { profile } from "../profiles/active";

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto text-center py-16">
      <Helmet>
        <title>{`Contact | ${profile.name}`}</title>
      </Helmet>
      <h1 className="text-4xl font-bold text-pico-header-text mb-3">Contact Me</h1>
      <p className="text-lg text-pico-text mb-8">Find me on these platforms:</p>
      <ul className="flex justify-center flex-wrap gap-6">
        {profile.contactLinks.map(({ label, url, icon: Icon }) => (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex flex-col items-center gap-2 text-pico-text hover:text-pico-header-text transition-colors"
            >
              <Icon className="text-4xl" />
              <span className="text-sm">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
