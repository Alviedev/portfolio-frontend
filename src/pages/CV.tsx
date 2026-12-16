import { Helmet } from "react-helmet-async";
import cvUrl from "../assets/cv_Alvaro.pdf";
import { profile } from "../profiles/active";

export default function CV() {
  return (
    <div className="text-center py-16">
      <Helmet>
        <title>{`CV | ${profile.name}`}</title>
      </Helmet>
      <h1 className="text-4xl font-bold text-pico-header-text mb-4">My CV</h1>
      <p className="text-lg text-pico-text mb-6">Click to download.</p>
      <a
        href={cvUrl}
        download="Alvaro_Santana_CV.pdf"
        className="bg-pico-header text-pico-header-text px-6 py-3 rounded-lg font-semibold hover:opacity-80 transition"
      >
        Download CV
      </a>

      <iframe
        src={cvUrl}
        className="mt-8 mx-auto w-full max-w-4xl"
        style={{ height: "90vh" }}
        title="Alvaro Santana CV"
      />
    </div>
  );
}
