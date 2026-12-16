"use client";

import React, { useMemo, useState } from "react";
import {
  caseFileSystem,
  clientCases,
  prankFiles,
  type AppId,
  type CaseFileNode,
  type PrankFile,
} from "../data";

function findNode(nextPath: string[]): CaseFileNode | undefined {
  return nextPath.reduce<CaseFileNode | undefined>(
    (node, segment) => node?.children?.find((item) => item.name === segment),
    caseFileSystem
  );
}

function iconFor(node: CaseFileNode): string {
  if (node.type === "folder") return "▣";
  if (node.type === "video") return "▶";
  if (node.type === "link") return "↗";
  if (node.type === "case") return "◆";
  return "▤";
}

function kindFor(node: CaseFileNode): string {
  return (
    {
      folder: "Folder",
      case: "Client case file",
      video: "Video story",
      link: "Web link",
      document: "Read-only document",
    }[node.type] || "File"
  );
}

export function CaseFilesApp({
  onOpenApp,
  onToast,
}: {
  onOpenApp: (id: AppId) => void;
  onToast: (title: string, message: string) => void;
}) {
  const [path, setPath] = useState<string[]>([]);
  const [backStack, setBackStack] = useState<string[][]>([]);
  const [forwardStack, setForwardStack] = useState<string[][]>([]);
  const [search, setSearch] = useState("");
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [previewNode, setPreviewNode] = useState<CaseFileNode | null>(null);

  const currentNode = useMemo(() => findNode(path) ?? caseFileSystem, [path]);
  const matches = useMemo(
    () =>
      (currentNode.children ?? []).filter((node) =>
        node.name.toLowerCase().includes(search.toLowerCase())
      ),
    [currentNode, search]
  );

  const navigate = (nextPath: string[], record = true) => {
    if (!findNode(nextPath)) return;
    if (record) {
      setBackStack((prev) => [...prev, path]);
      setForwardStack([]);
    }
    setPath(nextPath);
    setSearch("");
    setSelectedName(null);
  };

  const openNode = (node: CaseFileNode) => {
    if (node.type === "folder") {
      navigate([...path, node.name]);
      return;
    }
    if (node.caseId) {
      onOpenApp("revenue");
      onToast("CASE FILE OPEN", `${node.name} is available in Client Results.`);
      return;
    }
    if (node.url) {
      window.open(node.url, "_blank", "noopener,noreferrer");
      return;
    }
    setPreviewNode(node);
  };

  const previewCase = previewNode?.caseId
    ? clientCases.find((item) => item.id === previewNode.caseId) ?? null
    : null;

  return (
    <div className="file-explorer" data-file-explorer>
      <header className="finder-toolbar">
        <div className="finder-nav">
          <button
            type="button"
            aria-label="Back"
            disabled={!backStack.length}
            onClick={() => {
              if (!backStack.length) return;
              const prev = backStack[backStack.length - 1];
              setBackStack((s) => s.slice(0, -1));
              setForwardStack((s) => [...s, path]);
              setPath(prev);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Forward"
            disabled={!forwardStack.length}
            onClick={() => {
              if (!forwardStack.length) return;
              const next = forwardStack[forwardStack.length - 1];
              setForwardStack((s) => s.slice(0, -1));
              setBackStack((s) => [...s, path]);
              setPath(next);
            }}
          >
            ›
          </button>
        </div>
        <strong data-finder-title>{currentNode.name}</strong>
        <div className="finder-views" aria-hidden="true">
          <span>▦</span>
          <span>☷</span>
          <span>▥</span>
        </div>
        <label>
          <span>⌕</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search case files"
            aria-label="Search case files"
          />
        </label>
      </header>
      <div className="finder-shell">
        <aside className="finder-sidebar">
          <strong>FAVOURITES</strong>
          <button type="button" onClick={() => navigate([])}>
            ⌂ All Files
          </button>
          <button type="button" onClick={() => navigate(["Case Studies"])}>
            ▣ Case Studies
          </button>
          <button type="button" onClick={() => navigate(["Client Videos"])}>
            ▶ Client Videos
          </button>
          <button type="button" onClick={() => navigate(["AI Field Notes"])}>
            ✎ AI Field Notes
          </button>
          <button type="button" onClick={() => navigate(["Services"])}>
            ◆ Services
          </button>
          <strong>LOCATIONS</strong>
          <button type="button" onClick={() => onOpenApp("projects")}>
            ◫ Projects
          </button>
          <button type="button" onClick={() => onOpenApp("revenue")}>
            ▥ Client Results
          </button>
        </aside>
        <main className="finder-main">
          <nav className="finder-breadcrumbs" aria-label="Current folder">
            {["Shreyas OS", ...path].map((segment, index) => (
              <button
                key={`${segment}-${index}`}
                type="button"
                onClick={() => navigate(path.slice(0, index))}
              >
                {segment}
              </button>
            ))}
          </nav>
          <div className="finder-list-head">
            <span>NAME</span>
            <span>KIND</span>
            <span>STATUS</span>
          </div>
          <div className="finder-list">
            {matches.map((node) => (
              <button
                key={node.name}
                type="button"
                className={`finder-row${
                  selectedName === node.name ? " selected" : ""
                }`}
                onClick={() => {
                  setSelectedName(node.name);
                  setPreviewNode(node);
                }}
                onDoubleClick={() => openNode(node)}
              >
                <span>
                  <i>{iconFor(node)}</i>
                  <strong>{node.name}</strong>
                </span>
                <span>{kindFor(node)}</span>
                <span>
                  {node.type === "folder"
                    ? `${node.children?.length ?? 0} ITEMS`
                    : "READY"}
                </span>
              </button>
            ))}
            {!matches.length && (
              <p className="finder-empty">No files match this search.</p>
            )}
          </div>
          <p className="finder-hint">
            DOUBLE-CLICK A FOLDER OR FILE · SINGLE-CLICK TO PREVIEW
          </p>
        </main>
        <aside className="finder-preview">
          {previewCase ? (
            <>
              <img
                src={previewCase.image}
                alt={`${previewCase.company} case-study art`}
              />
              <h3>{previewCase.company}</h3>
              <strong>
                {previewCase.metric} · {previewCase.metricLabel}
              </strong>
              <p>{previewCase.outcome}</p>
            </>
          ) : previewNode ? (
            <>
              {previewNode.type === "video" && previewNode.videoId && (
                <img
                  src={`https://i.ytimg.com/vi/${previewNode.videoId}/hqdefault.jpg`}
                  alt=""
                />
              )}
              <span className="finder-preview-icon">
                {iconFor(previewNode)}
              </span>
              <h3>{previewNode.title || previewNode.name}</h3>
              <p>
                {previewNode.copy ||
                  (previewNode.type === "folder"
                    ? `${previewNode.children?.length ?? 0} items inside this folder.`
                    : "Double-click to open this file.")}
              </p>
            </>
          ) : (
            <>
              <span className="finder-preview-icon">▣</span>
              <h3>Case Files</h3>
              <p>
                Select a file to preview its story. Double-click to open
                folders, source links, videos, and articles.
              </p>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

export function PrankFinderApp({
  onOpenApp,
  onOpenRickroll,
  onShowDesktop,
  onPowerDown,
  onToast,
}: {
  onOpenApp: (id: AppId) => void;
  onOpenRickroll: (label: string) => void;
  onShowDesktop: () => void;
  onPowerDown: (message?: string) => void;
  onToast: (title: string, message: string) => void;
}) {
  const [selected, setSelected] = useState<PrankFile | null>(null);
  const [hint, setHint] = useState(
    "DOUBLE-CLICK TO OPEN · SINGLE-CLICK TO PREVIEW · NOTHING GOOD IS IN HERE"
  );
  const [mixtapeClicks, setMixtapeClicks] = useState(0);

  const openPrankFile = (id: string) => {
    if (id === "keys") {
      onToast("api_keys.env", "Opening the definitely-real secrets...");
      onOpenApp("keys");
    } else if (id === "xxx") {
      onToast(
        "BUSTED",
        "You actually double-clicked that. On a founder's portfolio. Enjoy."
      );
      setHint("There is no going back from what you just tried to open.");
      onOpenRickroll("definitely_not_xxx.mp4");
    } else if (id === "pokemon") {
      onToast(
        "NINTENDO HAS BEEN NOTIFIED",
        "Loading pokemon_emerald_ROM_legit.gba..."
      );
      setHint("The lawyers are outside. Do not answer the door.");
      onOpenRickroll("pokemon_emerald_ROM_legit.gba");
    } else if (id === "mixtape") {
      const nextClicks = mixtapeClicks + 1;
      setMixtapeClicks(nextClicks);
      if (nextClicks === 1) {
        onToast(
          "PLAYBACK DENIED",
          "The mixtape is too powerful for browser speakers. Double-click again if you insist."
        );
        setHint(
          "Double-click it once more if you truly believe you are ready."
        );
      } else {
        onToast("FINE. PLAYING IT.", "You asked for this.");
        onOpenRickroll("mixtape_FINAL_v2_REAL_final.mp3");
      }
    } else if (id === "feelings") {
      onToast("my_actual_feelings", "The folder is empty. Why do you care?");
      setHint("0 items. A founder keeps those in the pricing, not on disk.");
    } else if (id === "sys32") {
      onToast("FATAL DECISION", "Running delete_system32.bat... you did this.");
      setHint("You ran it. This is on you and you alone.");
      setTimeout(
        () =>
          onPowerDown(
            "delete_system32.bat completed successfully. Congratulations, hacker."
          ),
        950
      );
    }
  };

  return (
    <div className="file-explorer prank-finder" data-prank-app>
      <header className="finder-toolbar">
        <div className="finder-nav">
          <button type="button" aria-label="Back">
            ‹
          </button>
          <button type="button" aria-label="Forward">
            ›
          </button>
        </div>
        <strong>DO_NOT_OPEN</strong>
        <div className="finder-views" aria-hidden="true">
          <span>▦</span>
          <span>☷</span>
          <span>▥</span>
        </div>
        <label>
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search files you should not open"
            aria-label="Search"
          />
        </label>
      </header>
      <div className="finder-shell">
        <aside className="finder-sidebar">
          <strong>FAVOURITES</strong>
          <button type="button" className="active">
            ⚠ DO_NOT_OPEN
          </button>
          <button type="button" onClick={() => onOpenApp("hack")}>
            ⌘ Hack Raj OS
          </button>
          <button type="button" onClick={() => onOpenApp("keys")}>
            ▣ api_keys.env
          </button>
          <strong>LOCATIONS</strong>
          <button type="button" onClick={() => onOpenApp("files")}>
            ◫ Actual Case Files
          </button>
          <button type="button" onClick={onShowDesktop}>
            ⌂ Escape While You Can
          </button>
        </aside>
        <main className="finder-main">
          <nav className="finder-breadcrumbs">
            <span>Shreyas OS</span>
            <i>›</i>
            <span>DO_NOT_OPEN</span>
          </nav>
          <div className="finder-list-head">
            <span>NAME</span>
            <span>KIND</span>
            <span>STATUS</span>
          </div>
          <div className="finder-list">
            {prankFiles.map((file) => (
              <button
                key={file.id}
                type="button"
                className={`finder-row${
                  selected?.id === file.id ? " selected" : ""
                }`}
                onClick={() => setSelected(file)}
                onDoubleClick={() => openPrankFile(file.id)}
              >
                <span>
                  <i>{file.icon}</i>
                  <strong>{file.name}</strong>
                </span>
                <span>{file.kind}</span>
                <span>{file.status}</span>
              </button>
            ))}
          </div>
          <p className="finder-hint">{hint}</p>
        </main>
        <aside className="finder-preview">
          {selected ? (
            <>
              <span className="finder-preview-icon">{selected.icon}</span>
              <h3>{selected.name}</h3>
              <p className="finder-preview-meta">
                {selected.kind} · {selected.size} · {selected.status}
              </p>
              <p>{selected.preview}</p>
              <button
                type="button"
                className="finder-preview-open"
                onClick={() => openPrankFile(selected.id)}
              >
                OPEN IT ANYWAY ↗
              </button>
            </>
          ) : (
            <>
              <span className="finder-preview-icon">⚠</span>
              <h3>DO_NOT_OPEN</h3>
              <p>
                Six files. Zero good decisions. Single-click to read what you
                are about to do. Double-click to do it anyway.
              </p>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
