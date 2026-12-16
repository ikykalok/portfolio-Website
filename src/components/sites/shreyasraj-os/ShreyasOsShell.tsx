"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import "./shreyas-os.css";
import {
  ASSET_PREFIX,
  appMeta,
  dailyQuotes,
  desktopApps,
  dockItems,
  musicTracks,
  portraitPoses,
  wallpaperNames,
  type AppId,
} from "./data";
import { OsWindow, type WindowInstance } from "./OsWindow";
import {
  AboutApp,
  AchievementsApp,
  BlogApp,
  ClientResultsApp,
  EmergencyApp,
  FounderApp,
  JourneyApp,
  KeysApp,
  ProjectsApp,
  RickrollApp,
  SocialsApp,
  SystemsApp,
  UpdatesApp,
} from "./apps/CoreApps";
import {
  BrowserApp,
  ContactApp,
  GamesApp,
  LearnApp,
  MusicApp,
  TestimonialsApp,
  VoiceAgentApp,
} from "./apps/InteractiveApps";
import { CaseFilesApp, PrankFinderApp } from "./apps/FinderApps";
import {
  FounderRunApp,
  HackTerminalApp,
  WhiteboardApp,
} from "./apps/UtilityApps";

interface ToastItem {
  id: number;
  title: string;
  message: string;
  fading?: boolean;
}

interface BootLogItem {
  id: number;
  html: string;
  isFinal: boolean;
}

type DesktopLayout = Record<string, { x: number; y: number }>;
type WidgetLayout = Record<string, { x: number; y: number }>;

const DESKTOP_LAYOUT_KEY = "raj-os-desktop-layout-v1";
const WIDGET_LAYOUT_KEY = "raj-os-widget-layout-v1";
const VISITS_KEY = "raj-os-visits";

