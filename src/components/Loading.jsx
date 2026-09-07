import { Activity, BarChart3, Heart, Moon, Sparkles } from "lucide-react";

export function Spinner({ size = 18 }) {
  return (
    <span
      className="guideme-spinner"
      style={{ width: size, height: size }}
      aria-label="Loading"
    />
  );
}

export function LoadingScreen({ message = "Preparing your wellness space..." }) {
  return (
    <div className="loading-screen">
      <div className="loading-brand">
        <div className="loading-brand-icon">
          <Sparkles size={17} />
        </div>

        <span>GuideME</span>
      </div>

      <Spinner size={25} />

      <p>{message}</p>
    </div>
  );
}

export function Skeleton({ className = "" }) {
  return <div className={`skeleton ${className}`} />;
}

export function MetricSkeleton() {
  return (
    <div className="metric-skeleton">
      <div className="skeleton skeleton-icon" />

      <div className="metric-skeleton-content">
        <Skeleton className="skeleton-label" />
        <Skeleton className="skeleton-value" />
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="dashboard-skeleton">
      <div className="skeleton-welcome">
        <Skeleton className="skeleton-small-heading" />
        <Skeleton className="skeleton-large-heading" />
        <Skeleton className="skeleton-description" />
      </div>

      <div className="skeleton-metrics-grid">
        <MetricSkeleton />
        <MetricSkeleton />
        <MetricSkeleton />
        <MetricSkeleton />
      </div>

      <div className="skeleton-main-grid">
        <div className="skeleton-panel">
          <Skeleton className="skeleton-panel-title" />

          <div className="skeleton-chart">
            <div className="skeleton-bar bar-one" />
            <div className="skeleton-bar bar-two" />
            <div className="skeleton-bar bar-three" />
            <div className="skeleton-bar bar-four" />
            <div className="skeleton-bar bar-five" />
            <div className="skeleton-bar bar-six" />
            <div className="skeleton-bar bar-seven" />
          </div>
        </div>

        <div className="skeleton-panel">
          <Skeleton className="skeleton-panel-title" />

          <div className="skeleton-score">
            <div className="skeleton-score-ring" />

            <div>
              <Skeleton className="skeleton-score-number" />
              <Skeleton className="skeleton-score-text" />
            </div>
          </div>

          <Skeleton className="skeleton-line" />
          <Skeleton className="skeleton-line short" />
        </div>
      </div>

      <div className="skeleton-analysis">
        <div className="skeleton-analysis-icon">
          <Sparkles size={16} />
        </div>

        <div>
          <Skeleton className="skeleton-analysis-title" />
          <Skeleton className="skeleton-analysis-text" />
        </div>
      </div>
    </div>
  );
}

export function WellnessCardSkeleton() {
  return (
    <div className="wellness-card-skeleton">
      <Skeleton className="skeleton-card-heading" />

      <div className="skeleton-wellness-score">
        <div className="skeleton-score-ring large" />

        <div className="skeleton-wellness-copy">
          <Skeleton className="skeleton-score-number" />
          <Skeleton className="skeleton-line" />
          <Skeleton className="skeleton-line short" />
        </div>
      </div>

      <div className="skeleton-wellness-metrics">
        <MetricSkeleton />
        <MetricSkeleton />
        <MetricSkeleton />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="page-skeleton">
      <div className="page-skeleton-heading">
        <Skeleton className="skeleton-small-heading" />
        <Skeleton className="skeleton-large-heading" />
      </div>

      <div className="page-skeleton-grid">
        <div className="skeleton-panel tall">
          <Skeleton className="skeleton-panel-title" />
          <Skeleton className="skeleton-line" />
          <Skeleton className="skeleton-line" />
          <Skeleton className="skeleton-line short" />
        </div>

        <div className="skeleton-panel tall">
          <Skeleton className="skeleton-panel-title" />
          <Skeleton className="skeleton-line" />
          <Skeleton className="skeleton-line short" />
        </div>

        <div className="skeleton-panel wide">
          <Skeleton className="skeleton-panel-title" />

          <div className="skeleton-chart">
            <div className="skeleton-bar bar-one" />
            <div className="skeleton-bar bar-two" />
            <div className="skeleton-bar bar-three" />
            <div className="skeleton-bar bar-four" />
            <div className="skeleton-bar bar-five" />
            <div className="skeleton-bar bar-six" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoadingState({
  icon = Activity,
  title = "Loading your data",
  message = "Please wait a moment...",
}) {
  const Icon = icon;

  return (
    <div className="loading-state">
      <div className="loading-state-icon">
        <Icon size={20} />
      </div>

      <Spinner size={17} />

      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}