import React from "react";
import "./Timeline.css";
import {
  Activity,
  ArrowRight,
  BedDouble,
  Brain,
  Coffee,
  Dumbbell,
  Laptop,
  Moon,
  Smartphone,
  Sun,
  Utensils,
  Wind,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Badge from "../components/Badge";
import SectionHeader from "../components/SectionHeader";
import StatCard from "../components/StatCard";

import "./Timeline.css";

const timelineItems = [
  {
    time: "7:00 AM",
    title: "Woke up",
    description: "Started the day after 7h 42m of sleep.",
    icon: Sun,
    type: "sleep",
    status: "Good recovery",
  },
  {
    time: "7:25 AM",
    title: "Morning activity",
    description: "Light movement and morning routine.",
    icon: Activity,
    type: "activity",
    status: "Active",
  },
  {
    time: "8:10 AM",
    title: "Breakfast",
    description: "Morning meal and hydration.",
    icon: Utensils,
    type: "routine",
    status: "Routine",
  },
  {
    time: "9:00 AM",
    title: "Focus period",
    description: "Focused work or study session.",
    icon: Laptop,
    type: "focus",
    status: "Focused",
  },
  {
    time: "10:45 AM",
    title: "Screen time",
    description: "Short digital activity period.",
    icon: Smartphone,
    type: "screen",
    status: "Normal",
  },
  {
    time: "12:30 PM",
    title: "Lunch",
    description: "Midday meal and break.",
    icon: Utensils,
    type: "routine",
    status: "Routine",
  },
  {
    time: "1:30 PM",
    title: "Work / study",
    description: "Continued productive activity.",
    icon: Laptop,
    type: "focus",
    status: "Focused",
  },
  {
    time: "3:45 PM",
    title: "Mood check-in",
    description: "You reported feeling good.",
    icon: Brain,
    type: "mood",
    status: "Positive",
  },
  {
    time: "5:15 PM",
    title: "Outdoor activity",
    description: "Movement and time outdoors.",
    icon: Dumbbell,
    type: "activity",
    status: "Active",
  },
  {
    time: "7:15 PM",
    title: "Dinner",
    description: "Evening meal and relaxation.",
    icon: Utensils,
    type: "routine",
    status: "Routine",
  },
  {
    time: "8:30 PM",
    title: "Wind-down",
    description: "Started slowing down for the evening.",
    icon: Wind,
    type: "recovery",
    status: "Calm",
  },
  {
    time: "9:15 PM",
    title: "Evening screen time",
    description: "Digital activity increased later in the evening.",
    icon: Smartphone,
    type: "screen",
    status: "Watch",
  },
  {
    time: "10:45 PM",
    title: "Bedtime",
    description: "Prepared for another night of recovery.",
    icon: BedDouble,
    type: "sleep",
    status: "Planned",
  },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Activity", value: "activity" },
  { label: "Sleep", value: "sleep" },
  { label: "Mood", value: "mood" },
  { label: "Focus", value: "focus" },
  { label: "Screen time", value: "screen" },
];

function TimelineItem({ item }) {
  const Icon = item.icon;

  return (
    <div className="timeline-item">
      <div className="timeline-time">
        {item.time}
      </div>

      <div className="timeline-line">
        <div className={`timeline-icon ${item.type}`}>
          <Icon size={16} />
        </div>
      </div>

      <div className="timeline-event">
        <div className="timeline-event-top">
          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>

          <Badge
            variant={
              item.status === "Watch"
                ? "warning"
                : item.status === "Positive"
                  ? "success"
                  : "neutral"
            }
            size="small"
          >
            {item.status}
          </Badge>
        </div>
      </div>
    </div>
  );
}

export default function Timeline() {
  const [filter, setFilter] = React.useState("all");

  const filteredItems =
    filter === "all"
      ? timelineItems
      : timelineItems.filter(
          (item) => item.type === filter
        );

  return (
    <div className="timeline-page">
      <PageHeader
        eyebrow="YOUR DAY"
        title="Daily timeline"
        description="See the rhythm of your day and the moments that shaped your wellbeing."
        actionLabel="Daily analysis"
        icon={ArrowRight}
        onAction={() => {
          window.location.href = "/analysis";
        }}
      />

      <section className="timeline-summary-grid">
        <StatCard
          title="Day score"
          value="82"
          unit="/100"
          icon={Activity}
          trend="+6"
          trendLabel="this week"
          description="A balanced day overall."
          variant="success"
        />

        <StatCard
          title="Active time"
          value="46"
          unit="min"
          icon={Dumbbell}
          trend="+8"
          trendLabel="vs yesterday"
          description="You're close to your goal."
          variant="success"
        />

        <StatCard
          title="Recovery"
          value="80"
          unit="/100"
          icon={Moon}
          trend="+4"
          trendLabel="this week"
          description="Sleep supported recovery."
          variant="success"
        />
      </section>

      <Card className="timeline-main-card">
        <SectionHeader
          eyebrow="TODAY"
          title="Your day"
          subtitle="A visual view of your recorded moments."
        />

        <div className="timeline-filters">
          {filters.map((item) => (
            <button
              type="button"
              key={item.value}
              className={
                filter === item.value
                  ? "timeline-filter active"
                  : "timeline-filter"
              }
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="timeline-list">
          {filteredItems.map((item) => (
            <TimelineItem
              key={`${item.time}-${item.title}`}
              item={item}
            />
          ))}
        </div>
      </Card>

      <section className="timeline-insight-grid">
        <Card
          title="Pattern insight"
          subtitle="What stands out today"
          icon={Brain}
        >
          <div className="timeline-insight">
            <div className="timeline-insight-icon">
              <Brain size={18} />
            </div>

            <div>
              <h3>Your day had a healthy rhythm</h3>

              <p>
                Your activity was spread across the day, while
                your strongest focus period appeared during the
                morning and early afternoon.
              </p>
            </div>
          </div>

          <div className="timeline-insight-footer">
            <span>Emerging pattern</span>
            <Badge variant="insight">Worth watching</Badge>
          </div>
        </Card>

        <Card
          title="Recovery"
          subtitle="How your day ended"
          icon={Wind}
        >
          <div className="timeline-recovery">
            <div className="timeline-recovery-score">
              <strong>80</strong>
              <span>/100</span>
            </div>

            <div>
              <h3>Good recovery</h3>
              <p>
                Your sleep and activity balance supported a
                healthy recovery level.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="text-link"
            onClick={() => {
              window.location.href = "/wellness";
            }}
          >
            View wellness
            <ArrowRight size={15} />
          </button>
        </Card>
      </section>
    </div>
  );
}