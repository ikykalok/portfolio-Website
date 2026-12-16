"use client";

import React, { useRef } from "react";
import type { AppId } from "./data";

export interface WindowInstance {
  id: AppId;
  title: string;
  chrome: string;
  subtitle: string;
  left: number;
  top: number;
  width?: number;
  height?: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
  closing?: boolean;
  cinemaMode?: boolean;
  gameFullscreen?: boolean;
}

interface OsWindowProps {
  win: WindowInstance;
  focused: boolean;
  onFocus: (id: AppId) => void;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onToggleMaximize: (id: AppId) => void;
  onMove: (id: AppId, left: number, top: number) => void;
  onResize: (id: AppId, patch: { left?: number; width?: number; height?: number }) => void;
  children: React.ReactNode;
}

export function OsWindow({
  win,
  focused,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  onResize,
  children,
}: OsWindowProps) {
  const winRef = useRef<HTMLElement | null>(null);

  const handleTitlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (window.innerWidth <= 760) return;
    const target = event.target as HTMLElement;
    if (target.closest(".window-controls")) return;
    if (win.maximized) return;
    const el = winRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const startLeft = rect.left;
    const startTop = rect.top;
    const bar = event.currentTarget;
    bar.setPointerCapture(event.pointerId);

    const onPointerMove = (moveEvent: PointerEvent) => {
      const nextLeft = Math.max(
        0,
        Math.min(window.innerWidth - 120, startLeft + moveEvent.clientX - startX)
      );
      const nextTop = Math.max(
        0,
        Math.min(window.innerHeight - 110, startTop + moveEvent.clientY - startY - 38)
      );
      onMove(win.id, nextLeft, nextTop);
    };

    const cleanup = () => {
      bar.removeEventListener("pointermove", onPointerMove);
      bar.removeEventListener("pointerup", cleanup);
      bar.removeEventListener("pointercancel", cleanup);
    };

    bar.addEventListener("pointermove", onPointerMove);
    bar.addEventListener("pointerup", cleanup, { once: true });
    bar.addEventListener("pointercancel", cleanup, { once: true });
  };

  const handleResizePointerDown = (
    dir: "w" | "e" | "s" | "sw" | "se",
    event: React.PointerEvent<HTMLElement>
  ) => {
    if (window.innerWidth <= 760 || win.maximized) return;
    event.stopPropagation();
    const el = winRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const startLeft = rect.left;
    const startTop = rect.top;
    const startWidth = rect.width;
    const startHeight = rect.height;
    const handle = event.currentTarget;
    handle.setPointerCapture(event.pointerId);

    const minWidth = 420;
    const minHeight = 280;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      const patch: { left?: number; width?: number; height?: number } = {};

      if (dir.includes("e")) {
        const maxWidth = window.innerWidth - startLeft - 8;
        patch.width = Math.max(minWidth, Math.min(maxWidth, startWidth + dx));
      }
      if (dir.includes("w")) {
        const maxWidth = startLeft + startWidth - 8;
        const nextWidth = Math.max(minWidth, Math.min(maxWidth, startWidth - dx));
        patch.width = nextWidth;
        patch.left = startLeft + startWidth - nextWidth;
      }
      if (dir.includes("s")) {
        const maxHeight = window.innerHeight - startTop - 8;
        patch.height = Math.max(minHeight, Math.min(maxHeight, startHeight + dy));
      }
      onResize(win.id, patch);
    };

    const cleanup = () => {
      handle.removeEventListener("pointermove", onPointerMove);
      handle.removeEventListener("pointerup", cleanup);
      handle.removeEventListener("pointercancel", cleanup);
    };

    handle.addEventListener("pointermove", onPointerMove);
    handle.addEventListener("pointerup", cleanup, { once: true });
    handle.addEventListener("pointercancel", cleanup, { once: true });
  };

  const classNames = [
    "os-window",
    focused ? "focused" : "",
    win.minimized ? "minimized" : "",
    win.maximized ? "maximized" : "",
    win.cinemaMode ? "proof-cinema-window" : "",
    win.gameFullscreen ? "game-fullscreen" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const style: React.CSSProperties = {
    ["--chrome" as string]: win.chrome,
    left: `${win.left}px`,
    top: `${win.top}px`,
    zIndex: win.zIndex,
    ...(win.width !== undefined ? { width: `${win.width}px` } : {}),
    ...(win.height !== undefined ? { height: `${win.height}px` } : {}),
    ...(win.closing
      ? { opacity: 0, transform: "scale(.92)" }
      : {}),
  };

  return (
    <section
      ref={winRef}
      id={`os-win-${win.id}`}
      className={classNames}
      data-app={win.id}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby={`window-title-${win.id}`}
      style={style}
      onPointerDown={() => onFocus(win.id)}
    >
      <header
        className="window-titlebar"
        onDoubleClick={() => onToggleMaximize(win.id)}
        onPointerDown={handleTitlePointerDown}
      >
        <div className="window-controls">
          <button
            className="window-control close"
            type="button"
            aria-label={`Close ${win.title}`}
            onClick={(event) => {
              event.stopPropagation();
              onClose(win.id);
            }}
          />
          <button
            className="window-control min"
            type="button"
            aria-label={`Minimize ${win.title}`}
            onClick={(event) => {
              event.stopPropagation();
              onMinimize(win.id);
            }}
          />
          <button
            className="window-control max"
            type="button"
            aria-label={`Maximize ${win.title}`}
            onClick={(event) => {
              event.stopPropagation();
              onToggleMaximize(win.id);
            }}
          />
        </div>
        <strong className="window-title" id={`window-title-${win.id}`}>
          {win.title}
        </strong>
        <span className="window-meta">{win.subtitle}</span>
      </header>
      <div className="window-body">{children}</div>
      <i
        className="resize-handle rh-w"
        data-resize="w"
        onPointerDown={(e) => handleResizePointerDown("w", e)}
      />
      <i
        className="resize-handle rh-e"
        data-resize="e"
        onPointerDown={(e) => handleResizePointerDown("e", e)}
      />
      <i
        className="resize-handle rh-s"
        data-resize="s"
        onPointerDown={(e) => handleResizePointerDown("s", e)}
      />
      <i
        className="resize-handle rh-sw"
        data-resize="sw"
        onPointerDown={(e) => handleResizePointerDown("sw", e)}
      />
      <i
        className="resize-handle rh-se"
        data-resize="se"
        onPointerDown={(e) => handleResizePointerDown("se", e)}
      />
    </section>
  );
}
