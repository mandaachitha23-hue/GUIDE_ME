import { useAppState } from "../context/AppStateContext";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Heart,
  History,
  Lightbulb,
  Smile,
  Sparkles,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Button from "../components/Button";
import Badge from "../components/Badge";
import ProgressBar from "../components/ProgressBar";

const moodOptions = [
  {
    id: "great",
    label: "Great",
    emoji: "😄",
    description: "Feeling really good",
  },
  {
    id: "good",
    label: "Good",
    emoji: "🙂",
    description: "Doing pretty well",
  },
  {
    id: "okay",
    label: "Okay",
    emoji: "😐",
    description: "Nothing much either way",
  },
  {
    id: "low",
    label: "Low",
    emoji: "😔",
    description: "Not feeling my best",
  },
  {
    id: "rough",
    label: "Rough",
    emoji: "😞",
    description: "Having a difficult day",
  },
];

const recentMoodHistory = [
  {
    day: "Today",
    date: "Sep 7",
    mood: "Good",
    emoji: "🙂",
    score: 78,
  },
  {
    day: "Sunday",
    date: "Sep 6",
    mood: "Great",
    emoji: "😄",
    score: 91,
  },
  {
    day: "Saturday",
    date: "Sep 5",
    mood: "Okay",
    emoji: "😐",
    score: 68,
  },
  {
    day: "Friday",
    date: "Sep 4",
    mood: "Good",
    emoji: "🙂",
    score: 82,
  },
  {
    day: "Thursday",
    date: "Sep 3",
    mood: "Low",
    emoji: "😔",
    score: 54,
  },
];

function MoodTrend() {
  const values = [58, 72, 66, 81, 75, 88, 78];

  return (
    <Card className="mood-trend-card">
      <div className="mood-section-heading">
        <div>
          <span className="mood-eyebrow">THIS WEEK</span>
          <h3>Mood trend</h3>
        </div>

        <Badge variant="success">Positive</Badge>
      </div>

      <div className="mood-trend-chart">
        <div className="mood-trend-grid">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="mood-trend-bars">
          {values.map((value, index) => (
            <div className="mood-trend-column" key={index}>
              <div
                className="mood-trend-bar"
                style={{ height: `${value}%` }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mood-trend-days">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>

      <div className="mood-trend-summary">
        <div>
          <strong>76</strong>
          <span>Weekly average</span>
        </div>

        <div>
          <strong>+9%</strong>
          <span>Compared with last week</span>
        </div>
      </div>
    </Card>
  );
}

function RecentHistory() {
  return (
    <Card className="recent-mood-card">
      <div className="mood-section-heading">
        <div>
          <span className="mood-eyebrow">RECENT</span>
          <h3>Mood history</h3>
        </div>

        <History size={18} />
      </div>

      <div className="mood-history-list">
        {recentMoodHistory.map((item) => (
          <div className="mood-history-item" key={item.date}>
            <div className="history-mood-icon">
              <span>{item.emoji}</span>
            </div>

            <div className="history-mood-copy">
              <strong>{item.day}</strong>
              <span>{item.date}</span>
            </div>

            <div className="history-mood-score">
              <span>{item.mood}</span>
              <strong>{item.score}</strong>
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="mood-history-link">
        View full history
        <ArrowRight size={14} />
      </button>
    </Card>
  );
}

export default function Mood() {
  const [selectedMood, setSelectedMood] = useState("good");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSaveMood = () => {
    if (!selectedMood) {
      return;
    }

    setSaved(true);

    window.setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <div className="mood-page">
      <PageHeader
        eyebrow="Wellbeing"
        title="How are you feeling?"
        description="A quick check-in helps GuideME understand your day."
      />

      <section className="mood-main-grid">
        <Card className="mood-checkin-card">
          <div className="mood-checkin-heading">
            <div className="mood-checkin-icon">
              <Heart size={19} />
            </div>

            <div>
              <span className="mood-eyebrow">DAILY CHECK-IN</span>
              <h3>How are you feeling right now?</h3>
              <p>
                There is no right or wrong answer. Choose what feels
                closest to you.
              </p>
            </div>
          </div>

          <div className="mood-options">
            {moodOptions.map((mood) => {
              const isSelected = selectedMood === mood.id;

              return (
                <button
                  type="button"
                  key={mood.id}
                  className={`mood-option ${
                    isSelected ? "selected" : ""
                  }`}
                  onClick={() => {
                    setSelectedMood(mood.id);
                    setSaved(false);
                  }}
                  aria-pressed={isSelected}
                >
                  <span className="mood-option-emoji">
                    {mood.emoji}
                  </span>

                  <span className="mood-option-label">
                    {mood.label}
                  </span>

                  <small>{mood.description}</small>

                  {isSelected && (
                    <span className="mood-option-check">
                      <Check size={13} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mood-note-section">
            <label htmlFor="mood-note">
              Want to add a note?
            </label>

            <textarea
              id="mood-note"
              value={note}
              onChange={(event) => {
                setNote(event.target.value);
                setSaved(false);
              }}
              placeholder="What’s on your mind today?"
              rows={4}
            />
          </div>

          <div className="mood-save-row">
            {saved && (
              <div className="mood-saved-message">
                <Check size={15} />
                Mood check-in saved
              </div>
            )}

            <Button
              variant="primary"
              size="medium"
              onClick={handleSaveMood}
              disabled={!selectedMood}
            >
              Save check-in
            </Button>
          </div>
        </Card>

        <Card className="mood-insight-card">
          <div className="mood-insight-icon">
            <Sparkles size={18} />
          </div>

          <span className="mood-eyebrow">PERSONALIZED INSIGHT</span>

          <h3>Your mood has been trending positively.</h3>

          <p>
            Your recent check-ins suggest that your mood is strongest
            on days when you get enough sleep and spend some time
            outdoors.
          </p>

          <div className="mood-insight-signal">
            <div className="mood-insight-signal-icon">
              <Lightbulb size={15} />
            </div>

            <div>
              <strong>A pattern worth noticing</strong>
              <span>
                Your average mood is 9% higher than last week.
              </span>
            </div>
          </div>
        </Card>
      </section>

      <section className="mood-secondary-grid">
        <MoodTrend />
        <RecentHistory />
      </section>

      <Card className="mood-reminder-card">
        <div className="mood-reminder-icon">
          <Smile size={18} />
        </div>

        <div className="mood-reminder-copy">
          <strong>Keep checking in</strong>
          <p>
            A quick daily check-in helps you notice patterns in your
            wellbeing over time.
          </p>
        </div>

        <div className="mood-reminder-progress">
          <span>5 of 7 days this week</span>
          <ProgressBar value={71} />
        </div>
      </Card>
    </div>
  );
}

