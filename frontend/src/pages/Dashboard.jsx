import PageHeader from "../components/PageHeader";

import {
  Activity,
  ArrowUpRight,
  Brain,
  Clock3,
  Heart,
  Moon,
  MoreHorizontal,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

const metricData = [
  {
    title: "Activity",
    value: "7,842",
    unit: "steps",
    change: "+12%",
    trend: "up",
    icon: Activity,
    iconClass: "green",
    detail: "Goal: 8,000 steps",
    progress: 98,
  },
  {
    title: "Sleep",
    value: "7h 42m",
    unit: "last night",
    change: "+24m",
    trend: "up",
    icon: Moon,
    iconClass: "purple",
    detail: "Recommended: 7–9h",
    progress: 86,
  },
  {
    title: "Mood",
    value: "Good",
    unit: "today",
    change: "+8%",
    trend: "up",
    icon: Heart,
    iconClass: "rose",
    detail: "Based on your check-in",
    progress: 78,
  },
  {
    title: "Screen time",
    value: "4h 18m",
    unit: "today",
    change: "-32m",
    trend: "down",
    icon: Clock3,
    iconClass: "blue",
    detail: "Avg. daily: 5h 02m",
    progress: 64,
  },
];

const hourlyActivity = [
  18,
  22,
  14,
  28,
  34,
  24,
  42,
  38,
  58,
  46,
  65,
  52,
  74,
  62,
  48,
  67,
  54,
  72,
  60,
  78,
  55,
  42,
  32,
  20,
];

function MetricCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="metric-card">
      <div className="metric-card-top">
        <div className={`metric-icon ${item.iconClass}`}>
          <Icon size={18} />
        </div>

        <button
          type="button"
          className="card-more"
          aria-label={`More about ${item.title}`}
        >
          <MoreHorizontal size={18} />
        </button>
      </div>

      <div className="metric-title">{item.title}</div>

      <div className="metric-value-row">
        <strong>{item.value}</strong>
        <span>{item.unit}</span>
      </div>

      <div className="metric-change">
        {item.trend === "up" ? (
          <TrendingUp size={14} />
        ) : (
          <TrendingDown size={14} />
        )}

        <span>{item.change}</span>
        <small>vs yesterday</small>
      </div>

      <div className="metric-progress">
        <div
          className="metric-progress-fill"
          style={{ width: `${item.progress}%` }}
        />
      </div>

      <p className="metric-detail">{item.detail}</p>
    </article>
  );
}

function ActivityChart() {
  return (
    <div className="activity-chart">
      <div className="chart-y-axis">
        <span>100</span>
        <span>75</span>
        <span>50</span>
        <span>25</span>
        <span>0</span>
      </div>

      <div className="chart-area">
        <div className="chart-grid">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="chart-bars">
          {hourlyActivity.map((value, index) => (
            <div
              className="chart-bar-wrap"
              key={`${value}-${index}`}
            >
              <div
                className={`chart-bar ${
                  value >= 65 ? "highlight" : ""
                }`}
                style={{ height: `${value}%` }}
                title={`${value}% activity`}
              />
            </div>
          ))}
        </div>

        <div className="chart-x-axis">
          <span>12 AM</span>
          <span>6 AM</span>
          <span>12 PM</span>
          <span>6 PM</span>
          <span>Now</span>
        </div>
      </div>
    </div>
  );
}

function WellnessScore() {
  return (
    <article className="dashboard-card wellness-score-card">
      <div className="card-heading">
        <div>
          <span className="card-eyebrow">TODAY</span>
          <h3>Wellness score</h3>
        </div>

        <button
          type="button"
          className="card-more"
          aria-label="More wellness score options"
        >
          <MoreHorizontal size={18} />
        </button>
      </div>

      <div className="score-content">
        <div className="score-ring">
          <div className="score-ring-inner">
            <strong>82</strong>
            <span>/ 100</span>
          </div>
        </div>

        <div className="score-copy">
          <div className="score-status">
            <span className="status-dot" />
            Looking good
          </div>

          <p>
            Your overall wellbeing is stronger than your weekly
            average.
          </p>

          <div className="score-comparison">
            <TrendingUp size={14} />
            <span>+6 points</span>
            <small>this week</small>
          </div>
        </div>
      </div>

      <div className="score-breakdown">
        <div>
          <span>Sleep</span>
          <strong>88</strong>
        </div>

        <div>
          <span>Mood</span>
          <strong>81</strong>
        </div>

        <div>
          <span>Activity</span>
          <strong>79</strong>
        </div>

        <div>
          <span>Recovery</span>
          <strong>80</strong>
        </div>
      </div>
    </article>
  );
}

