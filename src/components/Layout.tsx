import { Link } from "react-router-dom";
import PageTransition from "./PageTransition";
import { profile } from "../profiles/active";
import type { NavItem } from "../profiles/types";

const navItems: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  ...profile.nav,
  { to: "/cv", label: "CV" },
  { to: "/contact", label: "Contact" },
];

export default function Layout() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <header className="w-full bg-pico-header text-pico-header-text p-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <Link to="/" className="text-2xl font-bold tracking-widest uppercase">
            {profile.name}
          </Link>
          <nav>
            <ul className="flex flex-wrap justify-center gap-4 uppercase tracking-wider text-sm">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={
                      item.devOnly
                        ? "hover:bg-pico-header-text hover:text-pico-header transition-colors border border-dashed border-pico-header-text px-2 py-0.5 rounded"
                        : "hover:opacity-70 transition-opacity"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        <div className="container mx-auto p-6">
          <PageTransition />
        </div>
      </main>

      <footer className="w-full bg-pico-header text-pico-header-text text-center p-4 text-sm tracking-widest uppercase">
        © {new Date().getFullYear()} {profile.name}
        {profile.footerLink && (
          <div className="mt-1 text-[0.65rem] tracking-wider normal-case opacity-70">
            <a href={profile.footerLink.url} className="hover:opacity-100 hover:underline">
              {profile.footerLink.label} →
            </a>
          </div>
        )}
      </footer>
    </div>
  );
}
