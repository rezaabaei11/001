import { useMemo, useState } from "react";
import Widget from "../components/Widget";
import { useAppStore } from "../store/appStore";
import { formatTimestamp } from "../utils/helpers";
import { isValidGoal } from "../utils/validators";

const GoalInput = () => {
  const [draft, setDraft] = useState("");
  const { messages, addMessage } = useAppStore();

  const status = useMemo(() => {
    return isValidGoal(draft)
      ? "Ready to send"
      : "Share a detailed goal (at least 10 characters)";
  }, [draft]);

  const quickActions = [
    {
      title: "Audit current project",
      detail: "Find dead code, duplicate modules, and missing flows."
    },
    {
      title: "Plan next iteration",
      detail: "Generate a scoped roadmap with milestones."
    },
    {
      title: "Design API contract",
      detail: "Draft the OpenAPI schema for services."
    }
  ];

  const handleSend = () => {
    if (!isValidGoal(draft)) {
      return;
    }

    const timestamp = new Date().toISOString();
    addMessage({
      id: `m-${timestamp}`,
      role: "user",
      content: draft,
      timestamp
    });
    addMessage({
      id: `m-${timestamp}-ai`,
      role: "assistant",
      content: "Goal received. Mapping scope, constraints, and evaluation criteria.",
      timestamp
    });
    setDraft("");
  };

  return (
    <section
      id="goal"
      className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Goal / Idea Input</p>
          <h2 className="mt-2 text-lg font-semibold text-slate-100">
            Describe what you want to build
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            The AI researches competitors, plans architecture, and generates the next iteration
            before you see any code.
          </p>
        </div>
        <button className="rounded-full border border-slate-700 px-4 py-2 text-xs text-slate-200 hover:border-slate-500">
          New Session
        </button>
      </div>
      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500">
              Assistant Mode
            </p>
            <p className="text-sm font-semibold text-slate-100">Coding Copilot</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-400">
            <span className="rounded-full border border-slate-700 px-2 py-1">GPT-5.2-Codex</span>
            <span className="rounded-full border border-emerald-500/40 px-2 py-1 text-emerald-200">
              Live context
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-3 text-sm text-slate-300">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`rounded-xl px-3 py-2 ${
                message.role === "assistant"
                  ? "bg-emerald-500/10 text-emerald-200"
                  : "bg-slate-900 text-slate-200"
              }`}
            >
              <p>{message.content}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-slate-500">
                {message.role === "assistant" ? "AI" : "User"} · {formatTimestamp(message.timestamp)}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-3 text-xs text-slate-400 md:grid-cols-3">
          {quickActions.map((action) => (
            <button
              key={action.title}
              type="button"
              className="rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-left text-xs text-slate-200 hover:border-slate-600"
            >
              <p className="text-sm font-semibold">{action.title}</p>
              <p className="mt-1 text-[11px] text-slate-400">{action.detail}</p>
            </button>
          ))}
        </div>
        <form
          className="mt-4 flex flex-wrap items-center gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            handleSend();
          }}
        >
          <label className="sr-only" htmlFor="goal-input">
            Goal or feedback
          </label>
          <input
            id="goal-input"
            aria-label="Goal or feedback"
            className="flex-1 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-500"
            placeholder="Share a goal, constraint, or feedback..."
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button
            type="submit"
            className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:bg-emerald-500/40"
            disabled={!isValidGoal(draft)}
          >
            Send
          </button>
        </form>
        <p className="mt-3 text-xs text-slate-500">{status}</p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Widget
          title="Intent Parsing"
          description="Extracted requirements, scope, and success metrics from the last message."
          badge="JSON DTO"
        />
        <Widget
          title="Research Pipeline"
          description="Hybrid retrieval with live docs, benchmarks, and project memory."
          badge="RAG"
        />
        <Widget
          title="Decision Log"
          description="Architectural decisions, trade-offs, and checkpoints updated automatically."
          badge="Memory"
        />
      </div>
    </section>
  );
};

export default GoalInput;
