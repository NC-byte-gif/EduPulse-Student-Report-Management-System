import React, { useEffect, useState } from "react";
import Auth from "./components/Auth";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { initialDeadlines } from "./data";
import {
  Dashboard,
  Performance,
  Attendance,
  Marks,
  Deadlines,
  Fees,
  Events,
  Messages,
  Profile
} from "./components/Pages";

const API_URL = "http://localhost:5000/api";

const titles = {
  dashboard: "Overview",
  performance: "Performance",
  attendance: "Attendance",
  marks: "Marks & Results",
  fees: "Fees & Payments",
  deadlines: "Deadlines",
  events: "Events & Certificates",
  messages: "Messages",
  profile: "My Profile"
};

export default function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [active, setActive] = useState("dashboard");

  const [theme, setTheme] = useState(
    () => localStorage.getItem("edupulse_theme") || "light"
  );

  const [menuOpen, setMenuOpen] = useState(false);

  const [deadlines, setDeadlines] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("edupulse_deadlines")) || initialDeadlines;
    } catch {
      return initialDeadlines;
    }
  });

  // Restore login session from backend
  useEffect(() => {
    async function checkLogin() {
      const token = localStorage.getItem("edupulse_token");

      if (!token) {
        setCheckingAuth(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error("Session expired");
        }

        const data = await response.json();
        setUser(data.user);
      } catch {
        localStorage.removeItem("edupulse_token");
        setUser(null);
      } finally {
        setCheckingAuth(false);
      }
    }

    checkLogin();
  }, []);

  // Theme settings
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("edupulse_theme", theme);
  }, [theme]);

  // Save deadlines
  useEffect(() => {
    localStorage.setItem(
      "edupulse_deadlines",
      JSON.stringify(deadlines)
    );
  }, [deadlines]);

  function logout() {
    localStorage.removeItem("edupulse_token");
    setUser(null);
    setActive("dashboard");
    setMenuOpen(false);
  }

  function toggleTheme() {
    setTheme(current =>
      current === "light" ? "dark" : "light"
    );
  }

  if (checkingAuth) {
    return <div className="auth-layout">Checking login session...</div>;
  }

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  const pageProps = {
    dark: theme === "dark"
  };

  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        setActive={setActive}
        theme={theme}
        toggleTheme={toggleTheme}
        logout={logout}
        open={menuOpen}
        close={() => setMenuOpen(false)}
      />

      <main className="main-content">
        <Topbar
          title={titles[active]}
          user={user}
          theme={theme}
          toggleTheme={toggleTheme}
          openMenu={() => setMenuOpen(true)}
        />

        <div className="page-content">
          {active === "dashboard" && (
            <Dashboard
              user={user}
              deadlines={deadlines}
              setPage={setActive}
              dark={pageProps.dark}
            />
          )}

          {active === "performance" && (
            <Performance dark={pageProps.dark} />
          )}

          {active === "attendance" && <Attendance />}
          {active === "marks" && <Marks />}
          {active === "fees" && <Fees />}

          {active === "deadlines" && (
            <Deadlines
              deadlines={deadlines}
              setDeadlines={setDeadlines}
            />
          )}

          {active === "events" && <Events />}
          {active === "messages" && <Messages />}
          {active === "profile" && <Profile user={user} />}

          <footer className="app-footer">
            © 2026 EduPulse · Student Report Management System
            <span>Built with React + CSS</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
