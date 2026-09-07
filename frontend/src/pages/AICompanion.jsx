import { useState } from "react";
import {
  ArrowUp,
  Bot,
  Brain,
  Heart,
  Lightbulb,
  Moon,
  Sparkles,
  User,
} from "lucide-react";

const initialMessages = [
  {
    id: 1,
    sender: "assistant",
    text: "Hi Sathvika. I'm here to help you understand your day and support your wellbeing.",
    time: "2:31 PM",
  },
  {
    id: 2,
    sender: "assistant",
    text: "You've had a fairly balanced day so far. Your sleep and activity are looking good, while your evening screen time is something worth keeping an eye on.",
    time: "2:31 PM",
  },
];

const suggestions = [
  {
    icon: Heart,
    title: "How am I doing today?",
    prompt: "How am I doing today?",
  },
  {
    icon: Brain,
    title: "What is affecting my mood?",
    prompt: "What is affecting my mood?",
  },
  {
    icon: Moon,
    title: "How can I sleep better?",
    prompt: "How can I improve my sleep tonight?",
  },
  {
    icon: Lightbulb,
    title: "Give me a wellness tip",
    prompt: "Give me one wellness tip for today.",
  },
];

function generateReply(message) {
  const lower = message.toLowerCase();

  if (lower.includes("sleep")) {
    return "Your recent sleep pattern looks fairly consistent. Tonight, try keeping your wind-down period calm, reducing screen use before bed, and aiming for a similar bedtime.";
  }

  if (lower.includes("mood") || lower.includes("feeling")) {
    return "Your recent mood appears positive overall. Staying active, taking short breaks during focused work, and keeping your evening routine relaxed may help you maintain that balance.";
  }

  if (lower.includes("today") || lower.includes("doing")) {
    return "Today looks balanced overall. Your strongest areas are sleep, activity, and focused work. A small improvement opportunity is keeping evening screen time from extending too close to bedtime.";
  }

  if (lower.includes("tip") || lower.includes("wellness")) {
    return "Try taking a short 5–10 minute movement break after a long focus session. Small breaks can help refresh your energy without disrupting your routine.";
  }

  return "Based on the patterns available today, I'd suggest focusing on consistency rather than making big changes. Small improvements to sleep, movement, breaks, and evening routines can add up over time.";
}

export default function AICompanion() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = (message = input) => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || isTyping) {
      return;
    }

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: trimmedMessage,
      time: "Now",
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsTyping(true);

    window.setTimeout(() => {
      const assistantMessage = {
        id: Date.now() + 1,
        sender: "assistant",
        text: generateReply(trimmedMessage),
        time: "Now",
      };

      setMessages((current) => [...current, assistantMessage]);
      setIsTyping(false);
    }, 700);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage();
  };

  return (
    <div className="page companion-page">
      <div className="companion-layout">
        <section className="card companion-main">
          <div className="companion-header">
            <div className="companion-agent">
              <div className="companion-avatar">
                <Sparkles size={20} />
              </div>

              <div>
                <h3>GuideME Companion</h3>
                <span>
                  <span className="online-dot" />
                  Ready to help
                </span>
              </div>
            </div>

            <div className="companion-header-badge">
              <Bot size={14} />
              Wellness AI
            </div>
          </div>

          <div className="companion-chat">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chat-message ${
                  message.sender === "user" ? "user-message" : "assistant-message"
                }`}
              >
                <div className="chat-message-icon">
                  {message.sender === "user" ? (
                    <User size={14} />
                  ) : (
                    <Sparkles size={14} />
                  )}
                </div>

                <div className="chat-bubble-wrap">
                  <div className="chat-bubble">
                    {message.text}
                  </div>
                  <span className="chat-time">{message.time}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chat-message assistant-message">
                <div className="chat-message-icon">
                  <Sparkles size={14} />
                </div>

                <div className="chat-bubble-wrap">
                  <div className="chat-bubble typing-bubble">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="companion-suggestions">
            <span className="suggestion-label">TRY ASKING</span>

            <div className="suggestion-list">
              {suggestions.map((suggestion) => {
                const Icon = suggestion.icon;

                return (
                  <button
                    type="button"
                    className="suggestion-button"
                    key={suggestion.title}
                    onClick={() => sendMessage(suggestion.prompt)}
                  >
                    <Icon size={14} />
                    {suggestion.title}
                  </button>
                );
              })}
            </div>
          </div>

          <form className="chat-composer" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask your companion anything..."
              aria-label="Message your wellness companion"
            />

            <button
              type="submit"
              className="send-message-button"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              <ArrowUp size={17} />
            </button>
          </form>

          <p className="companion-disclaimer">
            GuideME Companion provides wellness guidance, not medical diagnosis
            or emergency care.
          </p>
        </section>

        <aside className="companion-side">
          <div className="card companion-context-card">
            <div className="companion-side-heading">
              <span className="side-heading-icon">
                <Sparkles size={15} />
              </span>

              <div>
                <span className="section-kicker">YOUR CONTEXT</span>
                <h3>Today's picture</h3>
              </div>
            </div>

            <div className="context-score">
              <div className="context-score-ring">
                <strong>82</strong>
                <span>/100</span>
              </div>

              <div>
                <strong>Wellness score</strong>
                <p>Looking good today</p>
              </div>
            </div>

            <div className="context-list">
              <div className="context-item">
                <span>Sleep</span>
                <strong>7h 46m</strong>
              </div>

              <div className="context-item">
                <span>Mood</span>
                <strong>Good</strong>
              </div>

              <div className="context-item">
                <span>Activity</span>
                <strong>55 min</strong>
              </div>

              <div className="context-item">
                <span>Stress</span>
                <strong>Low</strong>
              </div>
            </div>
          </div>

          <div className="card companion-insight-card">
            <div className="companion-insight-icon">
              <Lightbulb size={17} />
            </div>

            <span className="section-kicker">A SMALL SUGGESTION</span>

            <h3>Protect your evening calm.</h3>

            <p>
              Your day has been productive. A quieter final hour may help you
              transition into sleep more easily.
            </p>

            <button
              type="button"
              className="text-button"
              onClick={() =>
                sendMessage("How can I make my evening more relaxing?")
              }
            >
              Explore this
              <ArrowUp size={14} className="rotate-arrow" />
            </button>
          </div>

          <div className="card companion-topics-card">
            <span className="section-kicker">TOPICS</span>
            <h3>Things we can explore</h3>

            <div className="topic-list">
              <button
                type="button"
                onClick={() => sendMessage("Help me understand my mood.")}
              >
                <Heart size={14} />
                Mood & emotions
              </button>

              <button
                type="button"
                onClick={() => sendMessage("Help me improve my sleep.")}
              >
                <Moon size={14} />
                Sleep & recovery
              </button>

              <button
                type="button"
                onClick={() => sendMessage("How can I improve my focus?")}
              >
                <Brain size={14} />
                Focus & productivity
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}