import React from "react";
import {
  Activity,
  ArrowRight,
  Brain,
  Heart,
  Moon,
  Users,
  Briefcase,
  Coffee,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import ProgressBar from "../components/ProgressBar";
import ProgressRing from "../components/ProgressRing";
import Badge from "../components/Badge";
import SectionHeader from "../components/SectionHeader";

import "./LifeBalance.css";

const balanceAreas = [
  {
    label: "Physical health",
    score: 82,
    icon: Activity,
    variant: "success",
  },
  {
    label: "Sleep & recovery",
    score: 88,
    icon: Moon,
    variant: "insight",
  },
  {
    label: "Work & focus",
    score: 76,
    icon: Briefcase,
    variant: "info",
  },
  {
    label: "Relationships",
    score: 72,
    icon: Users,
    variant: "success",
  },
  {
    label: "Personal time",
    score: 69,
    icon: Coffee,
    variant: "warning",
  },
  {
    label: "Mental wellbeing",
    score: 81,
    icon: Brain,
    variant: "insight",
  },
];

const weeklyBalance = {
  Mon: [80, 84, 72, 68, 64, 78],
  Tue: [82, 86, 75, 70, 67, 80],
  Wed: [78, 84, 73, 74, 65, 79],
  Thu: [81, 88, 77, 71, 70, 82],
  Fri: [84, 89, 80, 75, 72, 84],
  Sat: [86, 91, 68, 83, 88, 87],
  Sun: [82, 88, 70, 79, 84, 81],
};

function BalanceRadar() {
  const points = [
    "50,10",
    "91,35",
    "75,84",
    "25,84",
    "9,35",
    "50,10",
  ].join(" ");

  const innerPoints = [
    "50,25",
    "76,40",
    "65,70",
    "35,70",
    "24,40",
    "50,25",
  ].join(" ");

  return (
    <div className="balance-radar">
      <svg
        viewBox="0 0 100 100"
        className="balance-radar-svg"
      >
        <polygon
          points={points}
          className="radar-outline"
        />

        <polygon
          points={innerPoints}
          className="radar-inner"
        />

        <line
          x1="50"
          y1="10"
          x2="50"
          y2="90"
          className="radar-axis"
        />

        <line
          x1="9"
          y1="35"
          x2="91"
          y2="35"
          className="radar-axis"
        />

        <line
          x1="9"
          y1="65"
          x2="91"
          y2="65"
          className="radar-axis"
        />

        <polygon
          points="50,18 80,39 68,73 34,72 20,39"
          className="radar-value"
        />

        <circle
          cx="50"
          cy="18"
          r="2"
          className="radar-point"
        />
        <circle
          cx="80"
          cy="39"
          r="2"
          className="radar-point"
        />
        <circle
          cx="68"
          cy="73"
          r="2"
          className="radar-point"
        />
        <circle
          cx="34"
          cy="72"
          r="2"
          className="radar-point"
        />
        <circle
          cx="20"
          cy="39"
          r="2"
          className="radar-point"
        />
      </svg>

      <span className="radar-label radar-top">
        Sleep
      </span>
      <span className="radar-label radar-right">
        Relationships
      </span>
      <span className="radar-label radar-bottom-right">
        Personal
      </span>
      <span className="radar-label radar-bottom-left">
        Mental
      </span>
      <span className="radar-label radar-left">
        Physical
      </span>
    </div>
  );
}

function BalanceArea({ item }) {
  const Icon = item.icon;

  return (
    <article className="balance-area-card">
      <div className="balance-area-top">
        <div className="balance-area-icon">
          <Icon size={17} />
        </div>

        <Badge
          variant={item.variant}
          size="small"
        >
          {item.score}
        </Badge>
      </div>

      <h3>{item.label}</h3>

      <ProgressBar
        value={item.score}
        max={100}
        variant={item.variant}
        size="small"
      />

      <div className="balance-area-footer">
        <span>Current balance</span>
        <strong>{item.score}%</strong>
      </div>
    </article>
  );
}

export default function LifeBalance() {
  const [selectedDay, setSelectedDay] = React.useState("Mon");

  const dayValues = weeklyBalance[selectedDay];

  return (
    <div className="life-balance-page">
      <PageHeader
        eyebrow="LIFE BALANCE"
        title="Your balance"
        description="See how the different parts of your life are contributing to your overall wellbeing."
        actionLabel="View wellness"
        icon={ArrowRight}
        onAction={() => {
          window.location.href = "/wellness";
        }}
      />

      <section className="balance-overview-grid">
        <Card
          className="balance-score-card"
          padding="large"
        >
          <div className="balance-score-layout">
            <div>
              <span className="card-eyebrow">
                OVERALL BALANCE
              </span>

              <h2>Mostly balanced</h2>

              <p>
                Your strongest areas are sleep, physical health,
                and mental wellbeing. Personal time could use a
                little more attention.
              </p>

              <div className="balance-trend">
                <Activity size={14} />
                <strong>+4 points</strong>
                <span>compared with last week</span>
              </div>
            </div>

            <ProgressRing
              value={78}
              max={100}
              size="xl"
              variant="success"
              label="Balance"
              unit="/100"
            />
          </div>
        </Card>

        <Card
          className="balance-radar-card"
          title="Balance snapshot"
          subtitle="How your six areas compare"
        >
          <BalanceRadar />
        </Card>
      </section>

      <section>
        <SectionHeader
          eyebrow="SIX AREAS"
          title="Your life balance"
          subtitle="Small changes in any one area can improve your overall balance."
        />

        <div className="balance-area-grid">
          {balanceAreas.map((item) => (
            <BalanceArea
              key={item.label}
              item={item}
            />
          ))}
        </div>
      </section>

      <section className="balance-week-grid">
        <Card
          className="balance-week-card"
          title="Weekly balance"
          subtitle="Compare your wellbeing dimensions throughout the week"
          icon={Activity}
        >
          <div className="balance-day-selector">
            {Object.keys(weeklyBalance).map((day) => (
              <button
                type="button"
                key={day}
                className={
                  selectedDay === day
                    ? "balance-day active"
                    : "balance-day"
                }
                onClick={() =>
                  setSelectedDay(day)
                }
              >
                {day}
              </button>
            ))}
          </div>

          <div className="balance-bars">
            {dayValues.map((value, index) => (
              <div
                className="balance-bar-row"
                key={balanceAreas[index].label}
              >
                <div className="balance-bar-label">
                  <span>
                    {balanceAreas[index].label}
                  </span>
                  <strong>{value}%</strong>
                </div>

                <ProgressBar
                  value={value}
                  max={100}
                  variant={
                    balanceAreas[index].variant
                  }
                  size="small"
                />
              </div>
            ))}
          </div>
        </Card>

        <Card
          className="balance-tips-card"
          title="Small things to try"
          subtitle="Gentle ways to improve balance"
          icon={Heart}
        >
          <div className="balance-tip">
            <div className="balance-tip-number">
              01
            </div>

            <div>
              <strong>Protect personal time</strong>
              <p>
                Reserve a short block each evening for
                something that is just for you.
              </p>
            </div>
          </div>

          <div className="balance-tip">
            <div className="balance-tip-number">
              02
            </div>

            <div>
              <strong>Keep sleep consistent</strong>
              <p>
                Your sleep is a strength. A consistent bedtime
                can help preserve it.
              </p>
            </div>
          </div>

          <div className="balance-tip">
            <div className="balance-tip-number">
              03
            </div>

            <div>
              <strong>Make space for connection</strong>
              <p>
                Small moments with people you care about can
                support your overall wellbeing.
              </p>
            </div>
          </div>
        </Card>
      </section>

      <Card className="balance-insight-card">
        <div className="balance-insight-icon">
          <Brain size={19} />
        </div>

        <div>
          <span className="card-eyebrow">
            PERSONALIZED INSIGHT
          </span>

          <h3>
            Your physical and mental wellbeing are reinforcing
            each other
          </h3>

          <p>
            Days with stronger activity levels have also tended
            to coincide with better mood and recovery. Keeping
            movement consistent may be a useful foundation for
            your broader wellbeing.
          </p>
        </div>

        <Badge variant="insight">
          Emerging pattern
        </Badge>
      </Card>
    </div>
  );
}