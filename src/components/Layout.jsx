
import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Activity,
  BarChart3,
  Bot,
  CalendarDays,
  ChevronRight,
  FileText,
  Heart,
  Home,
  Menu,
  Moon,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  User,
  X,
} from "lucide-react";

const mainNavigation = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: Home,
  },
  {
    label: "Mood",
    path: "/mood",
    icon: Heart,
  },
  {
    label: "Wellness",
    path: "/wellness",
    icon: Activity,
  },
  {
    label: "Daily Analysis",
    path: "/analysis",
    icon: Sparkles,
  },
  {
    label: "My Timeline",
    path: "/timeline",
    icon: CalendarDays,
  },
];

const personalNavigation = [
  {
    label: "AI Companion",
    path: "/companion",
    icon: Bot,
  },
  {
    label: "My Goals",
    path: "/goals",
    icon: Target,
  },
  {
    label: "Life Balance",
    path: "/balance",
    icon: BarChart3,
  },
  {
    label: "Reports",
    path: "/reports",
    icon: FileText,
  },
];

const bottomNavigation = [
  {
    label: "Profile",
    path: "/profile",
    icon: User,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
  {
    label: "Safety & Privacy",
    path: "/safety",
    icon: ShieldCheck,
  },
];

function Logo() {
  return (
    <NavLink to="/dashboard" className="logo">
      <span className="logo-mark">
        <Sparkles size={16} strokeWidth={2.5} />
      </span>

      <span>GuideME</span>
    </NavLink>
  );
}

function Sidebar({
  isOpen,
  closeSidebar,
}) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="side-top">
        <Logo />

        <button
          type="button"
          className="icon-btn mobile-only"
          onClick={closeSidebar}
          aria-label="Close navigation"
        >
          <X size={17} />
        </button>
      </div>

      <nav className="nav-group" aria-label="Main navigation">
        {mainNavigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={17} strokeWidth={2} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="nav-divider" />

      <nav className="nav-group" aria-label="Personal wellness">
        {personalNavigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={17} strokeWidth={2} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="nav-divider" />

      <nav className="nav-group" aria-label="Account">
        {bottomNavigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={17} strokeWidth={2} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="side-profile">
        <div className="avatar">SR</div>

        <div>
          <strong>Sathvika</strong>
          <small>Personal wellness</small>
        </div>

        <ChevronRight size={14} color="#8b9691" />
      </div>
    </aside>
  );
}

function getPageInformation(pathname) {
  if (pathname === "/dashboard") {
    return {
      eyebrow: "OVERVIEW",
      title: "Good morning, Sathvika",
    };
  }

  if (pathname === "/mood") {
    return {
      eyebrow: "WELLBEING",
      title: "How are you feeling?",
    };
  }

  if (pathname === "/wellness") {
    return {
      eyebrow: "WELLNESS",
      title: "Your wellness",
    };
  }

  if (pathname === "/analysis") {
    return {
      eyebrow: "PERSONAL INSIGHTS",
      title: "Daily analysis",
    };
  }

  if (pathname === "/timeline") {
    return {
      eyebrow: "YOUR DAY",
      title: "Daily timeline",
    };
  }

  if (pathname === "/companion") {
    return {
      eyebrow: "AI COMPANION",
      title: "Your companion",
    };
  }

  if (pathname === "/goals") {
    return {
      eyebrow: "PROGRESS",
      title: "My goals",
    };
  }

  if (pathname === "/balance") {
    return {
      eyebrow: "LIFE BALANCE",
      title: "Your balance",
    };
  }

  if (pathname === "/reports") {
    return {
      eyebrow: "REPORTS",
      title: "Wellness reports",
    };
  }

  if (pathname === "/profile") {
    return {
      eyebrow: "ACCOUNT",
      title: "Your profile",
    };
  }

  if (pathname === "/settings") {
    return {
      eyebrow: "ACCOUNT",
      title: "Settings",
    };
  }

  if (pathname === "/safety") {
    return {
      eyebrow: "PRIVACY",
      title: "Safety & privacy",
    };
  }

  return {
    eyebrow: "GUIDEME",
    title: "Your wellness",
  };
}

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const location = useLocation();

  const page = getPageInformation(location.pathname);

  const openSidebar = () => {
    setSidebarOpen(true);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button
          type="button"
          className="scrim"
          onClick={closeSidebar}
          aria-label="Close navigation"
        />
      )}

      <Sidebar
        isOpen={sidebarOpen}
        closeSidebar={closeSidebar}
      />

      <main className="main">
        <header className="topbar">
          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={openSidebar}
            aria-label="Open navigation"
          >
            <Menu size={18} />
          </button>

          <div>
            <span className="eyebrow">{page.eyebrow}</span>
            <h2>{page.title}</h2>
          </div>

          <div className="top-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Notifications"
            >
              <Sparkles size={16} />
            </button>

            <div className="avatar">SR</div>
          </div>
        </header>

        <section className="content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

