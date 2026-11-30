
import React, { useState, useEffect } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Plus,
  TrendingUp,
  Wallet,
  Users,
  BookOpenCheck,
  Download,
  CreditCard,
  Receipt,
  GraduationCap
} from "lucide-react";

import { TrendChart, SubjectChart } from "./ChartPanel";
import { subjects } from "../data";

const money = n =>
  "₹" + Number(n).toLocaleString("en-IN");

const prettyDate = s =>
  new Date(s + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

function Card({ children, className = "" }) {
  return <div className={`panel-card ${className}`}>{children}</div>;
}

function SectionHead({ title, sub, action }) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {sub && <p className="muted">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

function Stat({ label, value, note, Icon, tone }) {
  return (
    <Card className="stat-card">
      <div className="stat-row">
        <span>{label}</span>
        <span className={`stat-icon ${tone}`}>
          <Icon size={18} />
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{note}</div>
    </Card>
  );
}

function DeadlineRows({ deadlines, toggleDeadline, limit }) {
  const list = deadlines
    .filter(d => !d.completed)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, limit || 99);

  return list.length ? (
    list.map(d => (
      <div className="deadline-row" key={d.id}>
        <div className="date-tile">
          <b>{new Date(d.date + "T00:00:00").getDate()}</b>
          <span>
            {new Date(d.date + "T00:00:00")
              .toLocaleDateString("en-IN", { month: "short" })
              .toUpperCase()}
          </span>
        </div>

        <div className="deadline-detail">
          <strong>{d.title}</strong>
          <small>Due {prettyDate(d.date)}</small>
        </div>

        <span className="tag-warning">Pending</span>

        {toggleDeadline && (
          <button
            className="text-button"
            onClick={() => toggleDeadline(d.id)}
          >
            Complete
          </button>
        )}
      </div>
    ))
  ) : (
    <div className="empty-state">
      <CheckCircle2 size={22} />
      You're all caught up!
    </div>
  );
}

// DASHBOARD
export function Dashboard({
  user,
  deadlines,
  toggleDeadline,
  setPage,
  dark
}) {
  return (
    <>
      <div className="welcome-banner">
        <div>
          <span className="welcome-kicker">YOUR ACADEMIC SPACE</span>

          <h2>
            Good to see you, {user.name.split(" ")[0]} <span>✦</span>
          </h2>

          <p>
            Here’s a snapshot of your learning journey and what needs
            your attention.
          </p>

          <div className="welcome-actions">
            <button
              className="white-button"
              onClick={() => setPage("performance")}
            >
              View performance <ArrowUpRight size={16} />
            </button>

            <span className="welcome-status">
              <i /> All systems looking good
            </span>
          </div>
        </div>

        <div className="welcome-art">
          <div className="art-circle">🎓</div>
          <div className="art-orbit orbit-a" />
          <div className="art-orbit orbit-b" />
        </div>
      </div>

      <div className="stats-grid">
        <Stat
          label="Attendance"
          value="92%"
          note="↑ 2.5% from last month"
          Icon={CalendarDays}
          tone="purple"
        />

        <Stat
          label="Average score"
          value="86.4%"
          note="Across 5 subjects"
          Icon={TrendingUp}
          tone="green"
        />

        <Stat
          label="Pending fees"
          value={money(2500)}
          note="Sample balance"
          Icon={Wallet}
          tone="orange"
        />

        <Stat
          label="Upcoming tasks"
          value={deadlines.filter(d => !d.completed).length}
          note="Deadlines to complete"
          Icon={Clock3}
          tone="pink"
        />
      </div>

      <div className="content-grid dashboard-grid">
        <Card>
          <SectionHead
            title="Academic performance"
            sub="Your average marks over recent months"
            action={
              <button
                className="text-button"
                onClick={() => setPage("performance")}
              >
                Full report <ArrowUpRight size={15} />
              </button>
            }
          />

          <div className="chart-area">
            <TrendChart dark={dark} />
          </div>
        </Card>

        <Card>
          <SectionHead
            title="Upcoming deadlines"
            sub="Stay ahead of your schedule"
            action={
              <button
                className="text-button"
                onClick={() => setPage("deadlines")}
              >
                See all
              </button>
            }
          />

          <DeadlineRows deadlines={deadlines} limit={3} />
        </Card>
      </div>

      <div className="content-grid lower-grid">
        <Card>
          <SectionHead
            title="Subject snapshot"
            sub="Latest scores by subject"
          />

          <div className="subject-list">
            {subjects.map(s => (
              <div className="subject-line" key={s.name}>
                <span>{s.name}</span>
                <div className="progress-track">
                  <i
                    style={{
                      width: s.score + "%",
                      background: s.color
                    }}
                  />
                </div>
                <b>{s.score}%</b>
              </div>
            ))}
          </div>
        </Card>

        <Card className="tip-card">
          <div className="tip-icon">
            <BookOpenCheck size={22} />
          </div>

          <h3>A little progress every day adds up.</h3>

          <p>
            Review your upcoming tasks and keep your learning streak
            going. Consistency is the key to strong results.
          </p>

          <button
            className="text-button"
            onClick={() => setPage("deadlines")}
          >
            Manage my tasks <ArrowUpRight size={15} />
          </button>
        </Card>
      </div>
    </>
  );
}

// PERFORMANCE
export function Performance({ dark }) {
  return (
    <>
      <SectionHead
        title="Performance analytics"
        sub="Understand your progress subject by subject."
      />

      <div className="stats-grid compact-stats">
        <Stat
          label="Overall average"
          value="86.4%"
          note="Very good progress"
          Icon={TrendingUp}
          tone="green"
        />

        <Stat
          label="Highest subject"
          value="94%"
          note="Mathematics"
          Icon={BookOpenCheck}
          tone="purple"
        />

        <Stat
          label="Subjects tracked"
          value="5"
          note="Current semester"
          Icon={Users}
          tone="orange"
        />

        <Stat
          label="Grade"
          value="A"
          note="Overall standing"
          Icon={CheckCircle2}
          tone="pink"
        />
      </div>

      <div className="content-grid">
        <Card>
          <SectionHead
            title="Subject-wise marks"
            sub="Scores out of 100"
          />
          <div className="large-chart">
            <SubjectChart dark={dark} />
          </div>
        </Card>

        <Card>
          <SectionHead
            title="Progress trend"
            sub="Average score by month"
          />
          <div className="large-chart">
            <TrendChart dark={dark} />
          </div>
        </Card>
      </div>

      <Card className="table-card">
        <SectionHead
          title="Subject breakdown"
          sub="Current assessment results"
        />

        <DataTable
          headers={["Subject", "Internal", "External", "Total", "Grade"]}
          rows={subjects.map((s, i) => [
            s.name,
            [28, 27, 25, 24, 26][i],
            [66, 64, 60, 57, 55][i],
            s.score,
            s.score >= 90 ? "A+" : "A"
          ])}
        />
      </Card>
    </>
  );
}

// ATTENDANCE
export function Attendance() {
  return (
    <>
      <SectionHead
        title="Attendance records"
        sub="Monthly attendance overview."
      />

      <Card className="table-card">
        <DataTable
          headers={["Month", "Present", "Absent", "Attendance", "Status"]}
          rows={[
            ["August", 24, 2, "92.3%", "Good"],
            ["September", 23, 2, "92.0%", "Good"],
            ["October", 22, 1, "95.7%", "Excellent"],
            ["November", 18, 3, "85.7%", "Monitor"]
          ]}
        />
      </Card>
    </>
  );
}

// MARKS
export function Marks() {
  return (
    <>
      <SectionHead
        title="Marks & results"
        sub="Subject-wise internal and external assessment."
      />

      <Card className="table-card">
        <DataTable
          headers={["Subject", "Internal", "External", "Total", "Grade"]}
          rows={subjects.map((s, i) => [
            s.name,
            [28, 27, 25, 24, 26][i],
            [66, 64, 60, 57, 55][i],
            s.score,
            s.score >= 90 ? "A+" : "A"
          ])}
        />
      </Card>
    </>
  );
}

// DATA TABLE
function DataTable({ headers, rows }) {
  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            {headers.map(h => <th key={h}>{h}</th>)}
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((v, j) => (
                <td key={j}>
                  {j === r.length - 1 &&
                  ["Good", "Excellent", "Monitor"].includes(v) ? (
                    <span
                      className={`status-pill ${
                        v === "Monitor" ? "pending" : ""
                      }`}
                    >
                      {v}
                    </span>
                  ) : v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// DEADLINES
export function Deadlines({ deadlines, setDeadlines }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  function add(e) {
    e.preventDefault();

    if (!title.trim() || !date) return;

    setDeadlines(old => [
      ...old,
      {
        id: Date.now(),
        title: title.trim(),
        date,
        completed: false
      }
    ]);

    setTitle("");
    setDate("");
  }

  function toggle(id) {
    setDeadlines(old =>
      old.map(d =>
        d.id === id ? { ...d, completed: !d.completed } : d
      )
    );
  }

  return (
    <>
      <SectionHead
        title="Deadlines & reminders"
        sub="Assignments, exams and project submissions in one place."
      />

      <Card className="add-deadline-card">
        <form className="deadline-form" onSubmit={add}>
          <div className="form-field">
            <label>Task or deadline title</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Submit mathematics assignment"
              required
            />
          </div>

          <div className="form-field">
            <label>Due date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              required
            />
          </div>

          <button className="primary-button" type="submit">
            <Plus size={17} /> Add deadline
          </button>
        </form>
      </Card>

      <Card className="table-card">
        <SectionHead
          title="Your task list"
          sub={`${deadlines.filter(d => !d.completed).length} pending · ${
            deadlines.filter(d => d.completed).length
          } completed`}
        />

        <DeadlineRows
          deadlines={deadlines}
          toggleDeadline={toggle}
        />

        {deadlines
          .filter(d => d.completed)
          .map(d => (
            <div className="deadline-row completed-row" key={d.id}>
              <div className="date-tile completed-tile">
                <CheckCircle2 size={19} />
              </div>

              <div className="deadline-detail">
                <strong>{d.title}</strong>
                <small>Completed · {prettyDate(d.date)}</small>
              </div>

              <span className="tag-success">Completed</span>

              <button
                className="text-button"
                onClick={() => toggle(d.id)}
              >
                Undo
              </button>
            </div>
          ))}
      </Card>
    </>
  );
}

// DOWNLOAD PAYMENT RECEIPT
function downloadReceipt(payment) {
  const receiptText = `
EDUPULSE - PAYMENT RECEIPT
================================

Payment ID: ${payment.paymentId}
Order ID: ${payment.orderId}
Student ID: ${payment.userId}

Amount: ${money(payment.amount)}
Currency: ${payment.currency}
Payment Method: ${payment.method || "Razorpay"}
Payment Status: ${payment.status}

Date: ${new Date(payment.createdAt).toLocaleString("en-IN")}

Thank you for your payment.
EduPulse Student Management System
`;

  const blob = new Blob([receiptText], {
    type: "text/plain;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `EduPulse-Receipt-${payment.paymentId}.txt`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

// FEES AND PAYMENTS
export function Fees() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [payments, setPayments] = useState([]);
  const [feeCategory, setFeeCategory] = useState("Examination Fee");

  const token = localStorage.getItem("edupulse_token");

  // SAMPLE FEE STRUCTURE
  // Replace with real fee records when the fee database is implemented.
  const feeStructure = [
    {
      name: "Tuition Fee",
      amount: 5000,
      paid: 5000,
      icon: GraduationCap
    },
    {
      name: "Event Fee",
      amount: 500,
      paid: 500,
      icon: CalendarDays
    },
    {
      name: "Examination Fee",
      amount: 2500,
      paid: 0,
      icon: BookOpenCheck
    },
    {
      name: "Library Fee",
      amount: 1000,
      paid: 0,
      icon: BookOpenCheck
    }
  ];

  const totalFees = feeStructure.reduce(
    (sum, fee) => sum + fee.amount,
    0
  );

  const paidFees = feeStructure.reduce(
    (sum, fee) => sum + fee.paid,
    0
  );

  const pendingFees = totalFees - paidFees;

  // Load real verified payment history
  async function loadHistory() {
    if (!token) return;

    try {
      const response = await fetch(
        "https://edupulse-backend-tux3.onrender.com/api/payments/history",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) {
        throw new Error("Unable to load payment history");
      }

      const data = await response.json();
      setPayments(data.payments || []);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadHistory();
  }, []);

  // Razorpay payment
  async function pay(e) {
    e.preventDefault();

    if (!token) {
      setMessage("Please log in again.");
      return;
    }

    if (feeCategory !== "Examination Fee") {
      setMessage(
        "The current backend payment integration supports the ₹2,500 examination fee only."
      );
      return;
    }

    setLoading(true);
    setMessage("Connecting to Razorpay...");

    try {
      // Load Razorpay Checkout
      if (!window.Razorpay) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");

          script.src =
            "https://checkout.razorpay.com/v1/checkout.js";

          script.onload = resolve;
          script.onerror = () =>
            reject(new Error("Unable to load Razorpay Checkout."));

          document.body.appendChild(script);
        });
      }

      // Create order using backend
      const orderResponse = await fetch(
        "https://edupulse-backend-tux3.onrender.com/api/payments/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({})
        }
      );

      const order = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(
          order.message || "Could not create payment order."
        );
      }

      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "EduPulse",
        description: feeCategory,
        order_id: order.orderId,

        handler: async function (response) {
          try {
            setMessage("Verifying your payment...");

            const verifyResponse = await fetch(
              "https://edupulse-backend-tux3.onrender.com/api/payments/verify",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(response)
              }
            );

            const result = await verifyResponse.json();

            if (!verifyResponse.ok) {
              throw new Error(
                result.message || "Payment verification failed."
              );
            }

            setMessage(
              "Payment successful! Your payment has been verified."
            );

            await loadHistory();
          } catch (error) {
            setMessage(error.message);
          }
        },

        modal: {
          ondismiss: function () {
            setMessage(
              "Payment window closed. No successful payment was recorded."
            );
          }
        },

        theme: {
          color: "#6558e8"
        }
      };

      const checkout = new window.Razorpay(options);

      checkout.on("payment.failed", function (response) {
        setMessage(
          response.error?.description ||
            "Payment failed. Please try again."
        );
      });

      checkout.open();
      setLoading(false);
    } catch (error) {
      setMessage(error.message || "Unable to start payment.");
      setLoading(false);
    }
  }

  return (
    <>
      <SectionHead
        title="Fees & payments"
        sub="Manage your academic fees and payment transactions."
      />

      {/* SUMMARY CARDS */}
      <div className="stats-grid compact-stats">
        <Stat
          label="Total fees"
          value={money(totalFees)}
          note="Sample fee structure"
          Icon={Wallet}
          tone="purple"
        />

        <Stat
          label="Paid fees"
          value={money(paidFees)}
          note="Illustrative paid amount"
          Icon={CheckCircle2}
          tone="green"
        />

        <Stat
          label="Pending fees"
          value={money(pendingFees)}
          note="Illustrative balance"
          Icon={Clock3}
          tone="orange"
        />

        <Stat
          label="Verified transactions"
          value={payments.length}
          note="Backend payment records"
          Icon={Receipt}
          tone="pink"
        />
      </div>

      {/* FEE PROGRESS */}
      <Card>
        <SectionHead
          title="Fee payment progress"
          sub="Illustrative fee structure"
        />

        <div
          style={{
            height: "12px",
            background: "var(--border-color, #e8e8ee)",
            borderRadius: "20px",
            overflow: "hidden",
            margin: "18px 0"
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${(paidFees / totalFees) * 100}%`,
              background: "#22a06b",
              borderRadius: "20px"
            }}
          />
        </div>

        <p className="muted">
          {Math.round((paidFees / totalFees) * 100)}% of the
          illustrative total fee structure is marked as paid.
        </p>
      </Card>

      {/* FEE BREAKDOWN */}
      <Card className="table-card">
        <SectionHead
          title="Fee breakdown"
          sub="Sample academic fee categories"
        />

        <DataTable
          headers={["Fee category", "Total fee", "Paid", "Pending", "Status"]}
          rows={feeStructure.map(fee => [
            fee.name,
            money(fee.amount),
            money(fee.paid),
            money(fee.amount - fee.paid),
            fee.paid >= fee.amount ? "Paid" : "Pending"
          ])}
        />
      </Card>

      {/* PAYMENT AREA */}
      <div className="content-grid">
        <Card>
          <SectionHead
            title="Make a payment"
            sub="Secure Razorpay Test Mode checkout"
          />

          <div className="fee-amount-label">
            PENDING EXAMINATION FEE
          </div>

          <div className="fee-amount">
            {money(2500)}
          </div>

          <p className="muted">
            Test payment amount: ₹2,500.
          </p>

          <form onSubmit={pay}>
            <div className="form-field">
              <label>Fee category</label>

              <select
                value={feeCategory}
                onChange={e => {
                  setFeeCategory(e.target.value);
                  setMessage("");
                }}
              >
                <option>Examination Fee</option>
                <option>Tuition Fee</option>
                <option>Event Fee</option>
                <option>Library Fee</option>
              </select>
            </div>

            <div className="form-field">
              <label>Amount (₹)</label>
              <input value="2500" readOnly />
            </div>

            <div className="form-field">
              <label>Payment gateway</label>
              <input value="Razorpay Secure Checkout" readOnly />
            </div>

            <button
              className="primary-button"
              type="submit"
              disabled={loading}
            >
              <CreditCard size={17} />
              {loading ? "Please wait..." : "Pay ₹2,500"}
            </button>

            {message && (
              <div className="notice success-notice">
                {message}
              </div>
            )}
          </form>

          <div className="notice">
            Razorpay Test Mode is being used. Use only test payment
            details. No real money should be charged.
          </div>
        </Card>

        {/* PAYMENT HISTORY */}
        <Card>
          <SectionHead
            title="Payment history"
            sub="Verified transactions from your account"
            action={
              <button
                className="text-button"
                onClick={loadHistory}
              >
                Refresh
              </button>
            }
          />

          <div className="payment-history">
            {payments.length === 0 ? (
              <div className="empty-state">
                <Receipt size={22} />
                No verified payments yet.
              </div>
            ) : (
              payments.map(payment => (
                <div
                  key={payment.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                    padding: "12px 0"
                  }}
                >
                  <span className="payment-icon">
                    <Wallet size={18} />
                  </span>

                  <div style={{ flex: 1, minWidth: "100px" }}>
                    <b>Fee payment</b>
                    <small>
                      {new Date(payment.createdAt).toLocaleDateString(
                        "en-IN"
                      )}
                    </small>
                    <small>
                      ID: {payment.paymentId}
                    </small>
                  </div>

                  <strong>{money(payment.amount)}</strong>

                  <span className="status-pill">
                    Paid
                  </span>

                  <button
                    className="text-button"
                    onClick={() => downloadReceipt(payment)}
                    title="Download receipt"
                  >
                    <Download size={16} />
                  </button>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </>
  );
}

// EVENTS
export function Events() {
  return (
    <>
      <SectionHead
        title="Events & certificates"
        sub="Activities, achievements and participation records."
      />

      <div className="content-grid">
        <Card>
          <SectionHead title="Upcoming events" />

          <EventRow
            date="05 DEC"
            title="Annual Tech Fest"
            desc="Innovation and project showcase"
          />

          <EventRow
            date="12 DEC"
            title="Campus Hackathon"
            desc="Build and present your ideas"
          />

          <EventRow
            date="18 DEC"
            title="Career guidance session"
            desc="Explore future opportunities"
          />
        </Card>

        <Card>
          <SectionHead title="Achievements" />

          <EventRow
            date="★"
            title="Hackathon participation"
            desc="Demo certificate record"
          />

          <EventRow
            date="✦"
            title="Academic excellence"
            desc="Achievement showcase"
          />
        </Card>
      </div>
    </>
  );
}

function EventRow({ date, title, desc }) {
  return (
    <div className="event-row">
      <div className="event-date">{date}</div>

      <div>
        <b>{title}</b>
        <small>{desc}</small>
      </div>

      <span className="tag-warning">Upcoming</span>
    </div>
  );
}

// MESSAGES
export function Messages() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState([]);

  function submit(e) {
    e.preventDefault();

    if (!message.trim()) return;

    setSent(old => [
      {
        id: Date.now(),
        text: message.trim(),
        date: new Date().toLocaleString()
      },
      ...old
    ]);

    setMessage("");
  }

  return (
    <>
      <SectionHead
        title="Parent–teacher interaction"
        sub="Send a message in this local prototype."
      />

      <Card className="message-card">
        <form onSubmit={submit}>
          <div className="form-field">
            <label>Write a message</label>

            <textarea
              rows="4"
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Type your message here..."
            />
          </div>

          <button className="primary-button" type="submit">
            Send message
          </button>
        </form>

        <div className="notice">
          Messages are kept in this page's temporary React state.
          Real communication requires a backend service.
        </div>

        {sent.map(m => (
          <div className="message-item" key={m.id}>
            <div className="avatar">Y</div>

            <div>
              <b>You</b>
              <small>{m.date}</small>
              <p>{m.text}</p>
            </div>
          </div>
        ))}
      </Card>
    </>
  );
}

// PROFILE
export function Profile({ user }) {
  return (
    <>
      <SectionHead
        title="My profile"
        sub="Your account information."
      />

      <Card className="profile-card">
        <div className="profile-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <h2>{user.name}</h2>

        <span className="role-chip">{user.role}</span>

        <div className="profile-details">
          <div>
            <small>USERNAME</small>
            <b>{user.username}</b>
          </div>

          <div>
            <small>ACCOUNT TYPE</small>
            <b>
              {user.role.charAt(0).toUpperCase() +
                user.role.slice(1)}
            </b>
          </div>

          <div>
            <small>PLATFORM</small>
            <b>EduPulse Web Demo</b>
          </div>
        </div>
      </Card>
    </>
  );
}
