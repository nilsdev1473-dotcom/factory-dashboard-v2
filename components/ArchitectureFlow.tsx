"use client";
import { motion } from "framer-motion";

const nodes = [
  { id: "tg-in", label: "Telegram", sub: "Trigger", color: "#229ED9", x: 30, y: 100 },
  { id: "claude", label: "Claude Code", sub: "Orchestrator", color: "#10B981", x: 190, y: 100 },
  { id: "openai", label: "OpenAI", sub: "Story Expand", color: "#74AA9C", x: 370, y: 50 },
  { id: "groq", label: "Groq", sub: "Scope Filter", color: "#F97316", x: 370, y: 150 },
  { id: "agents", label: "Agent Teams", sub: "Build", color: "#6366F1", x: 550, y: 50 },
  { id: "ralph", label: "Ralph Loop", sub: "QA", color: "#10B981", x: 550, y: 150 },
  { id: "ship", label: "GitHub+Vercel", sub: "Ship", color: "#111827", x: 730, y: 100 },
  { id: "tg-out", label: "Telegram", sub: "Report", color: "#229ED9", x: 910, y: 100 },
];

const W = 130, H = 56;
const edges: [string, string][] = [
  ["tg-in","claude"],["claude","openai"],["claude","groq"],
  ["openai","agents"],["groq","ralph"],["agents","ship"],["ralph","ship"],["ship","tg-out"],
];

function cx(n: typeof nodes[0]) { return n.x + W/2; }
function cy(n: typeof nodes[0]) { return n.y + H/2; }

export function ArchitectureFlow() {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "32px 24px", overflowX: "auto" }}>
      <svg width={1080} height={240} style={{ display: "block", margin: "0 auto" }}>
        <defs>
          <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#D1D5DB" />
          </marker>
          <marker id="arr-g" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#10B981" />
          </marker>
        </defs>
        {edges.map(([fid, tid], i) => {
          const f = nodes.find(n => n.id === fid)!;
          const t = nodes.find(n => n.id === tid)!;
          const x1 = cx(f), y1 = cy(f), x2 = cx(t), y2 = cy(t);
          const mx = (x1+x2)/2;
          const d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="#E5E7EB" strokeWidth={1.5} markerEnd="url(#arr)" />
              <motion.path d={d} fill="none" stroke="#10B981" strokeWidth={1.5} strokeDasharray="6 4" markerEnd="url(#arr-g)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: i * 0.12, ease: "easeInOut" }}
              />
            </g>
          );
        })}
        {nodes.map((n, i) => (
          <motion.g key={n.id} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.07, type: "spring", stiffness: 260, damping: 20 }}>
            <rect x={n.x} y={n.y} width={W} height={H} rx={8} fill="white"
              stroke={n.color === "#10B981" ? "#10B981" : "#E5E7EB"} strokeWidth={n.color === "#10B981" ? 1.5 : 1} />
            <text x={n.x+W/2} y={n.y+23} textAnchor="middle" fill={n.color} fontSize={11} fontWeight={700} style={{ fontFamily: "var(--font-geist-sans)" }}>{n.label}</text>
            <text x={n.x+W/2} y={n.y+39} textAnchor="middle" fill="#6B7280" fontSize={10} style={{ fontFamily: "var(--font-geist-sans)" }}>{n.sub}</text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
