import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import { BuildHistory } from "@/components/BuildHistory";
import { FactoryStatus } from "@/components/FactoryStatus";
import { CostTracker } from "@/components/CostTracker";
import { TokenSparklines } from "@/components/TokenSparklines";
import { Factory } from "lucide-react";

export default function Page() {
  return (
    <main style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <header style={{
        borderBottom: "1px solid var(--border)",
        padding: "0 40px",
        height: 56,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(8px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 7,
            background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Factory size={14} color="#fff" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" }}>Agent Factory</span>
          <span style={{
            background: "var(--accent-dim)", color: "var(--accent)",
            border: "1px solid var(--accent-border)", borderRadius: 4,
            padding: "1px 7px", fontSize: 11, fontWeight: 600, letterSpacing: "0.05em"
          }}>v2</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)" }} />
          <span style={{ fontSize: 12, color: "var(--muted)" }}>Online</span>
        </div>
      </header>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 40px 80px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
          <section>
            <SectionHeader n="01" title="Factory Status" />
            <FactoryStatus />
          </section>
          <section>
            <SectionHeader n="02" title="Architecture Flow" />
            <ArchitectureFlow />
          </section>
          <section>
            <SectionHeader n="03" title="API Cost Tracker" />
            <CostTracker />
          </section>
          <section>
            <SectionHeader n="04" title="Token Usage" />
            <TokenSparklines />
          </section>
          <section>
            <SectionHeader n="05" title="Build History" />
            <BuildHistory />
          </section>
        </div>
      </div>
    </main>
  );
}

function SectionHeader({ n, title }: { n: string; title: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 24 }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: "var(--accent)", letterSpacing: "0.1em", fontFamily: "var(--font-geist-mono), monospace" }}>{n}</span>
      <h2 style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em" }}>{title}</h2>
      <div style={{ flex: 1, height: 1, background: "var(--border)", marginLeft: 8 }} />
    </div>
  );
}
