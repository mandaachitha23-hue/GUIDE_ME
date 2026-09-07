import React, { useState } from "react";
import "./Goals.css";
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  Dumbbell,
  Moon,
  Plus,
  Sparkles,
  Target,
  Trash2,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import ProgressBar from "../components/ProgressBar";
import ProgressRing from "../components/ProgressRing";
import Badge from "../components/Badge";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";

import "./Goals.css";

const initialGoals = [
  {
    id: 1,
    title: "Reach 8,000 steps",
    category: "Activity",
    progress: 98,
    current: "7,842",
    target: "8,000",
    unit: "steps",
    icon: Activity,
    variant: "success",
    streak: 6,
  },
  {
    id: 2,
    title: "Sleep 7–9 hours",
    category: "Sleep",
    progress: 86,
    current: "7h 42m",
    target: "8h",
    unit: "",
    icon: Moon,
    variant: "insight",
    streak: 4,
  },
  {
    id: 3,
    title: "Move for 45 minutes",
    category: "Activity",
    progress: 100,
    current: "46",
    target: "45",
    unit: "min",
    icon: Dumbbell,
    variant: "success",
    streak: 8,
  },
];

const templates = [
  {
    title: "Walk 8,000 steps",
    category: "Activity",
    icon: Activity,
  },
  {
    title: "Get 8 hours of sleep",
    category: "Sleep",
    icon: Moon,
  },
  {
    title: "Take a 30-minute break",
    category: "Recovery",
    icon: Clock3,
  },
  {
    title: "Daily mood check-in",
    category: "Mental wellbeing",
    icon: Sparkles,
  },
];

function GoalCard({ goal, onProgress, onDelete }) {
  const Icon = goal.icon;

  return (
    <article className="goal-card">
      <div className="goal-card-top">
        <div className="goal-icon">
          <Icon size={18} />
        </div>

        <button
          type="button"
          className="goal-delete"
          onClick={() => onDelete(goal.id)}
          aria-label={`Delete ${goal.title}`}
        >
          <Trash2 size={15} />
        </button>
      </div>

      <div className="goal-category">
        {goal.category}
      </div>

      <h3>{goal.title}</h3>

      <div className="goal-progress-value">
        <strong>{goal.progress}%</strong>
        <span>complete</span>
      </div>

      <ProgressBar
        value={goal.progress}
        max={100}
        variant={goal.variant}
        size="medium"
      />

      <div className="goal-values">
        <span>
          Current: <strong>{goal.current}</strong>
        </span>

        <span>
          Target: <strong>{goal.target}</strong>
          {goal.unit && ` ${goal.unit}`}
        </span>
      </div>

      <div className="goal-card-footer">
        <div className="goal-streak">
          <Sparkles size={13} />
          {goal.streak} day streak
        </div>

        {goal.progress < 100 ? (
          <button
            type="button"
            className="goal-progress-btn"
            onClick={() => onProgress(goal.id)}
          >
            Add progress
            <ArrowRight size={13} />
          </button>
        ) : (
          <Badge variant="success" size="small">
            <Check size={12} />
            Complete
          </Badge>
        )}
      </div>
    </article>
  );
}

