import React, { useState } from "react";
import "./Reports.css";

import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Download,
  FileText,
  Heart,
  Moon,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Badge from "../components/Badge";
import StatCard from "../components/StatCard";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";

import "./Reports.css";

const reportPeriods = [
  {
    id: "weekly",
    label: "Weekly",
    title: "Your week in review",
    date: "September 1 – September 7",
  },
  {
    id: "monthly",
    label: "Monthly",
    title: "Your month in review",
    date: "August 2026",
  },
];

const reportData = {
  weekly: {
    score: 82,
    change: "+6",
    sleep: "7h 38m",
    activity: "7,410",
    mood: "Good",
    screen: "4h 32m",
  },
  monthly: {
    score: 79,
    change: "+4",
    sleep: "7h 31m",
    activity: "7,120",
    mood: "Good",
    screen: "4h 48m",
  },
};

const chartValues = [71, 74, 77, 75, 80, 84, 82];

function ReportChart() {
  return (
    <div className="report-chart">
      <div className="report-chart-y">
        <span>100</span>
        <span>75</span>
        <span>50</span>
        <span>25</span>
        <span>0</span>
      </div>

      <div className="report-chart-area">
        <div className="report-chart-grid">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="report-chart-bars">
          {chartValues.map((value, index) => (
            <div
              className="report-chart-column"
              key={`${value}-${index}`}
            >
              <div
                className={
                  index === chartValues.length - 1
                    ? "report-chart-bar current"
                    : "report-chart-bar"
                }
                style={{ height: `${value}%` }}
              >
                <span>{value}</span>
              </div>

              <small>
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
              </small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportInsight({
  icon: Icon,
  title,
  description,
  variant = "success",
}) {
  return (
    <div className="report-insight">
      <div className={`report-insight-icon ${variant}`}>
        <Icon size={16} />
      </div>

      <div>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function Reports() {
  const [period, setPeriod] = useState("weekly");
  const [generated, setGenerated] = useState(false);

  const data = reportData[period];
  const selectedPeriod = reportPeriods.find(
    (item) => item.id === period
  );

  const generateReport = () => {
    setGenerated(true);

    window.setTimeout(() => {
      setGenerated(false);
    }, 2500);
  };

  return (
    <div className="reports-page">
      <PageHeader
        eyebrow="REPORTS"
        title="Wellness reports"
        description="Review your wellbeing trends and the patterns that have emerged over time."
        actionLabel={
          generated ? "Generated" : "Generate report"
        }
        icon={generated ? CheckCircle2 : Download}
        onAction={generateReport}
      />

      <section className="reports-period-selector">
        {reportPeriods.map((item) => (
          <button
            type="button"
            key={item.id}
            className={
              period === item.id
                ? "report-period active"
                : "report-period"
            }
            onClick={() => setPeriod(item.id)}
          >
            {item.label}
          </button>
        ))}
      </section>

      <section className="report-summary-card">
        <div className="report-summary-main">
          <div>
            <span className="card-eyebrow">
              {selectedPeriod.label.toUpperCase()} SUMMARY
            </span>

            <h2>{selectedPeriod.title}</h2>

            <p>{selectedPeriod.date}</p>
          </div>

          <div className="report-summary-score">
            <strong>{data.score}</strong>
            <span>/100</span>

            <div>
              <TrendingUp size={13} />
              {data.change} points
            </div>
          </div>
        </div>

        <div className="report-summary-footer">
          <span>
            Your wellbeing is trending positively overall.
          </span>

          <Badge variant="success">
            Looking good
          </Badge>
        </div>
      </section>

      <section>
        <SectionHeader
          eyebrow="KEY METRICS"
          title="Your main signals"
          subtitle="A quick summary of the numbers behind your report."
        />

        <div className="report-metrics-grid">
          <StatCard
            title="Average sleep"
            value={data.sleep}
            icon={Moon}
            trend="+18m"
            trendLabel="vs previous"
            description="Consistent sleep supports recovery."
            variant="success"
          />

          <StatCard
            title="Daily activity"
            value={data.activity}
            unit="steps"
            icon={Activity}
            trend="+9%"
            trendLabel="vs previous"
            description="Your movement has improved."
            variant="success"
          />

          <StatCard
            title="Mood"
            value={data.mood}
            icon={Heart}
            trend="+5%"
            trendLabel="vs previous"
            description="Mood remained relatively steady."
            variant="success"
          />

          <StatCard
            title="Screen time"
            value={data.screen}
            icon={CalendarDays}
            trend="-14m"
            trendLabel="vs previous"
            description="Evening usage is worth watching."
            variant="info"
          />
        </div>
      </section>

      <section className="reports-main-grid">
        <Card
          title={`${selectedPeriod.label} wellness score`}
          subtitle="How your overall score changed"
          icon={TrendingUp}
        >
          <ReportChart />
        </Card>

        <Card
          title="What went well"
          subtitle="Your strongest patterns"
          icon={Sparkles}
        >
          <div className="report-insight-list">
            <ReportInsight
              icon={Moon}
              title="Sleep was your strongest area"
              description="Your average sleep stayed within a healthy range."
            />

            <ReportInsight
              icon={Activity}
              title="Activity improved"
              description="You consistently moved toward your daily activity target."
            />

            <ReportInsight
              icon={Heart}
              title="Mood remained positive"
              description="Your check-ins showed a generally stable mood."
            />
          </div>
        </Card>
      </section>

      <section className="report-pattern-grid">
        <Card
          title="Pattern to watch"
          subtitle="An opportunity for improvement"
          icon={ArrowDownRight}
        >
          <div className="report-pattern">
            <div className="report-pattern-icon">
              <CalendarDays size={18} />
            </div>

            <div>
              <h3>Evening screen time</h3>

              <p>
                Your screen usage tends to increase later in
                the day. Creating a calmer wind-down routine
                could support sleep and recovery.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="text-link"
            onClick={() => {
              window.location.href = "/goals";
            }}
          >
            Create a goal
            <ArrowRight size={15} />
          </button>
        </Card>

        <Card
          title="Your next focus"
          subtitle="A simple direction for the coming week"
          icon={Sparkles}
        >
          <div className="report-next-focus">
            <CheckCircle2 size={18} />

            <div>
              <strong>Protect your recovery</strong>

              <p>
                Keep your current sleep routine and aim for
                consistent movement during the day.
              </p>
            </div>
          </div>

          <Button
            variant="secondary"
            onClick={() => {
              window.location.href = "/wellness";
            }}
          >
            View wellness
          </Button>
        </Card>
      </section>

      <section className="report-footer-card">
        <FileText size={17} />

        <div>
          <strong>Your report is ready</strong>
          <p>
            You can use these summaries to understand your
            habits and track changes over time.
          </p>
        </div>

        <button
          type="button"
          className="report-download-btn"
          onClick={generateReport}
        >
          <Download size={14} />
          {generated ? "Generated" : "Generate"}
        </button>
      </section>
    </div>
  );
}