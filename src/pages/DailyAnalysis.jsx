import "./DailyAnalysis.css";
import {
  Activity,
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock3,
  Moon,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import ProgressBar from "../components/ProgressBar";
import ProgressRing from "../components/ProgressRing";
import Badge from "../components/Badge";
import SectionHeader from "../components/SectionHeader";

const signals = [
  {
    label: "Sleep",
    value: "Strong",
    score: 88,
    icon: Moon,
    detail: "7h 42m supported good recovery.",
    variant: "success",
  },
  {
    label: "Activity",
    value: "Good",
    score: 79,
    icon: Activity,
    detail: "You are close to your movement goal.",
    variant: "success",
  },
  {
    label: "Mood",
    value: "Positive",
    score: 81,
    icon: Brain,
    detail: "Your mood stayed relatively steady.",
    variant: "info",
  },
  {
    label: "Screen time",
    value: "Watch",
    score: 64,
    icon: Clock3,
    detail: "Evening usage was higher than usual.",
    variant: "warning",
  },
];

const energyLevels = [
  42,
  48,
  55,
  68,
  76,
  70,
  62,
  72,
  78,
  67,
  60,
  52,
];

function EnergyChart() {
  return (
    <div className="energy-chart">
      <div className="energy-y-axis">
        <span>High</span>
        <span>Medium</span>
        <span>Low</span>
      </div>

      <div className="energy-chart-area">
        <div className="energy-grid">
          <span />
          <span />
          <span />
        </div>

        <div className="energy-bars">
          {energyLevels.map((value, index) => (
            <div
              className="energy-bar-wrap"
              key={`${value}-${index}`}
            >
              <div
                className="energy-bar"
                style={{ height: `${value}%` }}
              />
            </div>
          ))}
        </div>

        <div className="energy-x-axis">
          <span>8 AM</span>
          <span>11 AM</span>
          <span>2 PM</span>
          <span>5 PM</span>
          <span>8 PM</span>
        </div>
      </div>
    </div>
  );
}

function SignalCard({ signal }) {
  const Icon = signal.icon;

  return (
    <article className="analysis-signal-card">
      <div className="analysis-signal-top">
        <div className="analysis-signal-icon">
          <Icon size={17} />
        </div>

        <Badge
          variant={signal.variant}
          size="small"
        >
          {signal.value}
        </Badge>
      </div>

      <div className="analysis-signal-score">
        <strong>{signal.score}</strong>
        <span>/100</span>
      </div>

      <h3>{signal.label}</h3>

      <p>{signal.detail}</p>

      <ProgressBar
        value={signal.score}
        max={100}
        variant={signal.variant}
        size="small"
      />
    </article>
  );
}

export default function DailyAnalysis() {
  return (
    <div className="daily-analysis-page">
      <PageHeader
        eyebrow="PERSONAL INSIGHTS"
        title="Daily analysis"
        description="A simple interpretation of today's wellbeing signals and patterns."
        actionLabel="View timeline"
        icon={ArrowRight}
        onAction={() => {
          window.location.href = "/timeline";
        }}
      />

      <section className="analysis-overview-grid">
        <Card className="analysis-score-card" padding="large">
          <div className="analysis-score-layout">
            <div>
              <span className="card-eyebrow">
                TODAY'S SCORE
              </span>

              <h2>Your day was balanced</h2>

              <p>
                Your strongest signals were sleep and activity.
                Your mood remained positive, while evening
                screen time is worth keeping an eye on.
              </p>

              <div className="analysis-score-trend">
                <TrendingUp size={15} />
                <strong>+6 points</strong>
                <span>vs your weekly average</span>
              </div>
            </div>

            <ProgressRing
              value={82}
              max={100}
              size="xl"
              variant="success"
              label="Today"
              unit="/100"
            />
          </div>
        </Card>

        <Card
          className="analysis-summary-card"
          title="Today's highlights"
          icon={Sparkles}
        >
          <div className="highlight-list">
            <div className="highlight-item">
              <CheckCircle2 size={17} />
              <div>
                <strong>Good sleep recovery</strong>
                <span>
                  You got enough rest for today's activity.
                </span>
              </div>
            </div>

            <div className="highlight-item">
              <CheckCircle2 size={17} />
              <div>
                <strong>Positive mood</strong>
                <span>
                  Your check-ins remained mostly positive.
                </span>
              </div>
            </div>

            <div className="highlight-item attention">
              <Clock3 size={17} />
              <div>
                <strong>Evening screen time</strong>
                <span>
                  A short digital break may help you wind down.
                </span>
              </div>
            </div>
          </div>
        </Card>
      </section>

      <section>
        <SectionHeader
          eyebrow="WELLBEING SIGNALS"
          title="What shaped your day"
          subtitle="The main signals used to create today's analysis."
        />

        <div className="analysis-signal-grid">
          {signals.map((signal) => (
            <SignalCard
              key={signal.label}
              signal={signal}
            />
          ))}
        </div>
      </section>

      <section className="analysis-chart-grid">
        <Card
          className="energy-pattern-card"
          title="Energy pattern"
          subtitle="Estimated energy levels across your day"
          icon={Activity}
        >
          <EnergyChart />
        </Card>

        <Card
          className="recommendation-card"
          title="One thing to try"
          subtitle="Based on today's signals"
          icon={Sparkles}
        >
          <div className="recommendation-icon">
            <Clock3 size={20} />
          </div>

          <h3>Create a calmer evening</h3>

          <p>
            Your screen time increased later in the day.
            Consider putting your phone away 30–45 minutes
            before bedtime.
          </p>

          <div className="recommendation-benefit">
            <span>Potential benefit</span>
            <strong>Better wind-down & recovery</strong>
          </div>

          <button
            type="button"
            className="analysis-action"
            onClick={() => {
              window.location.href = "/goals";
            }}
          >
            Make this a goal
            <ArrowRight size={15} />
          </button>
        </Card>
      </section>

      <section className="pattern-insight">
        <Card className="pattern-insight-card">
          <div className="pattern-insight-icon">
            <Brain size={19} />
          </div>

          <div className="pattern-insight-content">
            <span className="card-eyebrow">
              EARLY PATTERN
            </span>

            <h3>Your energy tends to peak around midday</h3>

            <p>
              Over recent days, your strongest activity and
              energy signals have appeared around the middle
              of the day. Scheduling demanding work or study
              during this period may fit your current rhythm.
            </p>
          </div>

          <Badge variant="insight">
            Emerging pattern
          </Badge>
        </Card>
      </section>

      <div className="analysis-disclaimer">
        <Sparkles size={13} />

        <span>
          These insights are designed to help you understand
          your habits and are not medical advice.
        </span>
      </div>
    </div>
  );
}

