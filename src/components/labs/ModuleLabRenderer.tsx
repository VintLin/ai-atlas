import { Lab00Day1 } from "./Lab00Day1";
import { Lab01Concepts } from "./Lab01Concepts";
import { Lab02FrontendBackend } from "./Lab02FrontendBackend";
import { Lab03IpPort } from "./Lab03IpPort";
import { Lab04GitHub } from "./Lab04GitHub";
import { Lab05MarkdownDocs } from "./Lab05MarkdownDocs";
import { Lab06VibeCoding } from "./Lab06VibeCoding";
import { Lab07Subagent } from "./Lab07Subagent";

export function ModuleLabRenderer({ moduleId }: { moduleId: string }) {
  switch (moduleId) {
    case "day-1-with-ai":
      return <Lab00Day1 />;
    case "ai-concepts":
      return <Lab01Concepts />;
    case "frontend-backend":
      return <Lab02FrontendBackend />;
    case "ip-and-port":
      return <Lab03IpPort />;
    case "github":
      return <Lab04GitHub />;
    case "markdown-vs-docs":
      return <Lab05MarkdownDocs />;
    case "vibe-coding-starter":
      return <Lab06VibeCoding />;
    case "executor-reviewer-subagent":
      return <Lab07Subagent />;
    default:
      return null;
  }
}

