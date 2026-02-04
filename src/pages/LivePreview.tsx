import { useAppStore } from "../store/appStore";

const LivePreview = () => {
  const { project } = useAppStore();

  return (
    <section
      id="preview"
      className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Live Preview</p>
          <h2 className="mt-2 text-lg font-semibold text-slate-100">Runtime Canvas</h2>
        </div>
        <button className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:border-slate-500">
          Feedback
        </button>
      </div>
      <div className="mt-4 grid gap-4">
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 p-6 text-sm text-slate-400">
          <p>Live preview renders the active build with hot reload.</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-xs">
            <li>State sync with project memory.</li>
            <li>Feedback loop sends comments back to the AI brain.</li>
            <li>Web, desktop, and mobile render targets.</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">
          <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500">Active Build</p>
          <p className="mt-2 text-sm text-slate-200">
            {project?.buildStep ?? "Waiting for the first goal to compile."}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-slate-700 px-2 py-1 text-[10px]">
              {project?.status ?? "idle"}
            </span>
            <span className="rounded-full border border-slate-700 px-2 py-1 text-[10px]">
              {project?.activeEnvironment ?? "local"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LivePreview;
