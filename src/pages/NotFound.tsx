import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <Helmet>
        <title>Page not found</title>
      </Helmet>
      <h1 className="text-4xl font-bold text-pico-header-text mb-4">404</h1>
      <p className="text-lg text-pico-text mb-8">There's nothing at this address.</p>
      <Link to="/" className="text-[#29adff] hover:underline">
        ← Back home
      </Link>
    </div>
  );
}
