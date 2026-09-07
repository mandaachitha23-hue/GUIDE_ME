import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Moon,
  Sparkles,
  Activity,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Understand your day",
    text: "See your activity, sleep, mood, screen time, and other wellness signals in one place.",
  },
  {
    icon: Sparkles,
    title: "Personalized insights",
    text: "Turn your daily patterns into simple, meaningful observations about your wellbeing.",
  },
  {
    icon: Heart,
    title: "Build healthier habits",
    text: "Set goals, track progress, and make small changes that support how you want to feel.",
  },
];

function Logo() {
  return (
    <Link to="/" className="welcome-logo">
      <span className="welcome-logo-mark">
        <Sparkles size={17} strokeWidth={2.5} />
      </span>
      <span>GuideME</span>
    </Link>
  );
}

export default function Welcome() {
  return (
    <div className="welcome-page">
      <header className="welcome-header">
        <Logo />

        <div className="welcome-header-actions">
          <span className="welcome-existing">Already have an account?</span>

          <Link to="/login" className="welcome-login">
            Log in
          </Link>
        </div>
      </header>

      <main>
        <section className="welcome-hero">
          <div className="hero-copy">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>Your personal wellbeing guide</span>
            </div>

            <h1>
              Understand yourself.
              <span>Live better.</span>
            </h1>

            <p className="hero-description">
              GuideME brings your everyday wellbeing into one calm,
              personalized space — helping you understand your patterns,
              reflect on your day, and build healthier habits.
            </p>

            <div className="hero-actions">
              <Link to="/signup" className="primary-hero-button">
                Get started
                <ArrowRight size={17} />
              </Link>

              <Link to="/login" className="secondary-hero-button">
                I already have an account
              </Link>
            </div>

            <div className="hero-trust">
              <div className="trust-item">
                <CheckCircle2 size={16} />
                <span>Personalized experience</span>
              </div>

              <div className="trust-item">
                <ShieldCheck size={16} />
                <span>Privacy-focused</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow visual-glow-one" />
            <div className="visual-glow visual-glow-two" />

            <div className="wellness-card-main">
              <div className="visual-card-top">
                <div>
                  <span className="visual-eyebrow">TODAY</span>
                  <h3>Your wellbeing</h3>
                </div>

                <div className="visual-sparkle">
                  <Sparkles size={16} />
                </div>
              </div>

              <div className="score-section">
                <div className="score-ring">
                  <div className="score-inner">
                    <strong>82</strong>
                    <span>/ 100</span>
                  </div>
                </div>

                <div className="score-copy">
                  <span className="score-label">Wellness score</span>
                  <strong>You're doing well</strong>
                  <p>Keep your current rhythm going.</p>
                </div>
              </div>

              <div className="visual-metrics">
                <div className="visual-metric">
                  <div className="metric-icon activity-icon">
                    <Activity size={15} />
                  </div>
                  <div>
                    <span>Activity</span>
                    <strong>7,842 steps</strong>
                  </div>
                </div>

                <div className="visual-metric">
                  <div className="metric-icon sleep-icon">
                    <Moon size={15} />
                  </div>
                  <div>
                    <span>Sleep</span>
                    <strong>7h 42m</strong>
                  </div>
                </div>

                <div className="visual-metric">
                  <div className="metric-icon mood-icon">
                    <Heart size={15} />
                  </div>
                  <div>
                    <span>Mood</span>
                    <strong>Good</strong>
                  </div>
                </div>
              </div>

              <div className="analysis-preview">
                <div className="analysis-preview-icon">
                  <Sparkles size={14} />
                </div>

                <div>
                  <span>Daily insight</span>
                  <p>
                    Your energy was strongest during the afternoon.
                  </p>
                </div>

                <ArrowRight size={14} />
              </div>
            </div>

            <div className="floating-card floating-card-top">
              <div className="floating-icon">
                <Heart size={15} />
              </div>
              <div>
                <span>Today's mood</span>
                <strong>Feeling good</strong>
              </div>
            </div>

            <div className="floating-card floating-card-bottom">
              <div className="floating-icon">
                <Moon size={15} />
              </div>
              <div>
                <span>Sleep quality</span>
                <strong>Great recovery</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="welcome-features">
          <div className="features-heading">
            <span className="section-eyebrow">A CLEARER VIEW OF YOU</span>

            <h2>
              Your wellbeing,
              <br />
              all in one place.
            </h2>

            <p>
              GuideME helps you connect the small things you do every day
              with how you feel and function.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="feature-card" key={feature.title}>
                  <div className="feature-icon">
                    <Icon size={19} strokeWidth={2} />
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.text}</p>

                  <div className="feature-arrow">
                    <ArrowRight size={15} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="welcome-cta">
          <div>
            <span className="section-eyebrow">START YOUR JOURNEY</span>

            <h2>
              Get to know yourself
              <br />
              a little better.
            </h2>

            <p>
              Start with a short wellbeing and personality check-in,
              then let GuideME help you understand your patterns.
            </p>
          </div>

          <Link to="/signup" className="cta-button">
            Create your account
            <ArrowRight size={17} />
          </Link>
        </section>
      </main>

      <footer className="welcome-footer">
        <Logo />

        <div className="footer-note">
          <ShieldCheck size={14} />
          <span>Your wellbeing journey stays personal.</span>
        </div>
      </footer>
    </div>
  );
}