export function ShreyasOsShell() {
  const [booted, setBooted] = useState(false);
  const [bootPct, setBootPct] = useState(0);
  const [bootStatus, setBootStatus] = useState("waking up the founder...");
  const [bootLogs, setBootLogs] = useState<BootLogItem[]>([]);

  const [theme, setTheme] = useState<"day" | "night" | "dark">("day");
  const [brandOpen, setBrandOpen] = useState(false);

  const [clockText, setClockText] = useState("19:34");
  const [dateText, setDateText] = useState("29 JUL");
  const [tzText, setTzText] = useState("IST");

  const [todayQuote, setTodayQuote] = useState(
    "BUILD THE THING YOU KEEP WISHING EXISTED."
  );
  const [todayMotivationDate, setTodayMotivationDate] = useState("TODAY");
  const [transmissionHidden, setTransmissionHidden] = useState(false);
  const [transmissionClosing, setTransmissionClosing] = useState(false);

  const [portraitIndex, setPortraitIndex] = useState(0);
  const [secretRevealed, setSecretRevealed] = useState(false);

  const [windows, setWindows] = useState<WindowInstance[]>([]);
  const [focusedId, setFocusedId] = useState<AppId | null>(null);
  const [rickrollLabel, setRickrollLabel] = useState("your file");
  const zTopRef = useRef(1200);
  const cascadeRef = useRef(0);

  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef(1);

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const paletteInputRef = useRef<HTMLInputElement | null>(null);

  const [shutdownState, setShutdownState] = useState<{
    open: boolean;
    line: string;
    powerReady: boolean;
  }>({
    open: false,
    line: "SHREYAS OS is shutting down...",
    powerReady: false,
  });

  // Music state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [musicDeckOpen, setMusicDeckOpen] = useState(false);
  const [musicIndex, setMusicIndex] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicProgress, setMusicProgress] = useState(0);
  const [musicVolume, setMusicVolume] = useState(0.72);

  // Desktop icon & movable widget positions
  const [desktopLayout, setDesktopLayout] = useState<DesktopLayout>({});
  const [draggingIconId, setDraggingIconId] = useState<string | null>(null);
  const suppressClickRef = useRef<string | null>(null);

  const [widgetLayout, setWidgetLayout] = useState<WidgetLayout>({});
  const [draggingWidgetId, setDraggingWidgetId] = useState<string | null>(null);

  // Dock auto-hide
  const dockRef = useRef<HTMLElement | null>(null);
  const [dockHoverable, setDockHoverable] = useState(false);
  const [dockVisible, setDockVisible] = useState(false);

  // Wallpaper rotator
  const [wallpaperReady, setWallpaperReady] = useState(false);
  const [activeLayer, setActiveLayer] = useState<0 | 1>(0);
  const [layerIndices, setLayerIndices] = useState<[number, number | null]>([
    0,
    null,
  ]);

  const bootConsoleRef = useRef<HTMLDivElement | null>(null);
  const bootedRef = useRef(false);
  const visitsRef = useRef<Set<string>>(new Set());

  const toast = useCallback((title: string, message: string) => {
    const id = toastIdRef.current++;
    setToasts((prev) => [...prev, { id, title, message }]);
    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, fading: true } : t))
      );
    }, 3600);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3950);
  }, []);

  const finishBoot = useCallback(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;
    setBooted(true);
    setTimeout(() => {
      toast("SYSTEM ONLINE", "Shreyas OS loaded. Open an app or press ⌘K.");
    }, 680);
  }, [toast]);

  // Initial client hydration: theme, clock, quotes, storage, visits
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClockText(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
      setDateText(
        now
          .toLocaleDateString([], { day: "2-digit", month: "short" })
          .toUpperCase()
      );
      const zone = Intl.DateTimeFormat([], { timeZoneName: "short" })
        .formatToParts(now)
        .find((part) => part.type === "timeZoneName");
      setTzText(zone ? zone.value.toUpperCase() : "LOCAL");
    };

    const rafId = requestAnimationFrame(() => {
      const storedMode = localStorage.getItem("raj-os-mode");
      if (storedMode === "dark") setTheme("dark");

      try {
        const savedVisits = JSON.parse(localStorage.getItem(VISITS_KEY) || "[]");
        if (Array.isArray(savedVisits)) {
          visitsRef.current = new Set(savedVisits);
        }
      } catch {
        // ignore
      }

      try {
        const savedDesktop = JSON.parse(
          localStorage.getItem(DESKTOP_LAYOUT_KEY) || "{}"
        );
        if (savedDesktop && typeof savedDesktop === "object") {
          setDesktopLayout(savedDesktop);
        }
      } catch {
        // ignore
      }

      try {
        const savedWidgets = JSON.parse(
          localStorage.getItem(WIDGET_LAYOUT_KEY) || "{}"
        );
        if (savedWidgets && typeof savedWidgets === "object") {
          setWidgetLayout(savedWidgets);
        }
      } catch {
        // ignore
      }

      const today = new Date();
      const qIndex =
        Math.floor(today.getTime() / 86400000) % dailyQuotes.length;
      setTodayQuote(dailyQuotes[qIndex]);
      setTodayMotivationDate(
        new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short" })
          .format(today)
          .toUpperCase()
      );

      const dismissedOn = localStorage.getItem("raj-os-transmission-dismissed");
      if (dismissedOn === today.toDateString()) {
        setTransmissionHidden(true);
      }

      const savedVol = Number(localStorage.getItem("raj-os-volume") || ".72");
      if (Number.isFinite(savedVol)) {
        const clamped = Math.max(0, Math.min(1, savedVol));
        setMusicVolume(clamped);
        if (audioRef.current) audioRef.current.volume = clamped;
      }

      updateClock();
    });

    const clockInterval = setInterval(updateClock, 30000);
    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(clockInterval);
    };
  }, []);

  // Boot sequence
  useEffect(() => {
    const steps = [
      {
        at: 8,
        log: "> mounting /projects ................ ok",
        status: "loading the receipts...",
      },
      {
        at: 22,
        log: "> mounting /case-files ............. ok",
        status: "opening the case files...",
      },
      {
        at: 38,
        log: "> loading client-videos ........... ok",
        status: "cueing the proof...",
      },
      {
        at: 52,
        log: "> booting ai-voice-agent .......... ok",
        status: "waking the voice agent...",
      },
      {
        at: 66,
        log: "> scanning for scammers ........... 2 found, blocked",
        status: "learning from 2019...",
      },
      {
        at: 80,
        log: "> loading founder-personality ..... 100%",
        status: "installing personality...",
      },
      {
        at: 92,
        log: "> checking coffee levels .......... critical",
        status: "ignoring coffee warning...",
      },
      {
        at: 100,
        log: "> SHREYAS OS v5.5 .............. ONLINE",
        status: "we are live.",
      },
    ];

    let pct = 0;
    let stepIndex = 0;
    let logId = 1;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const tick = () => {
      if (bootedRef.current) return;
      pct = Math.min(100, pct + (2 + Math.random() * 5));
      const shown = Math.round(pct);
      setBootPct(shown);

      const newLogs: BootLogItem[] = [];
      let nextStatus: string | null = null;
      while (stepIndex < steps.length && shown >= steps[stepIndex].at) {
        const s = steps[stepIndex];
        newLogs.push({
          id: logId++,
          html: s.log.replace(/(ok|ONLINE|100%|blocked)/g, "<b>$1</b>"),
          isFinal: s.at === 100,
        });
        nextStatus = s.status;
        stepIndex += 1;
      }
      if (newLogs.length) {
        setBootLogs((prev) => [...prev, ...newLogs]);
      }
      if (nextStatus) setBootStatus(nextStatus);

      if (shown >= 100) {
        timer = setTimeout(finishBoot, 520);
        return;
      }
      timer = setTimeout(tick, 130 + Math.random() * 120);
    };

    timer = setTimeout(tick, 260);
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [finishBoot]);

  useEffect(() => {
    if (bootConsoleRef.current) {
      bootConsoleRef.current.scrollTop = bootConsoleRef.current.scrollHeight;
    }
  }, [bootLogs]);

  // Wallpaper rotator (every 40s)
  const wallpaperStepRef = useRef(0);
  const activeLayerRef = useRef<0 | 1>(0);
  useEffect(() => {
    const timer = setInterval(() => {
      const nextStep = (wallpaperStepRef.current + 1) % wallpaperNames.length;
      wallpaperStepRef.current = nextStep;
      const targetLayer: 0 | 1 = activeLayerRef.current === 0 ? 1 : 0;
      setLayerIndices((prev) => {
        const copy: [number, number | null] = [...prev] as [
          number,
          number | null,
        ];
        copy[targetLayer] = nextStep;
        return copy;
      });
    }, 40000);
    return () => clearInterval(timer);
  }, []);

  // Dock auto-hide
  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | null = null;

    const evaluateDock = () => {
      const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
      const shouldAutoHide = hasFinePointer && window.innerWidth > 760;
      setDockHoverable(shouldAutoHide);
      if (shouldAutoHide) {
        setDockVisible(true);
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(() => setDockVisible(false), 600);
      } else {
        setDockVisible(false);
      }
    };

    evaluateDock();

    const onMouseMove = (event: MouseEvent) => {
      const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
      if (!hasFinePointer || window.innerWidth <= 760) return;
      if (window.innerHeight - event.clientY < 64) {
        setDockVisible(true);
        if (hideTimer) clearTimeout(hideTimer);
      } else if (!dockRef.current?.matches(":hover")) {
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(() => setDockVisible(false), 600);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", evaluateDock);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", evaluateDock);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  // Music player logic
  const pauseMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setMusicPlaying(false);
  }, []);

  const playMusic = useCallback(
    (overrideIndex?: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      const idx = overrideIndex ?? musicIndex;
      if (!audio.src) {
        audio.src = musicTracks[idx].src;
        audio.load();
      }
      audio
        .play()
        .then(() => {
          setMusicPlaying(true);
          toast("SOUND DECK", `${musicTracks[idx].title} is playing.`);
        })
        .catch(() =>
          toast("AUDIO BLOCKED", "Tap PLAY again to allow audio in this browser.")
        );
    },
    [musicIndex, toast]
  );

  const selectMusicTrack = useCallback(
    (index: number, shouldPlay = false) => {
      const nextIndex = (index + musicTracks.length) % musicTracks.length;
      setMusicIndex(nextIndex);
      const audio = audioRef.current;
      if (!audio) return;
      audio.src = musicTracks[nextIndex].src;
      audio.load();
      setMusicProgress(0);
      if (shouldPlay) playMusic(nextIndex);
      else setMusicPlaying(false);
    },
    [playMusic]
  );

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) playMusic();
    else pauseMusic();
  }, [pauseMusic, playMusic]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = musicTracks[0].src;
    audio.load();

    const onTimeUpdate = () => {
      setMusicProgress(
        audio.duration
          ? Math.round((audio.currentTime / audio.duration) * 1000)
          : 0
      );
    };
    const onPlay = () => setMusicPlaying(true);
    const onPause = () => setMusicPlaying(false);
    const onEnded = () => selectMusicTrack(musicIndex + 1, true);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
    };
  }, [musicIndex, selectMusicTrack]);

  // Window manager operations
  const focusWindow = useCallback((id: AppId) => {
    const nextZ = ++zTopRef.current;
    setFocusedId(id);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w))
    );
  }, []);

  const recordVisit = useCallback(
    (id: AppId, silent = false) => {
      const before = visitsRef.current.size;
      visitsRef.current.add(id);
      try {
        localStorage.setItem(
          VISITS_KEY,
          JSON.stringify([...visitsRef.current])
        );
      } catch {
        // ignore
      }
      if (!silent && visitsRef.current.size > before) {
        toast("APP DISCOVERED", `${appMeta[id].title} added to your session.`);
      }
      if (visitsRef.current.size === Object.keys(appMeta).length) {
        toast(
          "ACHIEVEMENT UNLOCKED",
          "FULL SYSTEM TOUR  -  you found every Raj OS app."
        );
      }
    },
    [toast]
  );

  const openApp = useCallback(
    (id: AppId, options?: { auto?: boolean }) => {
      const meta = appMeta[id];
      if (!meta) return;
      if (id === "testimonials" || id === "games" || id === "learn") {
        pauseMusic();
      }
      setWindows((prev) => {
        const existing = prev.find((w) => w.id === id);
        const nextZ = ++zTopRef.current;
        if (existing) {
          return prev.map((w) =>
            w.id === id
              ? { ...w, minimized: false, zIndex: nextZ, closing: false }
              : w
          );
        }
        const desktopWidth = window.innerWidth;
        const c = cascadeRef.current++;
        let left =
          desktopWidth > 760
            ? Math.min(180 + (c % 5) * 34, desktopWidth - 730)
            : 8;
        let top = desktopWidth > 760 ? 64 + (c % 5) * 27 : 8;
        if (id === "browser" && desktopWidth > 760) {
          const browserWidth = Math.min(980, desktopWidth - 56);
          left = Math.max(16, (desktopWidth - browserWidth) / 2);
          top = 48;
        }
        return [
          ...prev,
          {
            id,
            title: meta.title,
            chrome: meta.chrome,
            subtitle: meta.subtitle,
            left: Math.max(16, left),
            top,
            zIndex: nextZ,
            minimized: false,
            maximized: false,
          },
        ];
      });
      setFocusedId(id);
      recordVisit(id, options?.auto);
    },
    [pauseMusic, recordVisit]
  );

  const openRickroll = useCallback(
    (label: string) => {
      setRickrollLabel(label || "your file");
      openApp("rickroll");
    },
    [openApp]
  );

  const closeWindow = useCallback((id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, closing: true } : w))
    );
    setTimeout(() => {
      setWindows((prev) => prev.filter((w) => w.id !== id));
      setFocusedId((cur) => (cur === id ? null : cur));
    }, 150);
  }, []);

  const minimizeWindow = useCallback((id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
  }, []);

  const toggleMaximizeWindow = useCallback((id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w))
    );
  }, []);

  const moveWindow = useCallback((id: AppId, left: number, top: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, left, top } : w))
    );
  }, []);

  const resizeWindow = useCallback(
    (id: AppId, patch: { left?: number; width?: number; height?: number }) => {
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, ...patch } : w))
      );
    },
    []
  );

  const showDesktop = useCallback(() => {
    setWindows((prev) => prev.map((w) => ({ ...w, minimized: true })));
    toast("SHOW DESKTOP", "All windows minimized. Click an open app to restore it.");
  }, [toast]);

  const copyText = useCallback(
    async (value: string) => {
      try {
        await navigator.clipboard.writeText(value);
        toast("COPIED", `${value} is on your clipboard.`);
      } catch {
        toast("COPY FAILED", `Use this address: ${value}`);
      }
    },
    [toast]
  );

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "day" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("raj-os-mode", next);
      localStorage.setItem("raj-os-theme", next);
    } catch {
      // ignore
    }
  }, [theme]);

  const powerDown = useCallback((message?: string) => {
    document.body.classList.add("crt-off");
    setShutdownState({
      open: true,
      line: message || "SHREYAS OS is shutting down...",
      powerReady: false,
    });
    setTimeout(() => {
      setShutdownState({
        open: true,
        line: "It is now safe to turn off your founder.",
        powerReady: true,
      });
    }, 1600);
  }, []);

  // Command palette + Escape + Konami code
  const openPalette = useCallback(() => {
    setPaletteOpen(true);
    setPaletteQuery("");
    setTimeout(() => paletteInputRef.current?.focus(), 30);
  }, []);

  const closePalette = useCallback(() => {
    setPaletteOpen(false);
  }, []);

  const filteredCommands = useMemo(() => {
    const allCommands: Array<{ id: string; label: string; hint: string }> = [
      ...(Object.entries(appMeta) as Array<[AppId, { title: string }]>).map(
        ([id, meta]) => ({
          id,
          label: `Open ${meta.title}`,
          hint: "APP",
        })
      ),
      { id: "desktop", label: "Show desktop", hint: "SYSTEM" },
      { id: "theme", label: "Cycle day / night / dark", hint: "SYSTEM" },
      { id: "email", label: "Copy Shreyas's email", hint: "ACTION" },
    ];
    return allCommands.filter((item) =>
      item.label.toLowerCase().includes(paletteQuery.toLowerCase())
    );
  }, [paletteQuery]);

  const runCommand = useCallback(
    (id: string) => {
      closePalette();
      if (id in appMeta) openApp(id as AppId);
      else if (id === "desktop") showDesktop();
      else if (id === "theme") toggleTheme();
      else if (id === "email") copyText("shreyasrajbusiness@gmail.com");
    },
    [closePalette, copyText, openApp, showDesktop, toggleTheme]
  );

  useEffect(() => {
    const konami = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let pos = 0;

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPalette();
      }
      if (event.key === "Escape") {
        if (paletteOpen) closePalette();
        else if (focusedId) closeWindow(focusedId);
      }

      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === konami[pos]) {
        pos += 1;
        if (pos === konami.length) {
          pos = 0;
          toast(
            "CHEAT CODE ACCEPTED",
            "You found Founder Run. Now dodge everything real life throws at you."
          );
          openApp("run");
        }
      } else {
        pos = key === konami[0] ? 1 : 0;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    closePalette,
    closeWindow,
    focusedId,
    openApp,
    openPalette,
    paletteOpen,
    toast,
  ]);

  // Close brand dropdown on outside click
  useEffect(() => {
    const onDocClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".brand-cluster")) setBrandOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  // Desktop icon drag
  const startIconDrag = (
    id: AppId,
    event: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (window.innerWidth <= 760 || event.button !== 0) return;
    const button = event.currentTarget;
    const current = desktopLayout[id] || { x: 0, y: 0 };
    const startX = event.clientX;
    const startY = event.clientY;
    let moved = false;
    let latestX = current.x;
    let latestY = current.y;

    button.setPointerCapture(event.pointerId);

    const onMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      if (Math.abs(dx) + Math.abs(dy) < 7 && !moved) return;
      moved = true;
      setDraggingIconId(id);
      latestX = Math.max(-520, Math.min(520, current.x + dx));
      latestY = Math.max(-280, Math.min(470, current.y + dy));
      setDesktopLayout((prev) => ({
        ...prev,
        [id]: { x: latestX, y: latestY },
      }));
    };

    const end = () => {
      button.removeEventListener("pointermove", onMove);
      button.removeEventListener("pointerup", end);
      button.removeEventListener("pointercancel", end);
      setDraggingIconId(null);
      if (moved) {
        suppressClickRef.current = id;
        setDesktopLayout((prev) => {
          const next = { ...prev, [id]: { x: latestX, y: latestY } };
          try {
            localStorage.setItem(DESKTOP_LAYOUT_KEY, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
        setTimeout(() => {
          suppressClickRef.current = null;
        }, 0);
      }
    };

    button.addEventListener("pointermove", onMove);
    button.addEventListener("pointerup", end, { once: true });
    button.addEventListener("pointercancel", end, { once: true });
  };

  // Movable widget drag
  const startWidgetDrag = (
    id: string,
    event: React.PointerEvent<HTMLElement>
  ) => {
    if (window.innerWidth <= 900 || event.button !== 0) return;
    const target = event.target as HTMLElement;
    if (target.closest("button,a,input,textarea")) return;
    const widget = event.currentTarget;
    const current = widgetLayout[id] || { x: 0, y: 0 };
    const startX = event.clientX;
    const startY = event.clientY;
    let latestX = current.x;
    let latestY = current.y;

    widget.setPointerCapture(event.pointerId);
    setDraggingWidgetId(id);

    const onMove = (moveEvent: PointerEvent) => {
      latestX = Math.max(-700, Math.min(700, current.x + moveEvent.clientX - startX));
      latestY = Math.max(-500, Math.min(500, current.y + moveEvent.clientY - startY));
      setWidgetLayout((prev) => ({
        ...prev,
        [id]: { x: latestX, y: latestY },
      }));
    };

    const stop = () => {
      widget.removeEventListener("pointermove", onMove);
      widget.removeEventListener("pointerup", stop);
      widget.removeEventListener("pointercancel", stop);
      setDraggingWidgetId(null);
      setWidgetLayout((prev) => {
        const next = { ...prev, [id]: { x: latestX, y: latestY } };
        try {
          localStorage.setItem(WIDGET_LAYOUT_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    };

    widget.addEventListener("pointermove", onMove);
    widget.addEventListener("pointerup", stop, { once: true });
    widget.addEventListener("pointercancel", stop, { once: true });
  };

  const resetDesktopIcons = useCallback(() => {
    try {
      localStorage.removeItem(DESKTOP_LAYOUT_KEY);
    } catch {
      // ignore
    }
    setDesktopLayout({});
    toast("DESKTOP RESET", "Application icons returned to their original grid.");
  }, [toast]);

  const cyclePortrait = (event: React.MouseEvent) => {
    event.stopPropagation();
    const nextIndex = (portraitIndex + 1) % portraitPoses.length;
    setPortraitIndex(nextIndex);
    setSecretRevealed(true);
    toast(
      "POSE CHANGED",
      `${portraitPoses[nextIndex].label}. A hidden file moved into view.`
    );
  };

  const dismissTransmission = (event: React.MouseEvent) => {
    event.stopPropagation();
    try {
      localStorage.setItem(
        "raj-os-transmission-dismissed",
        new Date().toDateString()
      );
    } catch {
      // ignore
    }
    setTransmissionClosing(true);
    setTimeout(() => setTransmissionHidden(true), 180);
  };

  const openWindowIds = useMemo(() => new Set(windows.map((w) => w.id)), [windows]);

  const renderWindowBody = (win: WindowInstance) => {
    switch (win.id) {
      case "projects":
        return <ProjectsApp onToast={toast} />;
      case "revenue":
        return <ClientResultsApp onOpenApp={openApp} />;
      case "process":
        return <SystemsApp />;
      case "achievements":
        return <AchievementsApp />;
      case "testimonials":
        return (
          <TestimonialsApp
            minimized={win.minimized}
            cinemaMode={Boolean(win.cinemaMode)}
            onToggleCinema={() =>
              setWindows((prev) =>
                prev.map((w) =>
                  w.id === "testimonials"
                    ? { ...w, cinemaMode: !w.cinemaMode }
                    : w
                )
              )
            }
            onPauseMusic={pauseMusic}
            onToast={toast}
          />
        );
      case "journey":
        return <JourneyApp />;
      case "founder":
        return <FounderApp />;
      case "files":
        return <CaseFilesApp onOpenApp={openApp} onToast={toast} />;
      case "blog":
        return <BlogApp />;
      case "whiteboard":
        return <WhiteboardApp onResetDesktopIcons={resetDesktopIcons} />;
      case "socials":
        return <SocialsApp />;
      case "updates":
        return <UpdatesApp />;
      case "about":
        return <AboutApp />;
      case "contact":
        return <ContactApp onCopyText={copyText} onToast={toast} />;
      case "voice":
        return <VoiceAgentApp onOpenApp={openApp} />;
      case "browser":
        return <BrowserApp onToast={toast} />;
      case "music":
        return (
          <MusicApp
            activeIndex={musicIndex}
            onSelectTrack={selectMusicTrack}
          />
        );
      case "games":
        return (
          <GamesApp
            minimized={win.minimized}
            isFullscreen={Boolean(win.gameFullscreen)}
            onSetFullscreen={(val) =>
              setWindows((prev) =>
                prev.map((w) =>
                  w.id === "games" ? { ...w, gameFullscreen: val } : w
                )
              )
            }
            onToast={toast}
          />
        );
      case "learn":
        return <LearnApp onPauseMusic={pauseMusic} />;
      case "keys":
        return <KeysApp onOpenApp={openApp} />;
      case "prank":
        return (
          <PrankFinderApp
            onOpenApp={openApp}
            onOpenRickroll={openRickroll}
            onShowDesktop={showDesktop}
            onPowerDown={powerDown}
            onToast={toast}
          />
        );
      case "hack":
        return (
          <HackTerminalApp
            onOpenApp={openApp}
            onCloseSelf={() => closeWindow("hack")}
          />
        );
      case "emergency":
        return <EmergencyApp />;
      case "rickroll":
        return <RickrollApp label={rickrollLabel} />;
      case "run":
        return <FounderRunApp focused={focusedId === "run"} />;
    }
  };

  const currentTrack = musicTracks[musicIndex];
  const currentPose = portraitPoses[portraitIndex];

  const osClassName = [
    "os",
    booted ? "ready" : "",
    theme === "night" ? "night-mode" : "",
    theme === "dark" ? "dark-mode" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <noscript>Shreyas Raj AI OS needs JavaScript enabled.</noscript>

      <div id="boot" className={`boot${booted ? " done" : ""}`} aria-live="polite">
        <button
          className="boot-skip os-button"
          type="button"
          onClick={finishBoot}
        >
          SKIP BOOT ↗
        </button>
        <div className="boot-core">
          <div className="boot-mark sprite-mark">
            <img
              src={`${ASSET_PREFIX}/raj-front.png`}
              alt="Shreyas Raj pixel character"
            />
          </div>
          <div className="boot-brand">
            <strong>SHREYAS RAJ OS</strong>
            <span>v5.5 · founder edition</span>
          </div>
        </div>
        <div className="boot-console" ref={bootConsoleRef} aria-hidden="true">
          {bootLogs.map((log) => (
            <p
              key={log.id}
              className={`boot-log-line${log.isFinal ? " boot-log-final" : ""}`}
              dangerouslySetInnerHTML={{ __html: log.html }}
            />
          ))}
          <p className="boot-cursor">root@rajos:~$ </p>
        </div>
        <div className="boot-bar-wrap">
          <div className="boot-bar">
            <i style={{ width: `${bootPct}%` }} />
          </div>
          <div className="boot-bar-meta">
            <span>{bootStatus}</span>
            <b>{bootPct}%</b>
          </div>
        </div>
        <p className="boot-title">
          welcome to Shreyas Raj.
          <br />
          <em>this is my AI operating system.</em>
        </p>
      </div>

      <main
        id="os"
        className={osClassName}
        data-theme={theme}
        aria-label="Shreyas Raj AI OS desktop"
      >
        <header className="menubar">
          <div className="brand-cluster">
            <button
              className="brand-menu"
              type="button"
              aria-haspopup="true"
              aria-expanded={brandOpen}
              onClick={(e) => {
                e.stopPropagation();
                setBrandOpen((prev) => !prev);
              }}
            >
              <span className="brand-pixel sprite-brand">
                <img src={`${ASSET_PREFIX}/raj-front.png`} alt="" />
              </span>
              <strong>SHREYAS RAJ OS</strong>
              <i className="brand-caret" aria-hidden="true">
                ▾
              </i>
            </button>
            <div className="brand-dropdown" hidden={!brandOpen}>
              <button
                type="button"
                onClick={() => {
                  setBrandOpen(false);
                  showDesktop();
                }}
              >
                Show Desktop
              </button>
              <button
                type="button"
                onClick={() => {
                  setBrandOpen(false);
                  try {
                    localStorage.removeItem("raj-os-transmission-dismissed");
                  } catch {
                    // ignore
                  }
                  setTransmissionClosing(false);
                  setTransmissionHidden(false);
                  toast("DAILY TRANSMISSION", "Back on the desk.");
                }}
              >
                Daily Transmission
              </button>
              <button
                type="button"
                onClick={() => {
                  setBrandOpen(false);
                  openApp("hack");
                }}
              >
                Hack Raj OS
              </button>
              <span className="brand-dropdown-divider" />
              <button
                type="button"
                onClick={() => {
                  setBrandOpen(false);
                  toast("SYSTEM RESTART", "Rebooting Shreyas OS...");
                  setTimeout(() => window.location.reload(), 700);
                }}
              >
                Restart
              </button>
              <button
                type="button"
                onClick={() => {
                  setBrandOpen(false);
                  powerDown();
                }}
              >
                Shut Down
              </button>
            </div>
          </div>

          <nav className="menu-links" aria-label="System menu">
            <button type="button" onClick={() => openApp("projects")}>
              Work
            </button>
            <button type="button" onClick={() => openApp("revenue")}>
              Proof
            </button>
            <button type="button" onClick={() => openApp("journey")}>
              Journey
            </button>
            <button type="button" onClick={openPalette}>
              Search
            </button>
          </nav>

          <button
            className="mode-toggle"
            type="button"
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
          >
            <span>{theme === "dark" ? "LIGHT" : "DARK"}</span>
          </button>

          <div className="system-status">
            <span className="status-live">
              <i /> BUILDING
            </span>
            <span className="signal" aria-label="Signal connected">
              <i />
              <i />
              <i />
            </span>
            <span id="date">{dateText}</span>
            <span id="clock">{clockText}</span>
            <span id="timezone">{tzText}</span>
          </div>
        </header>

        <section id="world-scroll" className="desktop">
          <div
            className={`wallpaper-rotator${
              wallpaperReady ? " wallpaper-on" : ""
            }`}
            aria-hidden="true"
          >
            {([0, 1] as const).map((layerIdx) => {
              const nameIdx = layerIndices[layerIdx];
              const name =
                nameIdx !== null ? wallpaperNames[nameIdx] : undefined;
              const isLayerActive = activeLayer === layerIdx;
              return (
                <div
                  key={layerIdx}
                  className={`wallpaper-layer${
                    isLayerActive ? " is-active" : ""
                  }`}
                >
                  {name && (
                    <video
                      key={`${layerIdx}-${name}`}
                      className={`wallpaper-video is-active${
                        name === "founder-window" ? " no-flip" : ""
                      }`}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      src={`${ASSET_PREFIX}/wallpapers/${name}.mp4?v=vid3`}
                      onCanPlay={(e) => {
                        e.currentTarget.play().catch(() => {});
                        if (layerIdx === 0 && !wallpaperReady) {
                          setWallpaperReady(true);
                        } else if (activeLayerRef.current !== layerIdx) {
                          activeLayerRef.current = layerIdx;
                          setActiveLayer(layerIdx);
                        }
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="ambient-grid" aria-hidden="true" />
          <div className="desktop-glow" aria-hidden="true" />
          <div className="night-stars" aria-hidden="true" />
          <div className="cloud cloud-a" aria-hidden="true" />
          <div className="cloud cloud-b" aria-hidden="true" />
          <div className="cloud cloud-c" aria-hidden="true" />

          <aside
            className={`activity-stack motivation-stack${
              transmissionClosing ? " closing" : ""
            }${
              draggingWidgetId === "daily-transmission"
                ? " widget-dragging"
                : ""
            }`}
            data-movable-widget="daily-transmission"
            aria-label="Daily motivation"
            hidden={transmissionHidden}
            style={
              widgetLayout["daily-transmission"]
                ? {
                    translate: `${widgetLayout["daily-transmission"].x}px ${widgetLayout["daily-transmission"].y}px`,
                  }
                : undefined
            }
            onPointerDown={(e) => startWidgetDrag("daily-transmission", e)}
          >
            <header>
              <span>DAILY TRANSMISSION</span>
              <button
                className="motivation-close"
                type="button"
                aria-label="Close daily transmission"
                onClick={dismissTransmission}
              >
                ×
              </button>
            </header>
            <div className="motivation-card">
              <time>{todayMotivationDate}</time>
              <blockquote>{todayQuote}</blockquote>
              <small>SHREYAS OS / DAILY MOTIVATION</small>
              <button
                className="quick-sticky-button"
                type="button"
                onClick={() => openApp("whiteboard")}
              >
                + ADD A QUICK STICKY
              </button>
            </div>
          </aside>

          <h1 className="sr-only">
            Shreyas Raj, Pune-based AI YouTuber, founder of RapidXAI and builder
            of AI voice agents, WhatsApp automation, software and websites.
          </h1>

          <section className="app-grid" aria-label="Desktop applications">
            {desktopApps.map((item) => {
              if (item.kind === "external") {
                return (
                  <a
                    key={item.title}
                    className="desktop-app desktop-app-link"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ ["--app" as string]: item.appColor }}
                    aria-label={item.ariaLabel}
                  >
                    <span className="pixel-icon" aria-hidden="true">
                      <img src={item.icon} alt="" />
                    </span>
                    <strong>{item.title}</strong>
                    <small>{item.subtitle}</small>
                  </a>
                );
              }
              if (item.kind === "route") {
                return (
                  <Link
                    key={item.title}
                    className="desktop-app desktop-app-link"
                    href={item.href || "/youtube/"}
                    style={{ ["--app" as string]: item.appColor }}
                    aria-label={item.ariaLabel}
                  >
                    <span className="pixel-icon" aria-hidden="true">
                      <img src={item.icon} alt="" />
                    </span>
                    <strong>{item.title}</strong>
                    <small>{item.subtitle}</small>
                  </Link>
                );
              }

              const id = item.id!;
              const pos = desktopLayout[id];
              const isOpen = openWindowIds.has(id);
              const classes = [
                "desktop-app",
                item.featured ? "featured-app" : "",
                item.lab ? "lab-app" : "",
                isOpen ? "open" : "",
                pos ? "arranged" : "",
                draggingIconId === id ? "dragging" : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <button
                  key={id}
                  className={classes}
                  type="button"
                  data-open={id}
                  style={{
                    ["--app" as string]: item.appColor,
                    ...(pos
                      ? { transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }
                      : {}),
                  }}
                  onPointerDown={(e) => startIconDrag(id, e)}
                  onClick={() => {
                    if (suppressClickRef.current === id) return;
                    openApp(id);
                  }}
                >
                  <span className="pixel-icon" aria-hidden="true">
                    <img src={item.icon} alt="" />
                  </span>
                  <strong>{item.title}</strong>
                  <small>{item.subtitle}</small>
                  {item.badge && <b>{item.badge}</b>}
                </button>
              );
            })}
          </section>

          <aside
            className="build-ribbon"
            aria-label="Build your own AI operating system"
          >
            <a
              href="https://calendly.com/shreyasrajsony11/30min"
              target="_blank"
              rel="noreferrer"
            >
              <span>IF YOU WANT THIS FOR YOURSELF</span>
              <strong>BOOK A CALL ↗</strong>
            </a>
          </aside>

          <button
            className={`secret-folder${secretRevealed ? " revealed" : ""}`}
            type="button"
            aria-label="Open hidden do not open folder"
            onClick={() => openApp("prank")}
          >
            <span />
            <strong>DO_NOT_OPEN</strong>
            <small>YOU WILL REGRET THIS</small>
          </button>

          <button
            className={`portrait-zone${
              secretRevealed ? " secret-revealed" : ""
            }`}
            type="button"
            aria-label="Change Shreyas Raj portrait pose and reveal hidden file"
            onClick={cyclePortrait}
          >
            <span>PLAYER 01 / {currentPose.label}</span>
            <img
              src={currentPose.src}
              alt="Full-body illustrated portrait of Shreyas Raj wearing a red T-shirt"
            />
            <i aria-hidden="true" />
          </button>

          <div id="window-layer" className="window-layer" aria-live="polite">
            {windows.map((win) => (
              <OsWindow
                key={win.id}
                win={win}
                focused={focusedId === win.id}
                onFocus={focusWindow}
                onClose={closeWindow}
                onMinimize={minimizeWindow}
                onToggleMaximize={toggleMaximizeWindow}
                onMove={moveWindow}
                onResize={resizeWindow}
              >
                {renderWindowBody(win)}
              </OsWindow>
            ))}
          </div>

          <section
            id="music-deck"
            className={`music-deck${
              draggingWidgetId === "music-deck" ? " widget-dragging" : ""
            }`}
            data-movable-widget="music-deck"
            aria-label="Music player"
            hidden={!musicDeckOpen}
            style={
              widgetLayout["music-deck"]
                ? {
                    translate: `${widgetLayout["music-deck"].x}px ${widgetLayout["music-deck"].y}px`,
                  }
                : undefined
            }
            onPointerDown={(e) => startWidgetDrag("music-deck", e)}
          >
            <button
              type="button"
              aria-label="Previous track"
              onClick={() => selectMusicTrack(musicIndex - 1, true)}
            >
              ‹ PREV
            </button>
            <button
              className="music-play"
              type="button"
              aria-pressed={musicPlaying}
              onClick={toggleMusic}
            >
              {musicPlaying ? "❚❚ PAUSE" : "▶ PLAY"}
            </button>
            <button
              type="button"
              aria-label="Next track"
              onClick={() => selectMusicTrack(musicIndex + 1, true)}
            >
              NEXT ›
            </button>
            <button
              className="music-copy"
              type="button"
              onClick={() => openApp("music")}
            >
              <strong>{currentTrack.title}</strong>
              <small>{currentTrack.artist}</small>
            </button>
            <input
              type="range"
              min={0}
              max={1000}
              value={musicProgress}
              aria-label="Track progress"
              onChange={(e) => {
                const nextVal = Number(e.target.value);
                setMusicProgress(nextVal);
                const audio = audioRef.current;
                if (audio && audio.duration) {
                  audio.currentTime = (nextVal / 1000) * audio.duration;
                }
              }}
            />
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={musicVolume}
              aria-label="Music volume"
              onChange={(e) => {
                const vol = Number(e.target.value);
                setMusicVolume(vol);
                if (audioRef.current) audioRef.current.volume = vol;
                try {
                  localStorage.setItem("raj-os-volume", String(vol));
                } catch {
                  // ignore
                }
              }}
            />
            <button
              className="music-deck-close"
              type="button"
              aria-label="Close music player"
              onClick={() => setMusicDeckOpen(false)}
            >
              ×
            </button>
          </section>

          <audio ref={audioRef} id="music-audio" preload="metadata" />

          <nav
            ref={dockRef}
            className={`dock${dockHoverable ? " dock-hoverable" : ""}${
              dockVisible ? " dock-visible" : ""
            }`}
            aria-label="Application dock"
            onMouseEnter={() => {
              if (dockHoverable) setDockVisible(true);
            }}
            onMouseLeave={() => {
              if (dockHoverable) setDockVisible(false);
            }}
          >
            {dockItems.map((item, idx) => {
              if (item.kind === "divider") {
                return <span key={`div-${idx}`} className="dock-divider" />;
              }
              if (item.kind === "home") {
                return (
                  <button
                    key="dock-home"
                    type="button"
                    aria-label={item.ariaLabel}
                    onClick={showDesktop}
                  >
                    <span className="dock-icon">
                      <img src={item.icon} alt="" />
                    </span>
                    <small>{item.label}</small>
                  </button>
                );
              }
              if (item.kind === "music") {
                return (
                  <button
                    key="dock-music"
                    className={`dock-music-button${
                      musicDeckOpen ? " is-open" : ""
                    }${musicPlaying ? " is-playing" : ""}`}
                    type="button"
                    aria-expanded={musicDeckOpen}
                    aria-controls="music-deck"
                    aria-label={item.ariaLabel}
                    onClick={() => setMusicDeckOpen(true)}
                  >
                    <span
                      className="dock-icon music-dock-glyph"
                      aria-hidden="true"
                    >
                      <i />
                      <i />
                      <i />
                    </span>
                    <small>{musicPlaying ? "PLAYING" : "Music"}</small>
                  </button>
                );
              }
              const id = item.id!;
              return (
                <button
                  key={`dock-${id}`}
                  type="button"
                  data-open={id}
                  className={openWindowIds.has(id) ? "open" : ""}
                  aria-label={item.ariaLabel}
                  onClick={() => openApp(id)}
                >
                  <span className="dock-icon">
                    <img src={item.icon} alt="" />
                  </span>
                  <small>{item.label}</small>
                </button>
              );
            })}
          </nav>
        </section>
      </main>

      <div className="netlify-form-blueprints" aria-hidden="true">
        <form name="garage-mail" method="POST">
          <input type="hidden" name="form-name" value="garage-mail" />
          <input name="bot-field" />
          <input name="name" />
          <input name="email" type="email" />
          <textarea name="message" />
        </form>
        <form name="video-suggestion" method="POST">
          <input type="hidden" name="form-name" value="video-suggestion" />
          <input name="bot-field" />
          <input name="name" />
          <input name="email" type="email" />
          <textarea name="suggestion" />
        </form>
      </div>

      <div
        id="command-palette"
        className={`command-palette${paletteOpen ? " open" : ""}`}
        aria-hidden={!paletteOpen}
      >
        <button
          className="palette-backdrop"
          type="button"
          aria-label="Close command palette"
          onClick={closePalette}
        />
        <section
          className="palette-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="palette-title"
        >
          <div className="palette-titlebar">
            <span id="palette-title">SHREYAS OS SEARCH</span>
            <kbd>ESC</kbd>
          </div>
          <label>
            <span>›</span>
            <input
              ref={paletteInputRef}
              id="command-input"
              type="search"
              value={paletteQuery}
              onChange={(e) => setPaletteQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && filteredCommands[0]) {
                  runCommand(filteredCommands[0].id);
                }
              }}
              placeholder="Open an app or run a command..."
              autoComplete="off"
            />
          </label>
          <div id="command-results" className="command-results">
            {filteredCommands.map((item, index) => (
              <button
                key={item.id}
                className={`command-result${index === 0 ? " active" : ""}`}
                type="button"
                onClick={() => runCommand(item.id)}
              >
                <strong>{item.label}</strong>
                <small>{item.hint}</small>
              </button>
            ))}
          </div>
        </section>
      </div>

      <div id="toast-stack" className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="toast"
            style={
              t.fading
                ? { opacity: 0, transform: "translateX(20px)" }
                : undefined
            }
          >
            <strong>{t.title}</strong>
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      <div
        id="shutdown-screen"
        className="shutdown-screen"
        hidden={!shutdownState.open}
      >
        <div className="shutdown-inner">
          <p className="shutdown-line">{shutdownState.line}</p>
          <button
            className="shutdown-power"
            type="button"
            hidden={!shutdownState.powerReady}
            onClick={() => window.location.reload()}
          >
            <i />
            <span>POWER ON</span>
          </button>
        </div>
      </div>
    </>
  );
}
