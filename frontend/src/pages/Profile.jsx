
import React from "react";
import {
  Activity,
  Bell,
  CheckCircle2,
  Clock3,
  Heart,
  Lock,
  Moon,
  ShieldCheck,
  Sparkles,
  Target,
  UserRound,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import SectionHeader from "../components/SectionHeader";
import Toggle from "../components/Toggle";
import Badge from "../components/Badge";
import ProgressRing from "../components/ProgressRing";

import { useAppState } from "../context/AppStateContext";

import "./Profile.css";

export default function Profile() {
  const {
    preferences,
    mood,
    goals,
  } = useAppState();

  const activeGoals = goals.filter(
    (goal) => goal.status !== "completed"
  );

  const completedGoals = goals.filter(
    (goal) => goal.status === "completed"
  );

  const currentMood = mood.current || "Not checked in";

  return (
    <div className="profile-page">
      <PageHeader
        eyebrow="ACCOUNT"
        title="Your profile"
        description="View your personal wellness preferences, routine, and progress."
      />

      <div className="profile-layout">
        <div className="profile-main">
          <Card className="profile-hero-card">
            <div className="profile-hero">
              <div className="profile-avatar">
                SR
              </div>

              <div className="profile-identity">
                <span className="profile-label">
                  PERSONAL WELLNESS
                </span>

                <h2>Sathvika</h2>

                <p>
                  Your GuideME wellness profile is ready to grow
                  with you.
                </p>

                <div className="profile-badges">
                  <Badge variant="success">
                    Active
                  </Badge>

                  <Badge variant="insight">
                    Personalized
                  </Badge>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="PERSONAL INFORMATION"
              title="About you"
              description="A quick view of the information used for your wellness experience."
            />

            <div className="profile-info-grid">
              <InfoItem
                icon={UserRound}
                label="Name"
                value="Sathvika"
              />

              <InfoItem
                icon={Heart}
                label="Today's mood"
                value={currentMood}
              />

              <InfoItem
                icon={Target}
                label="Active goals"
                value={String(activeGoals.length)}
              />

              <InfoItem
                icon={CheckCircle2}
                label="Completed goals"
                value={String(completedGoals.length)}
              />
            </div>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="WELLNESS SNAPSHOT"
              title="How you're doing"
              description="Your current frontend wellness overview."
            />

            <div className="profile-wellness-grid">
              <div className="profile-score">
                <ProgressRing
                  value={82}
                  size={118}
                  strokeWidth={9}
                />

                <div>
                  <strong>82</strong>
                  <span>Wellness score</span>
                </div>
              </div>

              <div className="profile-highlights">
                <ProfileHighlight
                  icon={Moon}
                  label="Sleep"
                  value="7h 42m"
                  status="Good"
                />

                <ProfileHighlight
                  icon={Activity}
                  label="Activity"
                  value="8,420 steps"
                  status="Strong"
                />

                <ProfileHighlight
                  icon={Heart}
                  label="Mood"
                  value={currentMood}
                  status={mood.current ? "Checked in" : "Pending"}
                />
              </div>
            </div>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="PERSONALIZATION"
              title="Wellness preferences"
              description="These preferences influence your frontend experience."
            />

            <div className="profile-preference-list">
              <PreferenceRow
                icon={Sparkles}
                title="Personalized insights"
                description="Use your wellness activity to make the experience more relevant."
                checked={preferences.notifications}
              />

              <PreferenceRow
                icon={Bell}
                title="Wellness notifications"
                description="Receive reminders and helpful wellness prompts."
                checked={preferences.notifications}
              />

              <PreferenceRow
                icon={Lock}
                title="Private mode"
                description="Reduce personalization for a more private experience."
                checked={preferences.privateMode}
              />
            </div>
          </Card>
        </div>

        <aside className="profile-side">
          <Card className="profile-score-card">
            <div className="profile-score-card-top">
              <div>
                <span className="profile-label">
                  WELLNESS SCORE
                </span>

                <h3>82</h3>

                <p>You're building a healthy rhythm.</p>
              </div>

              <ProgressRing
                value={82}
                size={86}
                strokeWidth={8}
              />
            </div>

            <div className="profile-score-status">
              <CheckCircle2 size={15} />
              Looking good
            </div>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="YOUR ROUTINE"
              title="Daily rhythm"
            />

            <div className="routine-list">
              <RoutineRow
                icon={Moon}
                label="Average sleep"
                value="7h 42m"
              />

              <RoutineRow
                icon={Activity}
                label="Daily activity"
                value="8,420 steps"
              />

              <RoutineRow
                icon={Clock3}
                label="Focus time"
                value="3h 18m"
              />
            </div>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="PRIVACY"
              title="Your choices"
            />

            <div className="privacy-summary">
              <ShieldCheck size={20} />

              <div>
                <strong>
                  {preferences.privateMode
                    ? "Private mode enabled"
                    : "Personalized experience"}
                </strong>

                <p>
                  {preferences.privateMode
                    ? "Your dashboard is using reduced personalization."
                    : "Your experience can use your wellness preferences for personalization."}
                </p>
              </div>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function InfoItem({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="profile-info-item">
      <div className="profile-info-icon">
        <Icon size={16} />
      </div>

      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function ProfileHighlight({
  icon: Icon,
  label,
  value,
  status,
}) {
  return (
    <div className="profile-highlight">
      <div className="profile-highlight-icon">
        <Icon size={16} />
      </div>

      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{status}</small>
      </div>
    </div>
  );
}

function PreferenceRow({
  icon: Icon,
  title,
  description,
  checked,
}) {
  return (
    <div className="profile-preference-row">
      <div className="profile-preference-icon">
        <Icon size={17} />
      </div>

      <div className="profile-preference-content">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>

      <Toggle
        checked={checked}
        onChange={() => {}}
        aria-label={title}
      />
    </div>
  );
}

function RoutineRow({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="routine-row">
      <div className="routine-icon">
        <Icon size={15} />
      </div>

      <span>{label}</span>

      <strong>{value}</strong>
    </div>
  );
}

