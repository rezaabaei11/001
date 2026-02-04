import { useMemo, useState } from "react";
import { FileNode } from "../types/types";
import { useAppStore } from "../store/appStore";
import { formatTimestamp } from "../utils/helpers";

const filterTree = (nodes: FileNode[], query: string): FileNode[] => {
  if (!query) {
    return nodes;
  }

  const lowered = query.toLowerCase();

  const matches = (node: FileNode): FileNode | null => {
    const nameMatch = node.name.toLowerCase().includes(lowered);
    const notesMatch = node.notes?.toLowerCase().includes(lowered) ?? false;
    const filteredChildren = node.children?.map(matches).filter(Boolean) as FileNode[] | undefined;

    if (nameMatch || notesMatch || (filteredChildren && filteredChildren.length > 0)) {
      return {
        ...node,
        children: filteredChildren
      };
    }

    return null;
  };

  return nodes.map(matches).filter(Boolean) as FileNode[];
};

const countMatches = (nodes: FileNode[]): number => {
  return nodes.reduce((total, node) => {
    const selfCount = node.type === "file" ? 1 : 0;
    const childCount = node.children ? countMatches(node.children) : 0;
    return total + selfCount + childCount;
  }, 0);
};

const renderNode = (node: FileNode, depth = 0) => {
  return (
    <li key={node.id} className="space-y-2">
      <div
        className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs text-slate-300"
        style={{ paddingLeft: 12 + depth * 16 }}
      >
        <div>
          <p className="font-semibold text-slate-100">{node.name}</p>
          {node.notes ? <p className="text-[10px] text-slate-500">{node.notes}</p> : null}
        </div>
        <div className="text-[10px] text-slate-500">
          {node.updatedAt ? formatTimestamp(node.updatedAt) : "--"}
        </div>
      </div>
      {node.children ? (
        <ul className="space-y-2">
          {node.children.map((child) => renderNode(child, depth + 1))}
        </ul>
      ) : null}
    </li>
  );
};

const CodeExplorer = () => {
  const { files } = useAppStore();
  const [query, setQuery] = useState("");

  const filteredFiles = useMemo(() => filterTree(files, query), [files, query]);
  const matchCount = useMemo(() => countMatches(filteredFiles), [filteredFiles]);

  return (
    <section
      id="explorer"
      className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Code Explorer</p>
          <h2 className="mt-2 text-lg font-semibold text-slate-100">Project Tree</h2>
        </div>
        <div className="flex items-center gap-2">
          <input
            className="rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs text-slate-200"
            placeholder="Search files"
            aria-label="Search files"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:border-slate-500">
            Preview
          </button>
        </div>
      </div>
      <div className="mt-4 space-y-3 text-sm text-slate-300">
        <p className="text-xs text-slate-500">
          {matchCount} result{matchCount === 1 ? "" : "s"} · tap a file for AI notes
        </p>
        <ul className="space-y-3">
          {filteredFiles.map((node) => renderNode(node))}
        </ul>
        {matchCount === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-400">
            No files matched your search. Try a different term or clear the filter.
          </div>
        ) : null}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
          <p className="font-semibold">Metadata</p>
          <p className="text-xs text-slate-500">
            Search, filter, tags, and AI notes will surface in this panel.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CodeExplorer;