function DailyAnalysis() {
  return (
    <article className="dashboard-card daily-analysis-card">
      <div className="analysis-header">
        <div className="analysis-icon">
          <Sparkles size={19} />
        </div>

        <div>
          <span className="card-eyebrow">AI INSIGHT</span>
          <h3>Today's analysis</h3>
        </div>
      </div>

      <p className="analysis-summary">
        You had a balanced day with good activity and sleep. Your
        mood also stayed relatively positive throughout the day.
      </p>

      <div className="analysis-observations">
        <div className="analysis-observation">
          <span className="observation-dot positive" />

          <div>
            <strong>Strong sleep recovery</strong>
            <p>
              You got enough sleep to support today's energy levels.
            </p>
          </div>
        </div>

        <div className="analysis-observation">
          <span className="observation-dot positive" />

          <div>
            <strong>Healthy activity</strong>
            <p>
              You're close to completing your movement goal.
            </p>
          </div>
        </div>

        <div className="analysis-observation">
          <span className="observation-dot attention" />

          <div>
            <strong>
              Screen time increased this evening
            </strong>

            <p>
              A short digital break could help you wind down.
            </p>
          </div>
        </div>
      </div>

      <button type="button" className="text-link">
        View full analysis
        <ArrowUpRight size={15} />
      </button>
    </article>
  );
}

function QuickStats() {
  return (
    <article className="dashboard-card quick-stats-card">
      <div className="card-heading">
        <div>
          <span className="card-eyebrow">AT A GLANCE</span>
          <h3>Today's signals</h3>
        </div>
      </div>

      <div className="quick-stat-list">
        <div className="quick-stat">
          <div className="quick-stat-icon">
            <Heart size={16} />
          </div>

          <div>
            <span>Heart rate</span>
            <strong>
              72 <small>BPM</small>
            </strong>
          </div>

          <em>Normal</em>
        </div>

        <div className="quick-stat">
          <div className="quick-stat-icon">
            <Brain size={16} />
          </div>

          <div>
            <span>Stress level</span>
            <strong>Low</strong>
          </div>

          <em>Good</em>
        </div>

        <div className="quick-stat">
          <div className="quick-stat-icon">
            <Activity size={16} />
          </div>

          <div>
            <span>Active minutes</span>
            <strong>
              46 <small>min</small>
            </strong>
          </div>

          <em>+8 min</em>
        </div>
      </div>
    </article>
  );
}

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <PageHeader
        eyebrow="Monday, September 7"
        title="Your day at a glance"
        description="Here’s how your wellbeing is looking today."
        actionLabel="Today"
      />

      <section className="metric-grid">
        {metricData.map((item) => (
          <MetricCard
            key={item.title}
            item={item}
          />
        ))}
      </section>

      <section className="dashboard-grid dashboard-grid-main">
        <article className="dashboard-card activity-card">
          <div className="card-heading">
            <div>
              <span className="card-eyebrow">
                MOVEMENT
              </span>

              <h3>
                Activity throughout the day
              </h3>
            </div>

            <button
              type="button"
              className="select-btn"
            >
              Today
              <span>⌄</span>
            </button>
          </div>

          <ActivityChart />
        </article>

        <WellnessScore />
      </section>

      <section className="dashboard-grid dashboard-grid-bottom">
        <DailyAnalysis />
        <QuickStats />
      </section>
    </div>
  );
}