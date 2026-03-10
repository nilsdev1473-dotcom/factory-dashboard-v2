"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Loader2, AlertCircle } from "lucide-react";

interface Repo {
  id: number;
  name: string;
  html_url: string;
  language: string | null;
  created_at: string;
  description: string | null;
  homepage: string | null;
}

const LC: Record<string, string> = { TypeScript: "#3178C6", JavaScript: "#F7DF1E", Python: "#3776AB", CSS: "#563D7C", HTML: "#E34F26" };

export function BuildHistory() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://api.github.com/users/nilsdev1473-dotcom/repos?sort=created&per_page=30")
      .then(r => r.json())
      .then(data => { if (Array.isArray(data)) setRepos(data); else setError("Failed"); setLoading(false); })
      .catch(() => { setError("Network error"); setLoading(false); });
  }, []);

  if (loading) return <div style={{ display: "flex", alignItems: "center", gap: 8, padding: 32, color: "var(--muted)" }}><Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> Loading repos...</div>;
  if (error) return <div style={{ display: "flex", alignItems: "center", gap: 8, padding: 32, color: "var(--red)" }}><AlertCircle size={16} /> {error}</div>;

  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 120px 100px 40px", padding: "10px 20px", background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
        {["Repository", "Created", "Status", "Language", ""].map(h => (
          <span key={h} style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", letterSpacing: "0.07em", textTransform: "uppercase" }}>{h}</span>
        ))}
      </div>
      {repos.map((repo, i) => {
        const deployed = !!repo.homepage;
        return (
          <motion.div key={repo.id} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 120px 120px 100px 40px", padding: "13px 20px", borderBottom: i < repos.length - 1 ? "1px solid var(--border)" : "none", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{repo.name}</div>
              {repo.description && <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{repo.description}</div>}
            </div>
            <span style={{ fontSize: 12, color: "var(--muted)", fontFamily: "var(--font-geist-mono), monospace" }}>
              {new Date(repo.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}
            </span>
            <span style={{
              display: "inline-block", width: "fit-content",
              fontSize: 10, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase",
              color: deployed ? "var(--accent)" : "var(--muted)",
              background: deployed ? "var(--accent-dim)" : "var(--surface-2)",
              border: `1px solid ${deployed ? "var(--accent-border)" : "var(--border)"}`,
              borderRadius: 3, padding: "1px 6px",
            }}>
              {deployed ? "Deployed" : "Repo only"}
            </span>
            <span>
              {repo.language ? (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11 }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: LC[repo.language] || "#6B7280" }} />
                  {repo.language}
                </span>
              ) : <span style={{ fontSize: 11, color: "var(--muted)" }}>—</span>}
            </span>
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--muted)", display: "flex", justifyContent: "center" }}>
              <ExternalLink size={13} />
            </a>
          </motion.div>
        );
      })}
    </div>
  );
}
