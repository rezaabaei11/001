import { useAppStore } from "../store/appStore";
import { formatTimestamp } from "../utils/helpers";
import { WorkspaceView } from "../types/types";

type SidebarProps = {
  activeView: WorkspaceView;
  onChangeView: (view: WorkspaceView) => void;
};

const Sidebar = ({ activeView, onChangeView }: SidebarProps) => {
  const project = useAppStore((state) => state.project);

  const navItem = (label: string, view: WorkspaceView, meta: string, href: string) => {
    const isActive = activeView === view;

    return (
      <a
        href={href}
        onClick={() => onChangeView(view)}
        aria-current={isActive ? "page" : undefined}
        className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition ${
          isActive
            ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-200"
            : "border-slate-800 text-slate-400 hover:border-slate-600"
        }`}
      >
        <span>{label}</span>
        <span className="text-xs">{isActive ? "Active" : meta}</span>
      </a>
    );
  };

  return (
    <aside className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Navigation</p>
      <div className="mt-4 space-y-3">
        {navItem("Goal Input", "goal", "Chat focus", "#goal")}
        {navItem("Code Explorer", "explorer", "3 modules", "#explorer")}
        {navItem("Live Preview", "preview", "Hot reload", "#preview")}
      </div>
      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-400">
        <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500">Workspace</p>
        <p className="mt-2 text-sm text-slate-200">{project?.name ?? ""}</p>
        <p className="mt-2 text-[10px] text-slate-500">
          Last updated: {project?.lastUpdated ? formatTimestamp(project.lastUpdated) : "--"}
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