export function ModuleMiniGraphic({ moduleId }: { moduleId: string }) {
  switch (moduleId) {
    case "day-1-with-ai":
      return (
        <svg viewBox="0 0 240 84" className="h-full w-full" aria-hidden="true">
          <rect x="18" y="24" width="44" height="36" rx="6" fill="var(--accent-blue-fill)" stroke="var(--accent-blue-stroke)" strokeWidth="1" />
          <line x1="62" y1="42" x2="96" y2="42" stroke="var(--accent-blue-stroke)" strokeWidth="1" className="ai-flow-line" />
          <rect x="96" y="24" width="44" height="36" rx="6" fill="var(--accent-emerald-fill)" stroke="var(--accent-emerald-stroke)" strokeWidth="1" />
          <line x1="140" y1="42" x2="174" y2="42" stroke="var(--accent-amber-stroke)" strokeWidth="1" className="ai-flow-line" />
          <rect x="174" y="24" width="48" height="36" rx="6" fill="var(--surface)" stroke="var(--hairline-hi)" strokeWidth="1" />
          <text x="40" y="45" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ink)">AI</text>
          <text x="118" y="45" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ink)">ENV</text>
          <text x="198" y="45" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ink)">WIN</text>
        </svg>
      );
    case "ai-concepts":
      return (
        <svg viewBox="0 0 240 84" className="h-full w-full" aria-hidden="true">
          <circle cx="120" cy="42" r="34" fill="var(--accent-violet-fill)" stroke="var(--accent-violet-stroke)" strokeWidth="0.9" />
          <circle cx="120" cy="42" r="23" fill="var(--accent-blue-fill)" stroke="var(--accent-blue-stroke)" strokeWidth="0.9" />
          <circle cx="120" cy="42" r="12" fill="var(--accent-emerald-fill)" stroke="var(--accent-emerald-stroke)" strokeWidth="1" />
          <text x="120" y="45" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink)">LLM</text>
        </svg>
      );
    case "frontend-backend":
      return (
        <svg viewBox="0 0 240 84" className="h-full w-full" aria-hidden="true">
          <rect x="18" y="20" width="60" height="44" rx="6" fill="var(--accent-blue-fill)" stroke="var(--accent-blue-stroke)" strokeWidth="1" />
          <line x1="78" y1="42" x2="106" y2="42" stroke="var(--accent-emerald-stroke)" strokeWidth="1.2" className="ai-flow-line" />
          <rect x="106" y="20" width="52" height="44" rx="6" fill="var(--accent-emerald-fill)" stroke="var(--accent-emerald-stroke)" strokeWidth="1" />
          <line x1="158" y1="42" x2="180" y2="42" stroke="var(--accent-amber-stroke)" strokeWidth="1.2" className="ai-flow-line" />
          <rect x="180" y="24" width="42" height="36" rx="6" fill="var(--accent-amber-fill)" stroke="var(--accent-amber-stroke)" strokeWidth="1" />
          <text x="48" y="45" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink)">UI</text>
          <text x="132" y="45" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink)">API</text>
          <text x="201" y="45" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink)">DB</text>
        </svg>
      );
    case "ip-and-port":
      return (
        <svg viewBox="0 0 240 84" className="h-full w-full" aria-hidden="true">
          <rect x="22" y="24" width="58" height="36" rx="6" fill="var(--surface)" stroke="var(--hairline-hi)" strokeWidth="1" />
          <line x1="80" y1="42" x2="132" y2="42" stroke="var(--accent-emerald-stroke)" strokeWidth="1.2" className="ai-flow-line" />
          <rect x="132" y="14" width="86" height="56" rx="6" fill="var(--accent-emerald-fill)" stroke="var(--accent-emerald-stroke)" strokeWidth="1" />
          <text x="51" y="45" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink)">127.0.0.1</text>
          <text x="175" y="36" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent-emerald-text)">:5173 ✓</text>
          <text x="175" y="54" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--muted)">:3000 / :443</text>
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 240 84" className="h-full w-full" aria-hidden="true">
          <line x1="28" y1="30" x2="212" y2="30" stroke="var(--hairline-edge)" strokeWidth="1.2" />
          <path d="M 88 30 C 108 30, 108 58, 130 58 L 176 58" fill="none" stroke="var(--accent-amber-stroke)" strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx="52" cy="30" r="6" fill="var(--accent-emerald-fill)" stroke="var(--accent-emerald-stroke)" strokeWidth="1.1" />
          <circle cx="88" cy="30" r="6" fill="var(--accent-emerald-fill)" stroke="var(--accent-emerald-stroke)" strokeWidth="1.1" />
          <circle cx="136" cy="58" r="6" fill="var(--accent-amber-fill)" stroke="var(--accent-amber-stroke)" strokeWidth="1.1" />
          <circle cx="188" cy="30" r="6" fill="var(--accent-emerald-fill)" stroke="var(--accent-emerald-stroke)" strokeWidth="1.1" />
        </svg>
      );
    case "markdown-vs-docs":
      return (
        <svg viewBox="0 0 240 84" className="h-full w-full" aria-hidden="true">
          <rect x="20" y="18" width="90" height="48" rx="6" fill="var(--accent-emerald-fill)" stroke="var(--accent-emerald-stroke)" strokeWidth="1" />
          <rect x="130" y="18" width="90" height="48" rx="6" fill="var(--accent-rose-fill)" stroke="var(--accent-rose-stroke)" strokeWidth="1" strokeDasharray="3 2" />
          <text x="65" y="45" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent-emerald-text)"># .md</text>
          <text x="175" y="45" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent-rose-text)">&lt;w:xml/&gt;</text>
        </svg>
      );
    case "vibe-coding-starter":
      return (
        <svg viewBox="0 0 240 84" className="h-full w-full" aria-hidden="true">
          <rect x="18" y="28" width="52" height="28" rx="6" fill="var(--surface)" stroke="var(--hairline-hi)" strokeWidth="1" />
          <path d="M 70 42 C 102 42, 114 20, 152 20" fill="none" stroke="var(--hairline-mid)" strokeDasharray="3 2" />
          <path d="M 70 42 C 102 42, 114 64, 152 64" fill="none" stroke="var(--hairline-mid)" strokeDasharray="3 2" />
          <line x1="70" y1="42" x2="162" y2="42" stroke="var(--accent-violet-stroke)" strokeWidth="1.4" className="ai-flow-line" />
          <rect x="162" y="24" width="60" height="36" rx="6" fill="var(--accent-violet-fill)" stroke="var(--accent-violet-stroke)" strokeWidth="1" />
          <text x="44" y="45" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink)">IDEA</text>
          <text x="192" y="45" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent-violet-text)">SPEC</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 84" className="h-full w-full" aria-hidden="true">
          <rect x="18" y="24" width="54" height="36" rx="6" fill="var(--accent-emerald-fill)" stroke="var(--accent-emerald-stroke)" strokeWidth="1" />
          <line x1="72" y1="42" x2="95" y2="42" stroke="var(--accent-blue-stroke)" strokeWidth="1.1" className="ai-flow-line" />
          <rect x="95" y="24" width="54" height="36" rx="6" fill="var(--accent-blue-fill)" stroke="var(--accent-blue-stroke)" strokeDasharray="3 2" strokeWidth="1" />
          <line x1="149" y1="42" x2="172" y2="42" stroke="var(--accent-rose-stroke)" strokeWidth="1.1" className="ai-flow-line" />
          <rect x="172" y="24" width="50" height="36" rx="6" fill="var(--accent-rose-fill)" stroke="var(--accent-rose-stroke)" strokeDasharray="3 2" strokeWidth="1" />
          <text x="45" y="45" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ink)">MAIN</text>
          <text x="122" y="45" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ink)">EXEC</text>
          <text x="197" y="45" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ink)">EVAL</text>
        </svg>
      );
  }
}
