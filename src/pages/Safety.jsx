
import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Trash2,
  UserRound,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import SectionHeader from "../components/SectionHeader";
import Toggle from "../components/Toggle";
import Button from "../components/Button";
import Badge from "../components/Badge";
import Input from "../components/Input";
import Alert from "../components/Alert";
import ConfirmDialog from "../components/ConfirmDialog";

import { useAppState } from "../context/AppStateContext";
import { useToast } from "../context/ToastContext";

import "./Safety.css";

export default function Safety() {
  const {
    preferences,
    updatePreferences,
  } = useAppState();

  const { showToast } = useToast();

  const [personalization, setPersonalization] = useState(true);

  const [contact, setContact] = useState({
    name: "",
    phone: "",
    relationship: "",
  });

  const [contactSaved, setContactSaved] = useState(false);
  const [dataMessage, setDataMessage] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);

  const privateMode = preferences.privateMode;
  const notifications = preferences.notifications;

  const updateContact = (key, value) => {
    setContact((current) => ({
      ...current,
      [key]: value,
    }));

    setContactSaved(false);
  };

  const saveContact = () => {
    if (!contact.name || !contact.phone) {
      setContactSaved(false);

      showToast({
        type: "error",
        message: "Please enter a name and phone number.",
      });

      return;
    }

    setContactSaved(true);

    showToast({
      type: "success",
      message: "Emergency contact saved.",
    });
  };

  const handlePersonalization = (value) => {
    setPersonalization(value);

    showToast({
      type: "success",
      message: value
        ? "Personalized insights enabled."
        : "Personalized insights disabled.",
    });
  };

  const handlePrivateMode = (value) => {
    updatePreferences({
      privateMode: value,
    });

    showToast({
      type: "success",
      message: value
        ? "Private mode enabled."
        : "Private mode disabled.",
    });
  };

  const handleNotifications = (value) => {
    updatePreferences({
      notifications: value,
    });

    showToast({
      type: "success",
      message: value
        ? "Wellness notifications enabled."
        : "Wellness notifications disabled.",
    });
  };

  const requestData = () => {
    setDataMessage(
      "Your data export request has been prepared for this frontend demo."
    );

    showToast({
      type: "success",
      message: "Data export request prepared.",
    });

    window.setTimeout(() => {
      setDataMessage("");
    }, 3000);
  };

  const deleteAccount = () => {
    setDeleteOpen(false);

    alert(
      "Demo mode: account deletion is not connected yet. No account was deleted."
    );
  };

  return (
    <div className="safety-page">
      <PageHeader
        eyebrow="PRIVACY"
        title="Safety & privacy"
        description="Manage privacy controls, account safety, and important support options."
      />

      <Alert
        variant="info"
        title="Your wellbeing comes first"
        description="GuideME is designed to support reflection and healthy habits. It is not a replacement for professional medical or mental-health care."
      />

      <div className="safety-layout">
        <div className="safety-main">
          <Card>
            <SectionHeader
              eyebrow="PERSONALIZATION"
              title="Privacy controls"
              description="Choose how much of your experience is personalized."
            />

            <div className="safety-setting-list">
              <SafetySetting
                icon={Eye}
                title="Personalized insights"
                description="Allow GuideME to tailor insights based on your wellness patterns."
                checked={personalization}
                onChange={handlePersonalization}
              />

              <SafetySetting
                icon={Lock}
                title="Private mode"
                description="Use a more private dashboard experience with reduced personalization."
                checked={privateMode}
                onChange={handlePrivateMode}
              />

              <SafetySetting
                icon={ShieldCheck}
                title="Wellness notifications"
                description="Allow GuideME to show wellbeing reminders and helpful prompts."
                checked={notifications}
                onChange={handleNotifications}
              />
            </div>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="EMERGENCY CONTACT"
              title="Someone you trust"
              description="Keep an emergency contact available for your own reference."
            />

            <div className="safety-contact-form">
              <div className="safety-field">
                <label>Name</label>

                <Input
                  value={contact.name}
                  placeholder="Contact name"
                  onChange={(event) =>
                    updateContact("name", event.target.value)
                  }
                />
              </div>

              <div className="safety-field">
                <label>Phone number</label>

                <Input
                  value={contact.phone}
                  placeholder="+91 00000 00000"
                  onChange={(event) =>
                    updateContact("phone", event.target.value)
                  }
                />
              </div>

              <div className="safety-field">
                <label>Relationship</label>

                <Input
                  value={contact.relationship}
                  placeholder="Parent, sibling, friend..."
                  onChange={(event) =>
                    updateContact("relationship", event.target.value)
                  }
                />
              </div>
            </div>

            <div className="safety-action-row">
              {contactSaved && (
                <span className="safety-saved">
                  <CheckCircle2 size={15} />
                  Contact saved
                </span>
              )}

              <Button onClick={saveContact}>
                Save contact
              </Button>
            </div>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="YOUR DATA"
              title="Data controls"
              description="Review the actions available for your GuideME data."
            />

            <div className="data-action-list">
              <DataAction
                icon={Download}
                title="Request a data export"
                description="Prepare a copy of the wellness information associated with your account."
                buttonLabel="Request export"
                onClick={requestData}
              />

              <DataAction
                icon={FileText}
                title="Review privacy information"
                description="See how your information is intended to be used within the GuideME experience."
                buttonLabel="View information"
                onClick={() => alert("Privacy information demo.")}
              />
            </div>

            {dataMessage && (
              <div className="safety-success">
                <CheckCircle2 size={16} />
                {dataMessage}
              </div>
            )}
          </Card>

          <Card className="danger-card">
            <SectionHeader
              eyebrow="DANGER ZONE"
              title="Account controls"
              description="These actions affect your account experience."
            />

            <div className="danger-action">
              <div className="danger-icon">
                <Trash2 size={18} />
              </div>

              <div className="danger-content">
                <strong>Delete account</strong>

                <p>
                  Permanently remove your GuideME account. This action cannot
                  be undone once connected to the real account system.
                </p>
              </div>

              <Button
                variant="danger"
                size="sm"
                onClick={() => setDeleteOpen(true)}
              >
                Delete
              </Button>
            </div>
          </Card>
        </div>

        <aside className="safety-side">
          <Card className="safety-status-card">
            <div className="safety-status-icon">
              <ShieldCheck size={22} />
            </div>

            <Badge variant="success">Protected</Badge>

            <h3>Your privacy controls are available</h3>

            <p>
              You can change personalization and notification preferences at
              any time.
            </p>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="ACCOUNT SAFETY"
              title="Security"
            />

            <div className="security-list">
              <SecurityRow
                icon={Mail}
                label="Email"
                value="Verified"
              />

              <SecurityRow
                icon={Lock}
                label="Password"
                value="Protected"
              />

              <SecurityRow
                icon={UserRound}
                label="Account"
                value="Active"
              />
            </div>
          </Card>

          <Card className="support-card">
            <div className="support-icon">
              <Phone size={18} />
            </div>

            <h3>Need immediate help?</h3>

            <p>
              If you are in immediate danger or experiencing an emergency,
              contact your local emergency service or a trusted person.
            </p>

            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                alert("Emergency support information demo.")
              }
            >
              View support options
            </Button>
          </Card>

          <Card className="safety-note-card">
            <AlertTriangle size={17} />

            <p>
              GuideME's insights are informational and should not be treated
              as a diagnosis or emergency assessment.
            </p>
          </Card>
        </aside>
      </div>

      <ConfirmDialog
        open={deleteOpen}
        title="Delete your account?"
        description="This is currently a frontend demo. No real account will be deleted."
        confirmLabel="Delete account"
        cancelLabel="Cancel"
        onConfirm={deleteAccount}
        onCancel={() => setDeleteOpen(false)}
      />
    </div>
  );
}

function SafetySetting({
  icon: Icon,
  title,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="safety-setting">
      <div className="safety-setting-icon">
        <Icon size={17} />
      </div>

      <div className="safety-setting-content">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>

      <Toggle
        checked={checked}
        onChange={onChange}
        aria-label={`Toggle ${title}`}
      />
    </div>
  );
}

function DataAction({
  icon: Icon,
  title,
  description,
  buttonLabel,
  onClick,
}) {
  return (
    <div className="data-action">
      <div className="data-action-icon">
        <Icon size={17} />
      </div>

      <div className="data-action-content">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>

      <Button
        variant="secondary"
        size="sm"
        onClick={onClick}
      >
        {buttonLabel}
      </Button>
    </div>
  );
}

function SecurityRow({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="security-row">
      <div className="security-row-icon">
        <Icon size={15} />
      </div>

      <span>{label}</span>

      <strong>
        <CheckCircle2 size={13} />
        {value}
      </strong>
    </div>
  );
}

