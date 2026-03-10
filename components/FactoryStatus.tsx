"use client";
import { motion } from "framer-motion";
import { Wrench, Plug, Key, Bot } from "lucide-react";

const stats = [
  { icon: Wrench, label: "Skills", value: "9", sub: "loaded", color: "#10B981" },
  { icon: Plug, label: "MCPs", value: "3", sub: "connected", color: "#6366F1" },
  { icon: Key, label: "API Keys", value: "4", sub: "configured", color: "#F59E0B" },
  { icon: Bot, label: "Bot", value: "Online", sub: "Telegram", color: "#10B981", live: true },
];

export function FactoryStatus() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          style={{
            border: "1px solid var(--border)", borderRadius: 10,
            padding: "20px 24px", background: "var(--bg)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)", letterSpacing: "0.05em", textTransform: "uppercase" }}>{s.label}</span>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `${s.color}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <s.icon size={15} color={s.color} />
            </div>
          </div>
          <div style={{ fontSize: s.live ? 20 : 32, fontWeight: 700, letterSpacing: "-0.03em", color: s.live ? s.color : "var(--text)" }}>{s.value}</div>
          <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>{s.sub}</div>
          {s.live && (
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 8 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, boxShadow: `0 0 6px ${s.color}` }} />
              <span style={{ fontSize: 11, color: s.color, fontWeight: 600 }}>LIVE</span>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
