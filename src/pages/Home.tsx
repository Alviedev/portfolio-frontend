import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { site } from "../site";

export default function Home() {
  return (
    <div className="text-center py-20 max-w-3xl mx-auto">
      <Helmet>
        <title>{`${site.name} | ${site.role}`}</title>
      </Helmet>
      <h1 className="text-5xl font-bold text-pico-header-text mb-3">{site.name}</h1>
      <p className="text-xl text-pico-header mb-6 uppercase tracking-widest">{site.role}</p>
      <p className="text-lg text-pico-text mb-10">{site.homeBlurb}</p>
      <Link
        to={site.homeCta.to}
        className="bg-pico-header text-pico-header-text px-6 py-3 rounded-lg text-lg font-semibold hover:opacity-80 transition"
      >
        {site.homeCta.label}
      </Link>
    </div>
  );
}
