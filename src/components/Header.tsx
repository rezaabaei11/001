import { useAppStore } from "../store/appStore";

const Header = () => {
  const project = useAppStore((state) => state.project);

  return (
    <header className="border-b border-slate-800 bg-slate-900/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Personal Software Factory</p>
          <h1 className="text-xl font-semibold">AI Workspace 2026</h1>
          <p className="mt-1 text-xs text-slate-500">{project?.name ?? "Initializing"}</p>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <span className="rounded-full border border-emerald-500/40 px-3 py-1 text-emerald-300">
            {project?.status ?? "Idle"}
          </span>
          <button className="rounded-full border border-slate-700 px-3 py-1 hover:border-slate-500">
            Memory Sync
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
