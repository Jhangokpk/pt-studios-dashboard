import React, { useState, useMemo } from "react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from "recharts";

// ---------- design tokens ----------
const C = {
  ink: "#17171C",
  panel: "#1F2027",
  panelLight: "#26272F",
  paper: "#F3F1EA",
  coral: "#FF5470",
  teal: "#34D1BF",
  amber: "#FFB238",
  line: "#34353F",
  dim: "#8B8C97",
};

const GENRES = [
  { id: "bts", label: "Behind the shoot", color: C.coral },
  { id: "delivery", label: "Client delivery reel", color: C.teal },
  { id: "drone", label: "Aerial / drone shot", color: C.amber },
  { id: "ba", label: "Raw vs. graded (B/A)", color: "#9C8CFF" },
  { id: "testimonial", label: "Testimonial / review", color: "#6FCF97" },
  { id: "promo", label: "Booking promo / CTA", color: "#FF8AA6" },
];

const genreById = (id) => GENRES.find((g) => g.id === id) || GENRES[0];

// ---------- seed data ----------
function seedMonth(year, month) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const pattern = ["delivery", "bts", null, "drone", null, "ba", "testimonial"];
  const posts = {};
  for (let d = 1; d <= daysInMonth; d++) {
    const dow = new Date(year, month, d).getDay();
    const g = pattern[dow];
    if (g && Math.random() > 0.25) {
      posts[d] = {
        genre: g,
        title: genreById(g).label + " post",
        time: ["9:00 AM", "12:30 PM", "6:00 PM", "8:15 PM"][
          Math.floor(Math.random() * 4)
        ],
        status: d < 6 ? "posted" : "planned",
        engagement: d < 6 ? Math.round(2.2 + Math.random() * 5.5) : null,
      };
    }
  }
  return posts;
}

const today = new Date();
const YEAR = today.getFullYear();
const MONTH = today.getMonth();

const genrePerf = GENRES.map((g) => ({
  name: g.label.split(" / ")[0],
  full: g.label,
  rate: +(1.8 + Math.random() * 5.2).toFixed(1),
  color: g.color,
}));

const weeklyTrend = [
  { week: "W1", rate: 2.8 },
  { week: "W2", rate: 3.4 },
  { week: "W3", rate: 3.1 },
  { week: "W4", rate: 4.6 },
  { week: "W5", rate: 5.2 },
];

const bestTimes = [
  { slot: "9 AM", score: 3.1 },
  { slot: "12:30 PM", score: 4.4 },
  { slot: "6 PM", score: 5.8 },
  { slot: "8:15 PM", score: 6.6 },
];

// ---------- filmstrip frame (signature element) ----------
function Sprockets({ count = 6 }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "0 3px" }}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 3,
            height: 3,
            borderRadius: 1,
            background: C.ink,
            opacity: 0.5,
          }}
        />
      ))}
    </div>
  );
}

function DayFrame({ day, post, isSelected, onClick }) {
  const g = post ? genreById(post.genre) : null;
  return (
    <button
      onClick={onClick}
      style={{
        background: isSelected ? C.panelLight : C.panel,
        border: `1px solid ${isSelected ? C.coral : C.line}`,
        borderRadius: 3,
        padding: "4px 5px 5px",
        cursor: "pointer",
        textAlign: "left",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        minHeight: 74,
        transition: "border-color .15s",
        fontFamily: "inherit",
      }}
    >
      <Sprockets />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontSize: 11, color: C.dim, fontWeight: 600 }}>
          {String(day).padStart(2, "0")}
        </span>
        {post && (
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: g.color,
              marginTop: 3,
              boxShadow: post.status === "posted" ? `0 0 0 2px ${g.color}33` : "none",
            }}
          />
        )}
      </div>
      {post ? (
        <div style={{ fontSize: 9.5, color: C.paper, lineHeight: 1.25, opacity: 0.9 }}>
          {g.label}
          <div style={{ color: C.dim, marginTop: 1 }}>
            {post.status === "posted" ? `${post.engagement}% eng.` : post.time}
          </div>
        </div>
      ) : (
        <div style={{ fontSize: 9.5, color: C.line }}>—</div>
      )}
      <Sprockets />
    </button>
  );
}

