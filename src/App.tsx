import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import GoalInput from "./pages/GoalInput";
import CodeExplorer from "./pages/CodeExplorer";
import LivePreview from "./pages/LivePreview";
import { fetchProjectMetadata } from "./services/apiService";
import { useAppStore } from "./store/appStore";
import { WorkspaceView } from "./types/types";

const App = () => {
  const setProject = useAppStore((state) => state.setProject);
  const [activeView, setActiveView] = useState<WorkspaceView>("goal");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProject = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const metadata = await fetchProjectMetadata();
        setProject(metadata);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load project metadata.");
      } finally {
        setIsLoading(false);
      }
    };

    loadProject();
  }, [setProject]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-8 lg:grid-cols-[240px_1fr]">
        <Sidebar activeView={activeView} onChangeView={setActiveView} />
        <main className="flex flex-col gap-6">
          {isLoading ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-xs text-slate-300">
              Loading project context…
            </div>
          ) : null}
          {error ? (
            <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
              {error}
            </div>
          ) : null}
          <GoalInput />
          <div className="grid gap-6 lg:grid-cols-2">
            <CodeExplorer />
            <LivePreview />
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;
