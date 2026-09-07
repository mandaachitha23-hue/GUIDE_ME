
import React from "react";
import {
  Bell,
  CheckCircle2,
  Eye,
  Moon,
  Palette,
  ShieldCheck,
  Sparkles,
  Sun,
  Smartphone,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import SectionHeader from "../components/SectionHeader";
import Toggle from "../components/Toggle";
import Button from "../components/Button";
import Badge from "../components/Badge";

import { useAppState } from "../context/AppStateContext";
import { useToast } from "../context/ToastContext";

import "./Settings.css";

export default function Settings() {
  const {
    preferences,
    updatePreferences,
  } = useAppState();

  const { showToast } = useToast();

  const updateSetting = (key, value) => {
    updatePreferences({
      [key]: value,
    });

    showToast({
      type: "success",
      message: "Your preference has been updated.",
    });
  };

  const handleTheme = (theme) => {
    updatePreferences({
      theme,
    });

    showToast({
      type: "success",
      message: `Appearance set to ${theme}.`,
    });
  };

  return (
    <div className="settings-page">
      <PageHeader
        eyebrow="ACCOUNT"
        title="Settings"
        description="Customize your GuideME experience and wellness preferences."
      />

      <div className="settings-layout">
        <div className="settings-main">
          <Card>
            <SectionHeader
              eyebrow="NOTIFICATIONS"
              title="Notification preferences"
              description="Choose which wellness reminders you want to receive."
            />

            <div className="settings-list">
              <SettingRow
                icon={Bell}
                title="Wellness notifications"
                description="Receive useful wellness reminders and prompts."
                checked={preferences.notifications}
                onChange={(value) =>
                  updateSetting("notifications", value)
                }
              />

              <SettingRow
                icon={Moon}
                title="Daily reminder"
                description="Get a reminder to complete your daily wellbeing check-in."
                checked={preferences.dailyReminder}
                onChange={(value) =>
                  updateSetting("dailyReminder", value)
                }
              />

              <SettingRow
                icon={CheckCircle2}
                title="Weekly summary"
                description="Receive a weekly overview of your wellness patterns."
                checked={preferences.weeklySummary}
                onChange={(value) =>
                  updateSetting("weeklySummary", value)
                }
              />
            </div>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="APPEARANCE"
              title="Display preferences"
              description="Choose how GuideME should look on your device."
            />

            <div className="appearance-options">
              <AppearanceOption
                icon={Sun}
                title="Light"
                description="Clean and bright"
                active={preferences.theme === "light"}
                onClick={() => handleTheme("light")}
              />

              <AppearanceOption
                icon={Moon}
                title="Dark"
                description="Comfortable in low light"
                active={preferences.theme === "dark"}
                onClick={() => handleTheme("dark")}
              />

              <AppearanceOption
                icon={Smartphone}
                title="System"
                description="Follow your device"
                active={preferences.theme === "system"}
                onClick={() => handleTheme("system")}
              />
            </div>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="WELLNESS"
              title="Personalization"
              description="Control how GuideME adapts your experience."
            />

            <div className="settings-list">
              <SettingRow
                icon={Sparkles}
                title="Personalized experience"
                description="Use your wellness activity and preferences to tailor the interface."
                checked={!preferences.privateMode}
                onChange={(value) =>
                  updateSetting("privateMode", !value)
                }
              />

              <SettingRow
                icon={Eye}
                title="Private mode"
                description="Reduce personalization across your wellness experience."
                checked={preferences.privateMode}
                onChange={(value) =>
                  updateSetting("privateMode", value)
                }
              />
            </div>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="PRIVACY"
              title="Privacy & personalization"
              description="Your frontend privacy preferences are stored locally on this device."
            />

            <div className="privacy-setting">
              <div className="privacy-setting-icon">
                <ShieldCheck size={18} />
              </div>

              <div className="privacy-setting-content">
                <strong>
                  {preferences.privateMode
                    ? "Private mode is enabled"
                    : "Personalized mode is enabled"}
                </strong>

                <p>
                  {preferences.privateMode
                    ? "Your experience is using reduced personalization."
                    : "GuideME can personalize your experience using the preferences you provide."}
                </p>
              </div>

              <Badge
                variant={
                  preferences.privateMode
                    ? "success"
                    : "insight"
                }
              >
                {preferences.privateMode
                  ? "Private"
                  : "Personalized"}
              </Badge>
            </div>
          </Card>
        </div>

        <aside className="settings-side">
          <Card className="settings-summary-card">
            <div className="settings-summary-icon">
              <Palette size={20} />
            </div>

            <span className="settings-label">
              CURRENT EXPERIENCE
            </span>

            <h3>
              {preferences.privateMode
                ? "Private"
                : "Personalized"}
            </h3>

            <p>
              Your current frontend preferences are saved
              automatically.
            </p>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="STATUS"
              title="Preferences"
            />

            <div className="settings-status-list">
              <StatusRow
                label="Notifications"
                enabled={preferences.notifications}
              />

              <StatusRow
                label="Daily reminder"
                enabled={preferences.dailyReminder}
              />

              <StatusRow
                label="Weekly summary"
                enabled={preferences.weeklySummary}
              />

              <StatusRow
                label="Private mode"
                enabled={preferences.privateMode}
              />
            </div>
          </Card>

          <Card className="settings-save-card">
            <CheckCircle2 size={18} />

            <div>
              <strong>Changes save automatically</strong>
              <p>
                Your frontend preferences are retained when
                you refresh the page.
              </p>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function SettingRow({
  icon: Icon,
  title,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="setting-row">
      <div className="setting-icon">
        <Icon size={17} />
      </div>

      <div className="setting-content">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>

      <Toggle
        checked={checked}
        onChange={onChange}
        aria-label={title}
      />
    </div>
  );
}

function AppearanceOption({
  icon: Icon,
  title,
  description,
  active,
  onClick,
}) {
  return (
    <button
      type="button"
      className={`appearance-option ${
        active ? "active" : ""
      }`}
      onClick={onClick}
    >
      <div className="appearance-icon">
        <Icon size={18} />
      </div>

      <div>
        <strong>{title}</strong>
        <span>{description}</span>
      </div>

      {active && (
        <CheckCircle2
          className="appearance-check"
          size={17}
        />
      )}
    </button>
  );
}

function StatusRow({
  label,
  enabled,
}) {
  return (
    <div className="settings-status-row">
      <span>{label}</span>

      <Badge
        variant={enabled ? "success" : "neutral"}
      >
        {enabled ? "On" : "Off"}
      </Badge>
    </div>
  );
}



