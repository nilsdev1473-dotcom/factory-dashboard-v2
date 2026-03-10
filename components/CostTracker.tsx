"use client";
import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface CostData {
  today: string;
  week: string;
  month: string;
  budget: string;
}

type Field = keyof CostData;

interface ServiceRow {
  name: string;
  data: CostData;
  editable: boolean;
  color: string;
}

const DEFAULTS: ServiceRow[] = [
  { name: "Anthropic", data: { today: "0.00", week: "0.00", month: "0.00", budget: "50.00" }, editable: true, color: "#D97706" },
  { name: "OpenAI", data: { today: "0.00", week: "0.00", month: "0.00", budget: "20.00" }, editable: true, color: "#10B981" },
  { name: "Groq", data: { today: "0.00", week: "0.00", month: "0.00", budget: "10.00" }, editable: true, color: "#F97316" },
  { name: "ScrapingBee", data: { today: "0.00", week: "0.00", month: "0.00", budget: "49.00" }, editable: true, color: "#3B82F6" },
];

const FIELDS: Field[] = ["today", "week", "month", "budget"];
const HEADERS = ["Service", "Today", "This Week", "This Month", "Budget"];

export function CostTracker() {
  const [rows, setRows] = useState<ServiceRow[]>(DEFAULTS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("factory-costs-v2");
      if (saved) {
        const parsed: CostData[] = JSON.parse(saved);
        setRows(prev => prev.map((r, i) => parsed[i] ? { ...r, data: { ...r.data, ...parsed[i] } } : r));
      }
    } catch { /* ignore */ }
  }, []);

  const persist = useCallback((updated: ServiceRow[]) => {
    localStorage.setItem("factory-costs-v2", JSON.stringify(updated.map(r => r.data)));
  }, []);

  function update(i: number, field: Field, val: string) {
    setRows(prev => {
      const next = prev.map((r, ri) => ri === i ? { ...r, data: { ...r.data, [field]: val } } : r);
      persist(next);
      return next;
    });
  }

  const totals = FIELDS.reduce((acc, f) => {
    acc[f] = rows.reduce((s, r) => s + (parseFloat(r.data[f]) || 0), 0).toFixed(2);
    return acc;
  }, {} as Record<Field, string>);

  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 110px 110px 110px 110px", padding: "10px 20px", background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
        {HEADERS.map(h => (
          <span key={h} style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", letterSpacing: "0.07em", textTransform: "uppercase" }}>{h}</span>
        ))}
      </div>
      {rows.map((row, i) => (
        <motion.div key={row.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
          style={{ display: "grid", gridTemplateColumns: "1fr 110px 110px 110px 110px", padding: "12px 20px", borderBottom: "1px solid var(--border)", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: row.color }} />
            <span style={{ fontSize: 13, fontWeight: 500 }}>{row.name}</span>
          </div>
          {FIELDS.map(f => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 2 }}>
              <span style={{ fontSize: 11, color: "var(--muted)" }}>$</span>
              <input
                type="text" value={row.data[f]}
                onChange={e => update(i, f, e.target.value)}
                style={{
                  width: 70, background: "transparent", border: "none", outline: "none",
                  fontSize: 13, fontFamily: "var(--font-geist-mono), monospace",
                  color: "var(--text)", padding: "2px 4px", borderRadius: 3,
                }}
                onFocus={e => { e.currentTarget.style.background = "var(--surface-2)"; }}
                onBlur={e => { e.currentTarget.style.background = "transparent"; }}
              />
            </div>
          ))}
        </motion.div>
      ))}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 110px 110px 110px 110px", padding: "12px 20px", background: "var(--surface-2)" }}>
        <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.05em" }}>TOTAL</span>
        {FIELDS.map(f => (
          <span key={f} style={{ fontSize: 13, fontWeight: 700, fontFamily: "var(--font-geist-mono), monospace" }}>${totals[f]}</span>
        ))}
      </div>
    </div>
  );
}
