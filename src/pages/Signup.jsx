import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  User,
  Sparkles,
} from "lucide-react";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!form.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (form.password.length < 6) {
      setError("Your password should contain at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (!form.agree) {
      setError("Please agree to continue.");
      return;
    }

    window.location.href = "/onboarding";
  };

  return (
    <div className="auth-shell signup-shell">
      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />

      <main className="auth-container signup-container">
        <section className="auth-brand-panel">
          <div className="auth-brand">
            <div className="auth-logo">
              <Sparkles size={19} strokeWidth={2.5} />
            </div>

            <span>GuideME</span>
          </div>

          <div className="auth-brand-copy">
            <span className="eyebrow">START YOUR WELLNESS JOURNEY</span>

            <h1>
              Your wellbeing,
              <br />
              <span>starts with you.</span>
            </h1>

            <p>
              Create your personal space, answer a few questions, and let
              GuideME help you understand your everyday wellbeing.
            </p>

            <div className="signup-steps">
              <div className="signup-step active">
                <span>1</span>
                <div>
                  <strong>Create your account</strong>
                  <small>Set up your personal space</small>
                </div>
              </div>

              <div className="signup-step">
                <span>2</span>
                <div>
                  <strong>Tell us about yourself</strong>
                  <small>A short wellbeing check-in</small>
                </div>
              </div>

              <div className="signup-step">
                <span>3</span>
                <div>
                  <strong>Explore your dashboard</strong>
                  <small>See your personal insights</small>
                </div>
              </div>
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
              <span className="eyebrow">CREATE ACCOUNT</span>

              <h2>Create your GuideME profile</h2>

              <p>
                It only takes a moment to get started.
              </p>
            </div>

            <form className="auth-form signup-form" onSubmit={handleSubmit}>
              <div className="auth-field">
                <label htmlFor="signup-name">Your name</label>

                <div className="signup-input-wrap">
                  <User size={15} />

                  <input
                    id="signup-name"
                    type="text"
                    placeholder="What should we call you?"
                    value={form.name}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                    autoComplete="name"
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="signup-email">Email address</label>

                <div className="signup-input-wrap">
                  <Mail size={15} />

                  <input
                    id="signup-email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(event) =>
                      updateField("email", event.target.value)
                    }
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="signup-password">Password</label>

                <div className="password-input-wrap">
                  <LockKeyhole size={15} />

                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={form.password}
                    onChange={(event) =>
                      updateField("password", event.target.value)
                    }
                    autoComplete="new-password"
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

              <div className="auth-field">
                <label htmlFor="signup-confirm-password">
                  Confirm password
                </label>

                <div className="password-input-wrap">
                  <LockKeyhole size={15} />

                  <input
                    id="signup-confirm-password"
                    type={
                      showConfirmPassword ? "text" : "password"
                    }
                    placeholder="Enter your password again"
                    value={form.confirmPassword}
                    onChange={(event) =>
                      updateField(
                        "confirmPassword",
                        event.target.value
                      )
                    }
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword((current) => !current)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>
              </div>

              <label className="signup-agreement">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={(event) =>
                    updateField("agree", event.target.checked)
                  }
                />

                <span className="signup-checkbox">
                  {form.agree && "✓"}
                </span>

                <span>
                  I understand that GuideME is a personal wellness tool and
                  agree to continue.
                </span>
              </label>

              {error && (
                <div className="signup-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="auth-submit-btn"
              >
                Continue to setup
                <ArrowRight size={16} />
              </button>
            </form>

            <p className="auth-switch">
              Already have an account?
              <button
                type="button"
                onClick={() => {
                  window.location.href = "/login";
                }}
              >
                Sign in
              </button>
            </p>

            <p className="auth-privacy-note">
              You can change your privacy and personalization preferences
              later from Safety & Privacy.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}