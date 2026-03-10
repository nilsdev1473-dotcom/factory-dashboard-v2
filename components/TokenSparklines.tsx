"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ServiceSpark {
  name: string;
  color: string;
  data: number[];
}

function generateData(): number[] {
  const pts: number[] = [];
  let v = Math.random() * 40 + 20;
  for (let i = 0; i < 30; i++) {
    v = Math.max(5, Math.min(100, v + (Math.random() - 0.45) * 15));
    pts.push(Math.round(v));
  }
  return pts;
}

const SERVICES: ServiceSpark[] = [
  { name: "Anthropic", color: "#D97706", data: [] },
  { name: "OpenAI", color: "#10B981", data: [] },
  { name: "Groq", color: "#F97316", data: [] },
  { name: "ScrapingBee", color: "#3B82F6", data: [] },
];

function Sparkline({ data, color, width = 200, height = 40 }: { data: number[]; color: string; width?: number; height?: number }) {
  if (data.length === 0) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => ({
    x: (i / (data.length - 1)) * width,
    y: height - ((v - min) / range) * (height - 4) - 2,
  }));
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaD = d + ` L${width},${height} L0,${height} Z`;

  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <defs>
        <linearGradient id={`grad-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.15" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#grad-${color.replace("#","")})`} />
      <motion.path
        d={d} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
      <circle cx={points[points.length-1].x} cy={points[points.length-1].y} r={2.5} fill={color} />
    </svg>
  );
}

export function TokenSparklines() {
  const [services, setServices] = useState<ServiceSpark[]>(SERVICES);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("factory-sparklines");
      if (saved) {
        const parsed = JSON.parse(saved);
        setServices(s => s.map((svc, i) => ({ ...svc, data: parsed[i] || generateData() })));
        return;
      }
    } catch { /* ignore */ }
    const gen = SERVICES.map(s => ({ ...s, data: generateData() }));
    setServices(gen);
    localStorage.setItem("factory-sparklines", JSON.stringify(gen.map(g => g.data)));
  }, []);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
      {services.map((svc, i) => {
        const last = svc.data[svc.data.length - 1] || 0;
        const prev = svc.data[svc.data.length - 2] || last;
        const delta = last - prev;
        const total = svc.data.reduce((a, b) => a + b, 0);
        return (
          <motion.div
            key={svc.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{
              border: "1px solid var(--border)", borderRadius: 10,
              padding: "20px 20px 12px", background: "var(--bg)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)" }}>{svc.name}</span>
              <span style={{
                fontSize: 10, fontWeight: 700,
                color: delta >= 0 ? "var(--accent)" : "#EF4444",
                background: delta >= 0 ? "var(--accent-dim)" : "rgba(239,68,68,0.08)",
                borderRadius: 3, padding: "1px 5px",
              }}>
                {delta >= 0 ? "+" : ""}{delta}%
              </span>
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em", fontFamily: "var(--font-geist-mono), monospace" }}>
              {(total / 1000).toFixed(1)}k
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 12 }}>tokens (30d)</div>
            <Sparkline data={svc.data} color={svc.color} width={200} height={36} />
          </motion.div>
        );
      })}
    </div>
  );
}