export default function Goals() {
  const [goals, setGoals] = useState(initialGoals);
  const [showAddGoal, setShowAddGoal] = useState(false);

  const addGoal = (template) => {
    const newGoal = {
      id: Date.now(),
      title: template.title,
      category: template.category,
      progress: 0,
      current: "0",
      target: "100",
      unit: "%",
      icon: template.icon,
      variant: "info",
      streak: 0,
    };

    setGoals((current) => [
      ...current,
      newGoal,
    ]);

    setShowAddGoal(false);
  };

  const increaseProgress = (id) => {
    setGoals((current) =>
      current.map((goal) => {
        if (goal.id !== id) {
          return goal;
        }

        const nextProgress = Math.min(
          goal.progress + 10,
          100
        );

        return {
          ...goal,
          progress: nextProgress,
          streak:
            nextProgress >= goal.progress
              ? goal.streak + 1
              : goal.streak,
        };
      })
    );
  };

  const deleteGoal = (id) => {
    setGoals((current) =>
      current.filter((goal) => goal.id !== id)
    );
  };

  const completedGoals = goals.filter(
    (goal) => goal.progress >= 100
  ).length;

  const averageProgress =
    goals.length > 0
      ? Math.round(
          goals.reduce(
            (sum, goal) => sum + goal.progress,
            0
          ) / goals.length
        )
      : 0;

  return (
    <div className="goals-page">
      <PageHeader
        eyebrow="PROGRESS"
        title="My goals"
        description="Set small, meaningful goals and keep track of your wellbeing progress."
        actionLabel="Add goal"
        icon={Plus}
        onAction={() => setShowAddGoal(true)}
      />

      <section className="goals-overview-grid">
        <Card
          className="goal-health-card"
          padding="large"
        >
          <div className="goal-health-content">
            <div>
              <span className="card-eyebrow">
                GOAL HEALTH
              </span>

              <h2>You're on track</h2>

              <p>
                Your current goals are moving in a positive
                direction. Keep the momentum going.
              </p>

              <div className="goal-health-trend">
                <TrendingIcon />
                <strong>+8%</strong>
                <span>this week</span>
              </div>
            </div>

            <ProgressRing
              value={averageProgress}
              max={100}
              size="large"
              variant="success"
              label="Progress"
              unit="%"
            />
          </div>
        </Card>

        <Card
          className="goal-streak-card"
          title="Current streak"
          subtitle="Your consistency matters"
          icon={Sparkles}
        >
          <div className="goal-big-streak">
            <strong>8</strong>
            <span>days</span>
          </div>

          <div className="goal-streak-message">
            <CheckCircle2 size={16} />
            <span>
              You're building a healthy routine.
            </span>
          </div>

          <div className="goal-streak-stats">
            <div>
              <span>Active goals</span>
              <strong>{goals.length}</strong>
            </div>

            <div>
              <span>Completed</span>
              <strong>{completedGoals}</strong>
            </div>
          </div>
        </Card>
      </section>

      <section>
        <SectionHeader
          eyebrow="ACTIVE GOALS"
          title="Goals you're working on"
          subtitle="Keep these simple and achievable."
        />

        {goals.length > 0 ? (
          <div className="goals-grid">
            {goals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onProgress={increaseProgress}
                onDelete={deleteGoal}
              />
            ))}
          </div>
        ) : (
          <Card className="no-goals-card">
            <Target size={28} />
            <h3>No active goals</h3>
            <p>
              Add a small wellbeing goal to get started.
            </p>

            <Button
              variant="primary"
              onClick={() => setShowAddGoal(true)}
            >
              Add your first goal
            </Button>
          </Card>
        )}
      </section>

      <section className="goal-suggestions-section">
        <SectionHeader
          eyebrow="SUGGESTIONS"
          title="Goals you could try"
          subtitle="Based on common wellbeing habits."
        />

        <div className="goal-suggestion-grid">
          {templates.map((template) => {
            const Icon = template.icon;

            return (
              <button
                type="button"
                className="goal-suggestion"
                key={template.title}
                onClick={() => addGoal(template)}
              >
                <div className="goal-suggestion-icon">
                  <Icon size={17} />
                </div>

                <div>
                  <strong>{template.title}</strong>
                  <span>{template.category}</span>
                </div>

                <Plus size={15} />
              </button>
            );
          })}
        </div>
      </section>

      {showAddGoal && (
        <div className="goal-modal-backdrop">
          <div
            className="goal-modal"
            role="dialog"
            aria-modal="true"
          >
            <div className="goal-modal-header">
              <div>
                <span className="card-eyebrow">
                  NEW GOAL
                </span>

                <h2>What would you like to work on?</h2>
              </div>

              <button
                type="button"
                className="goal-modal-close"
                onClick={() =>
                  setShowAddGoal(false)
                }
              >
                ×
              </button>
            </div>

            <div className="goal-template-list">
              {templates.map((template) => {
                const Icon = template.icon;

                return (
                  <button
                    type="button"
                    className="goal-template"
                    key={template.title}
                    onClick={() =>
                      addGoal(template)
                    }
                  >
                    <div className="goal-template-icon">
                      <Icon size={17} />
                    </div>

                    <div>
                      <strong>{template.title}</strong>
                      <span>{template.category}</span>
                    </div>

                    <ArrowRight size={15} />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="goal-cancel"
              onClick={() => setShowAddGoal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function TrendingIcon() {
  return (
    <Activity size={14} />
  );
}