"use client";
import { useState } from "react";

type Entry = { name: string; path: string; isDirectory: boolean };

declare global {
  interface Window {
    electronAPI?: {
      openFolder: () => Promise<{ name: string; entries: Entry[] } | null>;
      listDir: (relPath: string) => Promise<Entry[]>;
    };
  }
}

export default function Sidebar() {
  const [folder, setFolder] = useState<{ name: string; entries: Entry[] } | null>(null);

  async function openFolder() {
    const result = await window.electronAPI?.openFolder();
    if (result) setFolder(result);
  }

  return (
    <aside className="w-70 shrink-0 overflow-auto border border-gray-300 p-1">
      <button onClick={openFolder} className="w-full bg-amber-100 font-bold">
        Open Folder
      </button>
      <div className="text-lg font-bold m-2">{folder?.name ?? "No folder selected"}</div>
      <ul>
        {folder?.entries.map((e) => (
          <li key={e.path}>{e.isDirectory ? "📁" : "📄"} {e.name}</li>
        ))}
      </ul>
    </aside>
  );
}