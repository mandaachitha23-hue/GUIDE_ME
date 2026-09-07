import "./Wellness.css";
import {
  Activity,
  ArrowUpRight,
  Brain,
  Heart,
  Moon,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import ProgressBar from "../components/ProgressBar";
import ProgressRing from "../components/ProgressRing";
import StatCard from "../components/StatCard";
import SectionHeader from "../components/SectionHeader";

const wellnessMetrics = [
  {
    label: "Sleep",
    value: 88,
    status: "Strong",
    icon: Moon,
    description: "7h 42m last night",
    variant: "insight",
  },
  {
    label: "Activity",
    value: 79,
    status: "Good",
    icon: Activity,
    description: "7,842 steps today",
    variant: "success",
  },
  {
    label: "Heart health",
    value: 84,
    status: "Healthy",
    icon: Heart,
    description: "72 BPM resting",
    variant: "success",
  },
  {
    label: "Recovery",
    value: 80,
    status: "Good",
    icon: Sparkles,
    description: "Recovery is on track",
    variant: "info",
  },
];

const weeklyScores = [74, 78, 76, 81, 79, 84, 82];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function WeeklyChart() {
  return (
    <div className="wellness-week-chart">
      <div className="wellness-chart-y">
        <span>100</span>
        <span>75</span>
        <span>50</span>
        <span>25</span>
        <span>0</span>
      </div>

      <div className="wellness-chart-area">
        <div className="wellness-chart-grid">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="wellness-chart-bars">
          {weeklyScores.map((score, index) => (
            <div
              className="wellness-bar-column"
              key={weekDays[index]}
            >
              <div
                className={`wellness-bar ${
                  index === weeklyScores.length - 1
                    ? "current"
                    : ""
                }`}
                style={{ height: `${score}%` }}
                title={`${weekDays[index]}: ${score}`}
              >
                <span>{score}</span>
              </div>

              <small>{weekDays[index]}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WellnessMetric({ metric }) {
  const Icon = metric.icon;

  return (
    <article className="wellness-metric-card">
      <div className="wellness-metric-top">
        <div className="wellness-metric-icon">
          <Icon size={18} />
        </div>

        <span className={`wellness-status ${metric.variant}`}>
          {metric.status}
        </span>
      </div>

      <div className="wellness-metric-value">
        <strong>{metric.value}</strong>
        <span>/100</span>
      </div>

      <h3>{metric.label}</h3>

      <p>{metric.description}</p>

      <ProgressBar
        value={metric.value}
        max={100}
        variant={metric.variant}
        size="small"
      />
    </article>
  );
}

export default function Wellness() {
  return (
    <div className="wellness-page">
      <PageHeader
        eyebrow="WELLNESS OVERVIEW"
        title="Your wellness"
        description="A simple view of the signals shaping your overall wellbeing."
        actionLabel="View analysis"
        icon={ArrowUpRight}
        onAction={() => {
          window.location.href = "/analysis";
        }}
      />

      <section className="wellness-hero-grid">
        <Card
          className="wellness-overall-card"
          padding="large"
        >
          <div className="wellness-overall-content">
            <div>
              <span className="card-eyebrow">
                OVERALL WELLNESS
              </span>

              <h2>You're doing well</h2>

              <p>
                Your wellness has remained steady this week,
                with especially strong sleep and recovery.
              </p>

              <div className="wellness-trend">
                <TrendingUp size={15} />
                <strong>+6 points</strong>
                <span>from last week</span>
              </div>
            </div>

            <ProgressRing
              value={82}
              max={100}
              size="xl"
              variant="success"
              label="Score"
              unit="/100"
            />
          </div>

          <div className="wellness-mini-stats">
            <div>
              <span>Best area</span>
              <strong>Sleep</strong>
            </div>

            <div>
              <span>Needs attention</span>
              <strong>Activity</strong>
            </div>

            <div>
              <span>Weekly average</span>
              <strong>79</strong>
            </div>
          </div>
        </Card>

        <Card
          className="recovery-card"
          title="Recovery"
          subtitle="How ready you are for today"
          icon={Sparkles}
        >
          <div className="recovery-score">
            <strong>80</strong>
            <span>/100</span>
          </div>

          <ProgressBar
            value={80}
            max={100}
            variant="success"
            size="medium"
          />

          <div className="recovery-row">
            <span>Sleep quality</span>
            <strong>88%</strong>
          </div>

          <div className="recovery-row">
            <span>Activity load</span>
            <strong>76%</strong>
          </div>

          <div className="recovery-row">
            <span>Stress balance</span>
            <strong>82%</strong>
          </div>

          <p className="recovery-tip">
            Your body appears ready for a normal day.
            Keep your evening routine consistent.
          </p>
        </Card>
      </section>

      <section>
        <SectionHeader
          eyebrow="WELLNESS SIGNALS"
          title="What is shaping your score"
          subtitle="Your main wellbeing areas and their current status."
        />

        <div className="wellness-metric-grid">
          {wellnessMetrics.map((metric) => (
            <WellnessMetric
              key={metric.label}
              metric={metric}
            />
          ))}
        </div>
      </section>

      <section className="wellness-content-grid">
        <Card
          className="weekly-wellness-card"
          title="Weekly wellness score"
          subtitle="Your overall score over the last seven days"
          icon={TrendingUp}
        >
          <WeeklyChart />
        </Card>

        <Card
          className="stress-card"
          title="Stress & calm"
          subtitle="Today's balance"
          icon={Brain}
        >
          <div className="stress-main">
            <div className="stress-circle">
              <strong>Low</strong>
              <span>stress</span>
            </div>

            <div className="stress-copy">
              <div>
                <span>Calm periods</span>
                <strong>5h 18m</strong>
              </div>

              <div>
                <span>High-stress periods</span>
                <strong>42m</strong>
              </div>
            </div>
          </div>

          <div className="stress-progress">
            <div className="stress-progress-track">
              <div
                className="stress-progress-fill"
                style={{ width: "24%" }}
              />
            </div>

            <div className="stress-progress-labels">
              <span>Low</span>
              <span>Balanced</span>
              <span>High</span>
            </div>
          </div>
        </Card>
      </section>

      <section className="wellness-bottom-grid">
        <StatCard
          title="Resting heart rate"
          value="72"
          unit="BPM"
          icon={Heart}
          trend="+2"
          trendLabel="from yesterday"
          description="Within your usual range."
          variant="success"
        />

        <StatCard
          title="Active minutes"
          value="46"
          unit="min"
          icon={Activity}
          trend="+8"
          trendLabel="from yesterday"
          description="You're close to your daily movement goal."
          variant="success"
        />

        <Card
          className="wellness-tip-card"
          padding="medium"
        >
          <div className="tip-icon">
            <Sparkles size={18} />
          </div>

          <span className="card-eyebrow">
            PERSONALIZED TIP
          </span>

          <h3>Protect your evening wind-down</h3>

          <p>
            Your activity and sleep are both trending well.
            Reducing screen time before bed may help preserve
            your recovery score.
          </p>

          <button
            type="button"
            className="text-link"
            onClick={() => {
              window.location.href = "/analysis";
            }}
          >
            See why this matters
            <ArrowUpRight size={15} />
          </button>
        </Card>
      </section>
    </div>
  );
}

