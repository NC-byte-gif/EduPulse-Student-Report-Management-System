import React, { useState } from "react";
import { GraduationCap, Eye, EyeOff } from "lucide-react";

const API_URL = "https://edupulse-backend-tux3.onrender.com/api";

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("student");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");

    if (loading) return;

    if (!username.trim() || !password || (mode === "register" && !name.trim())) {
      setError("Please complete all fields.");
      return;
    }

    if (mode === "register" && password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const endpoint = mode === "login"
        ? "/auth/login"
        : "/auth/register";

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name.trim(),
          username: username.trim(),
          password,
          role
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      if (mode === "register") {
        setMode("login");
        setPassword("");
        setName("");
        setError("Account created successfully! Please sign in.");
      } else {
        localStorage.setItem("edupulse_token", data.token);
        onLogin(data.user);
      }

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to server. Please check your backend."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-hero">
        <div className="hero-badge">
          SMART CAMPUS · CONNECTED LEARNING
        </div>

        <div className="hero-symbol">
          <GraduationCap size={34} />
        </div>

        <h1>
          Every learner.<br />
          <span>One clear picture.</span>
        </h1>

        <p>
          A unified space for student progress, attendance,
          fees, deadlines and meaningful communication
          between students, parents and teachers.
        </p>

        <div className="hero-foot">
          STUDENT REPORT MANAGEMENT SYSTEM
        </div>

        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
      </section>

      <section className="auth-side">
        <form className="auth-card" onSubmit={submit}>

          <div className="brand">
            <span className="brand-mark">
              <GraduationCap size={22} />
            </span>
            <span>EduPulse</span>
          </div>

          <div className="eyebrow">
            {mode === "login"
              ? "YOUR CAMPUS, CONNECTED"
              : "JOIN THE CAMPUS COMMUNITY"}
          </div>

          <h2>
            {mode === "login"
              ? "Welcome back"
              : "Create your account"}
          </h2>

          <p className="muted">
            {mode === "login"
              ? "Sign in to continue to your workspace."
              : "Register as a student, parent or teacher."}
          </p>

          <div className="form-field">
            <label>Login / account type</label>
            <select
              value={role}
              onChange={e => setRole(e.target.value)}
            >
              <option value="student">Student</option>
              <option value="parent">Parent</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>

          {mode === "register" && (
            <div className="form-field">
              <label>Full name</label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter your full name"
              />
            </div>
          )}

          <div className="form-field">
            <label>Username</label>
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
            />
          </div>

          <div className="form-field">
            <label>Password</label>

            <div className="password-wrap">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete={
                  mode === "login"
                    ? "current-password"
                    : "new-password"
                }
              />

              <button
                type="button"
                className="eye-button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Show password"
              >
                {showPassword
                  ? <EyeOff size={17} />
                  : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button
            className="primary-button wide"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign in →"
                : "Create account →"}
          </button>

          {error && (
            <div className={
              error.startsWith("Account created")
                ? "success-text"
                : "error-text"
            }>
              {error}
            </div>
          )}

          <div className="auth-toggle">
            {mode === "login"
              ? "New to EduPulse?"
              : "Already registered?"}

            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
            >
              {mode === "login"
                ? "Create an account"
                : "Sign in"}
            </button>
          </div>

          {mode === "register" && (
            <p className="fine-print">
              Your account is securely registered on the
              Student Report System backend.
            </p>
          )}

        </form>
      </section>
    </main>
  );
}
