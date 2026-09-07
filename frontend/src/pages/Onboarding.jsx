import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";

const questions = [
  {
    id: "energy",
    category: "Daily wellbeing",
    question: "How would you describe your usual energy level?",
    description: "Think about how you generally feel throughout the day.",
    options: [
      "Usually low",
      "A little low",
      "Balanced",
      "Usually energetic",
      "Very energetic",
    ],
  },
  {
    id: "social",
    category: "Personality",
    question: "How do you usually feel around other people?",
    description: "Choose the option that feels most natural to you.",
    options: [
      "I prefer being alone",
      "Mostly quiet",
      "A mix of both",
      "I enjoy socializing",
      "I feel energized by people",
    ],
  },
  {
    id: "stress",
    category: "Wellbeing",
    question: "How often do you feel stressed?",
    description: "Consider your typical week rather than one unusual day.",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Often",
      "Very often",
    ],
  },
  {
    id: "routine",
    category: "Lifestyle",
    question: "How consistent is your daily routine?",
    description: "Think about sleep, meals, work or study, and personal time.",
    options: [
      "Very inconsistent",
      "Somewhat inconsistent",
      "Fairly balanced",
      "Mostly consistent",
      "Very consistent",
    ],
  },
  {
    id: "decisions",
    category: "Personality",
    question: "When making an important decision, what do you rely on most?",
    description: "There are no right or wrong answers.",
    options: [
      "My feelings",
      "Advice from others",
      "A mix of feelings and facts",
      "Logic and evidence",
      "Careful analysis",
    ],
  },
  {
    id: "focus",
    category: "Lifestyle",
    question: "How would you describe your ability to focus?",
    description: "Think about work, study, or other tasks that require attention.",
    options: [
      "I struggle to focus",
      "I get distracted easily",
      "It depends on the day",
      "I usually stay focused",
      "I can focus deeply",
    ],
  },
  {
    id: "sleep",
    category: "Wellbeing",
    question: "How satisfied are you with your sleep?",
    description: "Consider both how long and how well you usually sleep.",
    options: [
      "Very dissatisfied",
      "Dissatisfied",
      "Neutral",
      "Satisfied",
      "Very satisfied",
    ],
  },
  {
    id: "reflection",
    category: "Personality",
    question: "How often do you take time to reflect on yourself?",
    description: "This can include journaling, thinking, meditation, or simply checking in with yourself.",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Often",
      "Very often",
    ],
  },
];

function ProgressBar({ current, total }) {
  const percentage = ((current + 1) / total) * 100;

  return (
    <div className="onboarding-progress">
      <div className="onboarding-progress-top">
        <span>
          Question {current + 1} of {total}
        </span>

        <span>{Math.round(percentage)}%</span>
      </div>

      <div className="onboarding-progress-track">
        <div
          className="onboarding-progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function Onboarding() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [completed, setCompleted] = useState(false);

  const question = questions[currentQuestion];
  const selectedAnswer = answers[question.id];

  const selectAnswer = (answer) => {
    setAnswers((current) => ({
      ...current,
      [question.id]: answer,
    }));
  };

  const nextQuestion = () => {
    if (!selectedAnswer) {
      return;
    }

    if (currentQuestion === questions.length - 1) {
      setCompleted(true);
      return;
    }

    setCurrentQuestion((current) => current + 1);
  };

  const previousQuestion = () => {
    if (currentQuestion === 0) {
      return;
    }

    setCurrentQuestion((current) => current - 1);
  };

  if (completed) {
    return (
      <div className="onboarding-shell">
        <div className="onboarding-complete">
          <div className="onboarding-complete-icon">
            <Check size={30} />
          </div>

          <span className="eyebrow">YOU'RE ALL SET</span>

          <h1>Your GuideME profile is ready.</h1>

          <p>
            We've learned a little about your preferences and wellbeing.
            Your experience can now become more personalized over time.
          </p>

          <div className="onboarding-complete-summary">
            <div>
              <strong>{Object.keys(answers).length}</strong>
              <span>Questions answered</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Profile setup</span>
            </div>
          </div>

          <button
            type="button"
            className="onboarding-primary-btn"
            onClick={() => {
              window.location.href = "/dashboard";
            }}
          >
            Go to my dashboard
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="onboarding-shell">
      <header className="onboarding-header">
        <div className="onboarding-logo">
          <span className="onboarding-logo-mark">
            <Sparkles size={15} />
          </span>
          <span>GuideME</span>
        </div>

        <div className="onboarding-header-text">
          <span>Personal wellness setup</span>
        </div>
      </header>

      <main className="onboarding-main">
        <div className="onboarding-card">
          <ProgressBar
            current={currentQuestion}
            total={questions.length}
          />

          <div className="onboarding-question">
            <span className="onboarding-category">
              {question.category}
            </span>

            <h1>{question.question}</h1>

            <p>{question.description}</p>
          </div>

          <div className="onboarding-options">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === option;

              return (
                <button
                  type="button"
                  key={option}
                  className={`onboarding-option ${
                    isSelected ? "selected" : ""
                  }`}
                  onClick={() => selectAnswer(option)}
                >
                  <span className="option-number">
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span className="option-text">{option}</span>

                  {isSelected && (
                    <span className="option-check">
                      <Check size={14} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="onboarding-actions">
            <button
              type="button"
              className="onboarding-back-btn"
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
            >
              <ArrowLeft size={16} />
              Back
            </button>

            <button
              type="button"
              className="onboarding-primary-btn"
              onClick={nextQuestion}
              disabled={!selectedAnswer}
            >
              {currentQuestion === questions.length - 1
                ? "Finish setup"
                : "Continue"}
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="onboarding-footer-note">
            <Sparkles size={13} />
            <span>
              Your answers help personalize your GuideME experience.
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}