// ---------- editor panel ----------
function Editor({ day, post, onSave, onDelete, onClose }) {
  const [genre, setGenre] = useState(post?.genre || GENRES[0].id);
  const [title, setTitle] = useState(post?.title || "");
  const [time, setTime] = useState(post?.time || "6:00 PM");
  const [status, setStatus] = useState(post?.status || "planned");

  return (
    <div
      style={{
        background: C.panel,
        border: `1px solid ${C.line}`,
        borderRadius: 6,
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, color: C.paper, fontWeight: 700 }}>
          Day {day}
        </span>
        <button onClick={onClose} style={{ background: "none", border: "none", color: C.dim, cursor: "pointer", fontSize: 13 }}>
          close
        </button>
      </div>

      <label style={{ fontSize: 10, color: C.dim, letterSpacing: 0.5, textTransform: "uppercase" }}>
        Content pattern / genre
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          style={{
            display: "block", width: "100%", marginTop: 6, padding: "8px 10px",
            background: C.ink, border: `1px solid ${C.line}`, borderRadius: 4,
            color: C.paper, fontSize: 13,
          }}
        >
          {GENRES.map((g) => (
            <option key={g.id} value={g.id}>{g.label}</option>
          ))}
        </select>
      </label>

      <label style={{ fontSize: 10, color: C.dim, letterSpacing: 0.5, textTransform: "uppercase" }}>
        Working title / hook
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. 3 mistakes beginners make"
          style={{
            display: "block", width: "100%", marginTop: 6, padding: "8px 10px",
            background: C.ink, border: `1px solid ${C.line}`, borderRadius: 4,
            color: C.paper, fontSize: 13, boxSizing: "border-box",
          }}
        />
      </label>

      <div style={{ display: "flex", gap: 10 }}>
        <label style={{ fontSize: 10, color: C.dim, letterSpacing: 0.5, textTransform: "uppercase", flex: 1 }}>
          Post time
          <input
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={{
              display: "block", width: "100%", marginTop: 6, padding: "8px 10px",
              background: C.ink, border: `1px solid ${C.line}`, borderRadius: 4,
              color: C.paper, fontSize: 13, boxSizing: "border-box",
            }}
          />
        </label>
        <label style={{ fontSize: 10, color: C.dim, letterSpacing: 0.5, textTransform: "uppercase", flex: 1 }}>
          Status
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{
              display: "block", width: "100%", marginTop: 6, padding: "8px 10px",
              background: C.ink, border: `1px solid ${C.line}`, borderRadius: 4,
              color: C.paper, fontSize: 13,
            }}
          >
            <option value="planned">Planned</option>
            <option value="posted">Posted</option>
          </select>
        </label>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
        <button
          onClick={() => onSave({ genre, title: title || genreById(genre).label + " post", time, status, engagement: post?.engagement ?? (status === "posted" ? +(2 + Math.random() * 5).toFixed(1) : null) })}
          style={{
            flex: 1, padding: "9px 0", background: C.coral, border: "none",
            borderRadius: 4, color: C.ink, fontWeight: 700, fontSize: 12.5, cursor: "pointer",
            letterSpacing: 0.3, textTransform: "uppercase",
          }}
        >
          Save post
        </button>
        {post && (
          <button
            onClick={onDelete}
            style={{
              padding: "9px 14px", background: "none", border: `1px solid ${C.line}`,
              borderRadius: 4, color: C.dim, fontSize: 12.5, cursor: "pointer",
            }}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

// ---------- main ----------
const STORAGE_KEY = "pt-studios-posts-v1";

export default function Dashboard() {
  const [tab, setTab] = useState("calendar");
  const [posts, setPosts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn("Could not read saved posts:", e);
    }
    return seedMonth(YEAR, MONTH);
  });
  const [selectedDay, setSelectedDay] = useState(null);

  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch (e) {
      console.warn("Could not save posts:", e);
    }
  }, [posts]);

  const daysInMonth = new Date(YEAR, MONTH + 1, 0).getDate();
  const firstDow = new Date(YEAR, MONTH, 1).getDay();
  const monthName = today.toLocaleString("default", { month: "long" });

  const stats = useMemo(() => {
    const list = Object.values(posts);
    const postedList = list.filter((p) => p.status === "posted");
    const avgEng = postedList.length
      ? (postedList.reduce((s, p) => s + p.engagement, 0) / postedList.length).toFixed(1)
      : "—";
    const byGenre = {};
    list.forEach((p) => { byGenre[p.genre] = (byGenre[p.genre] || 0) + 1; });
    const topGenreId = Object.keys(byGenre).sort((a, b) => byGenre[b] - byGenre[a])[0];
    return {
      total: list.length,
      posted: postedList.length,
      avgEng,
      topGenre: topGenreId ? genreById(topGenreId).label : "—",
    };
  }, [posts]);

  const savePost = (day, data) => {
    setPosts((p) => ({ ...p, [day]: data }));
    setSelectedDay(null);
  };
  const deletePost = (day) => {
    setPosts((p) => { const n = { ...p }; delete n[day]; return n; });
    setSelectedDay(null);
  };

  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div style={{
      background: C.ink, minHeight: "100%", padding: "28px 24px",
      fontFamily: "'Inter', -apple-system, sans-serif", color: C.paper,
      boxSizing: "border-box",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-thumb { background: ${C.line}; border-radius: 3px; }
      `}</style>

      {/* header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 22, flexWrap: "wrap", gap: 14 }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: 2, color: C.coral, fontWeight: 600, marginBottom: 4 }}>
            PT STUDIOS — CONTENT OPS
          </div>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 26, fontWeight: 700 }}>
            {monthName} {YEAR} — Capturing Moments, Creating Impact.
          </div>
        </div>
        <div style={{ display: "flex", background: C.panel, borderRadius: 5, border: `1px solid ${C.line}`, padding: 3 }}>
          {[["calendar", "Calendar"], ["analytics", "Analytics"]].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                padding: "7px 16px", borderRadius: 3, border: "none", cursor: "pointer",
                fontSize: 12.5, fontWeight: 600, letterSpacing: 0.3,
                background: tab === id ? C.coral : "transparent",
                color: tab === id ? C.ink : C.dim,
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === "calendar" && (
        <div style={{ display: "grid", gridTemplateColumns: selectedDay ? "1fr 280px" : "1fr", gap: 20, alignItems: "start" }}>
          <div>
            {/* legend */}
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 14 }}>
              {GENRES.map((g) => (
                <div key={g.id} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: C.dim }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: g.color }} />
                  {g.label}
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, marginBottom: 6 }}>
              {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => (
                <div key={d} style={{ fontSize: 10, color: C.dim, textAlign: "center", letterSpacing: 1 }}>{d}</div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
              {cells.map((day, i) =>
                day ? (
                  <DayFrame
                    key={i}
                    day={day}
                    post={posts[day]}
                    isSelected={selectedDay === day}
                    onClick={() => setSelectedDay(day)}
                  />
                ) : (
                  <div key={i} />
                )
              )}
            </div>
          </div>

          {selectedDay && (
            <Editor
              day={selectedDay}
              post={posts[selectedDay]}
              onSave={(data) => savePost(selectedDay, data)}
              onDelete={() => deletePost(selectedDay)}
              onClose={() => setSelectedDay(null)}
            />
          )}
        </div>
      )}

      {tab === "analytics" && (
        <div>
          {/* stat strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 22 }}>
            {[
              ["Posts this month", stats.total],
              ["Posted / logged", stats.posted],
              ["Avg. engagement", stats.avgEng + (stats.avgEng !== "—" ? "%" : "")],
              ["Top genre", stats.topGenre],
            ].map(([label, val]) => (
              <div key={label} style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 6, padding: "14px 16px" }}>
                <div style={{ fontSize: 10, color: C.dim, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700 }}>{val}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 6, padding: 16 }}>
              <div style={{ fontSize: 11, color: C.dim, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 12 }}>
                Engagement rate by genre
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={genrePerf}>
                  <CartesianGrid strokeDasharray="2 4" stroke={C.line} vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: C.dim, fontSize: 10 }} axisLine={{ stroke: C.line }} tickLine={false} />
                  <YAxis tick={{ fill: C.dim, fontSize: 10 }} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip
                    contentStyle={{ background: C.panelLight, border: `1px solid ${C.line}`, borderRadius: 4, fontSize: 12 }}
                    labelStyle={{ color: C.paper }}
                    formatter={(v) => [v + "%", "Engagement"]}
                  />
                  <Bar dataKey="rate" radius={[3, 3, 0, 0]}>
                    {genrePerf.map((g, i) => <Cell key={i} fill={g.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 6, padding: 16 }}>
              <div style={{ fontSize: 11, color: C.dim, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 12 }}>
                Weekly growth trend
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={weeklyTrend}>
                  <CartesianGrid strokeDasharray="2 4" stroke={C.line} vertical={false} />
                  <XAxis dataKey="week" tick={{ fill: C.dim, fontSize: 10 }} axisLine={{ stroke: C.line }} tickLine={false} />
                  <YAxis tick={{ fill: C.dim, fontSize: 10 }} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip
                    contentStyle={{ background: C.panelLight, border: `1px solid ${C.line}`, borderRadius: 4, fontSize: 12 }}
                    formatter={(v) => [v + "%", "Avg. engagement"]}
                  />
                  <Line type="monotone" dataKey="rate" stroke={C.teal} strokeWidth={2.5} dot={{ fill: C.teal, r: 3.5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 6, padding: 16 }}>
            <div style={{ fontSize: 11, color: C.dim, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 12 }}>
              Best posting times
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              {bestTimes.map((t) => (
                <div key={t.slot} style={{ flex: 1, textAlign: "center" }}>
                  <div style={{
                    height: 60, display: "flex", alignItems: "flex-end", justifyContent: "center",
                  }}>
                    <div style={{
                      width: "60%", height: `${(t.score / 7) * 100}%`,
                      background: t.score >= 6 ? C.coral : t.score >= 4 ? C.amber : C.teal,
                      borderRadius: "3px 3px 0 0", minHeight: 6,
                    }} />
                  </div>
                  <div style={{ fontSize: 11, marginTop: 6, color: C.paper }}>{t.slot}</div>
                  <div style={{ fontSize: 10, color: C.dim }}>{t.score}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
