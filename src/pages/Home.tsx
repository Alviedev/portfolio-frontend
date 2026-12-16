import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { profile } from "../profiles/active";

export default function Home() {
  return (
    <div className="text-center py-20 max-w-3xl mx-auto">
      <Helmet>
        <title>{`${profile.name} | ${profile.role}`}</title>
      </Helmet>
      <h1 className="text-5xl font-bold text-pico-header-text mb-3">{profile.name}</h1>
      <p className="text-xl text-pico-header mb-6 uppercase tracking-widest">{profile.role}</p>
      <p className="text-lg text-pico-text mb-10">{profile.homeBlurb}</p>
      <Link
        to={profile.homeCta.to}
        className="bg-pico-header text-pico-header-text px-6 py-3 rounded-lg text-lg font-semibold hover:opacity-80 transition"
      >
        {profile.homeCta.label}
      </Link>
    </div>
  );
}
