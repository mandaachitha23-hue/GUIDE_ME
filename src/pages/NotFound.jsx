import { Link } from "react-router-dom";
import { ArrowLeft, Home, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-decoration decoration-one" />
      <div className="not-found-decoration decoration-two" />

      <div className="not-found-content">
        <Link to="/" className="not-found-logo">
          <span className="not-found-logo-mark">
            <Sparkles size={16} strokeWidth={2.5} />
          </span>
          <span>GuideME</span>
        </Link>

        <div className="not-found-number">404</div>

        <div className="not-found-icon">
          <Sparkles size={20} />
        </div>

        <span className="not-found-eyebrow">PAGE NOT FOUND</span>

        <h1>
          Looks like this
          <span>path got lost.</span>
        </h1>

        <p>
          The page you're looking for doesn't seem to exist. Let's get
          you back to your wellbeing space.
        </p>

        <div className="not-found-actions">
          <Link to="/dashboard" className="not-found-primary">
            <Home size={16} />
            Go to dashboard
          </Link>

          <Link to="/" className="not-found-secondary">
            <ArrowLeft size={16} />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}