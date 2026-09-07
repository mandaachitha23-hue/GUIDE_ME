import { useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Sparkles } from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      return;
    }

    window.location.href = "/dashboard";
  };

  return (
    <div className="auth-shell">
      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />

      <main className="auth-container">
        <section className="auth-brand-panel">
          <div className="auth-brand">
            <div className="auth-logo">
              <Sparkles size={19} strokeWidth={2.5} />
            </div>

            <span>GuideME</span>
          </div>

          <div className="auth-brand-copy">
            <span className="eyebrow">YOUR PERSONAL WELLNESS SPACE</span>

            <h1>
              Understand yourself.
              <br />
              <span>Guide your day.</span>
            </h1>

            <p>
              A calm space to understand your mood, routines, wellbeing, and
              daily patterns.
            </p>
          </div>

          <div className="auth-mini-insight">
            <div className="auth-mini-dot" />

            <div>
              <strong>Today's wellbeing</strong>
              <span>Your journey starts with awareness.</span>
            </div>
          </div>
        </section>

        <section className="auth-form-panel">
          <div className="auth-form-wrap">
            <div className="auth-mobile-logo">
              <div className="auth-logo">
                <Sparkles size={17} strokeWidth={2.5} />
              </div>
              <span>GuideME</span>
            </div>

            <div className="auth-heading">
              <span className="eyebrow">WELCOME BACK</span>
              <h2>Sign in to GuideME</h2>
              <p>
                Continue your personal wellness journey.
              </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="auth-field">
                <label htmlFor="login-email">Email address</label>

                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                />
              </div>

              <div className="auth-field">
                <div className="auth-label-row">
                  <label htmlFor="login-password">Password</label>

                  <button
                    type="button"
                    className="forgot-password"
                    onClick={() => {
                      alert("Password recovery will be available soon.");
                    }}
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="password-input-wrap">
                  <LockKeyhole size={15} />

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword((current) => !current)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>
              </div>

              <label className="remember-row">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) =>
                    setRememberMe(event.target.checked)
                  }
                />

                <span className="custom-checkbox">
                  {rememberMe && "✓"}
                </span>

                <span>Keep me signed in</span>
              </label>

              <button
                type="submit"
                className="auth-submit-btn"
              >
                Sign in
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="auth-divider">
              <span>or</span>
            </div>

            <button
              type="button"
              className="demo-btn"
              onClick={() => {
                window.location.href = "/dashboard";
              }}
            >
              Continue with demo account
            </button>

            <p className="auth-switch">
              Don't have an account?
              <button
                type="button"
                onClick={() => {
                  window.location.href = "/onboarding";
                }}
              >
                Create your GuideME profile
              </button>
            </p>

            <p className="auth-privacy-note">
              Your wellbeing information is personal. You control your
              privacy preferences inside GuideME.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}