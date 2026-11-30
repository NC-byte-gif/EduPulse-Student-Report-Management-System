import React from "react";
import { LayoutDashboard, ChartNoAxesColumnIncreasing, ClipboardCheck, BookOpen, Wallet, CalendarClock, Award, MessageCircle, UserRound, LogOut, X, GraduationCap } from "lucide-react";

const groups = [
  { label: "WORKSPACE", items: [
    ["dashboard","Overview",LayoutDashboard],["performance","Performance",ChartNoAxesColumnIncreasing],["attendance","Attendance",ClipboardCheck],["marks","Marks & Results",BookOpen]
  ]},
  { label: "STUDENT SERVICES", items: [
    ["fees","Fees & Payments",Wallet],["deadlines","Deadlines",CalendarClock],["events","Events & Certificates",Award],["messages","Messages",MessageCircle]
  ]},
  { label: "ACCOUNT", items: [["profile","My Profile",UserRound]] }
];
export default function Sidebar({ active, setActive, theme, toggleTheme, logout, open, close }) {
  return <><div className={`sidebar-backdrop ${open?"show":""}`} onClick={close}/><aside className={`sidebar ${open?"sidebar-open":""}`}>
    <div className="sidebar-brand"><div className="brand"><span className="brand-mark"><GraduationCap size={22}/></span><span>EduPulse</span></div><button className="mobile-close" onClick={close}><X size={19}/></button><small>STUDENT MANAGEMENT</small></div>
    <nav>{groups.map(group=><div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(([id,label,Icon])=><button key={id} className={`nav-item ${active===id?"selected":""}`} onClick={()=>{setActive(id);close();}}><Icon size={18}/><span>{label}</span>{active===id&&<i/>}</button>)}</div>)}</nav>
    <div className="sidebar-bottom"><button className="nav-item" onClick={toggleTheme}><span className="nav-emoji">{theme==="dark"?"☀":"◐"}</span><span>Switch to {theme==="dark"?"light":"dark"} mode</span></button><button className="nav-item logout-link" onClick={logout}><LogOut size={18}/><span>Sign out</span></button><div className="sidebar-version">EDUPULSE WEB · DEMO</div></div>
  </aside></>;
}