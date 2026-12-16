"use client";

import React, { useEffect, useRef, useState } from "react";
import { ASSET_PREFIX, type AppId } from "../data";

interface StickyNoteItem {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
  rotation: number;
}

const WHITEBOARD_STORAGE_KEY = "raj-os-whiteboard-v1";
const STICKY_COLORS = ["#fff38a", "#f7b5cc", "#b9e4f0", "#c7f36b", "#d5c8f4"];

export function WhiteboardApp({
  onResetDesktopIcons,
}: {
  onResetDesktopIcons: () => void;
}) {
  const [notes, setNotes] = useState<StickyNoteItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const parsed = JSON.parse(
        localStorage.getItem(WHITEBOARD_STORAGE_KEY) || "[]"
      );
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [draft, setDraft] = useState("");
  const boardRef = useRef<HTMLDivElement | null>(null);

  const persist = (next: StickyNoteItem[]) => {
    setNotes(next);
    try {
      localStorage.setItem(
        WHITEBOARD_STORAGE_KEY,
        JSON.stringify(next.slice(0, 24))
      );
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const index = notes.length;
    const nextNote: StickyNoteItem = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      text,
      x: 18 + (index % 4) * 155,
      y: 18 + (index % 3) * 128,
      color: STICKY_COLORS[index % STICKY_COLORS.length],
      rotation: [-2, 1, -1, 2][index % 4],
    };
    setDraft("");
    persist([...notes, nextNote]);
  };

  const startNoteDrag = (
    note: StickyNoteItem,
    event: React.PointerEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
    const board = boardRef.current;
    const card = event.currentTarget.closest(".board-note") as HTMLElement | null;
    if (!board || !card) return;
    const grip = event.currentTarget;
    grip.setPointerCapture(event.pointerId);

    const startX = event.clientX;
    const startY = event.clientY;
    const baseLeft = note.x;
    const baseTop = note.y;
    let latestX = baseLeft;
    let latestY = baseTop;

    const onMove = (moveEvent: PointerEvent) => {
      const maxX = Math.max(0, board.clientWidth - card.offsetWidth);
      const maxY = Math.max(0, board.clientHeight - card.offsetHeight);
      latestX = Math.max(
        0,
        Math.min(maxX, baseLeft + moveEvent.clientX - startX)
      );
      latestY = Math.max(
        0,
        Math.min(maxY, baseTop + moveEvent.clientY - startY)
      );
      card.style.left = `${latestX}px`;
      card.style.top = `${latestY}px`;
    };

    const end = () => {
      grip.removeEventListener("pointermove", onMove);
      grip.removeEventListener("pointerup", end);
      grip.removeEventListener("pointercancel", end);
      setNotes((prev) => {
        const updated = prev.map((n) =>
          n.id === note.id ? { ...n, x: latestX, y: latestY } : n
        );
        try {
          localStorage.setItem(
            WHITEBOARD_STORAGE_KEY,
            JSON.stringify(updated.slice(0, 24))
          );
        } catch {
          // ignore
        }
        return updated;
      });
    };

    grip.addEventListener("pointermove", onMove);
    grip.addEventListener("pointerup", end, { once: true });
    grip.addEventListener("pointercancel", end, { once: true });
  };

  return (
    <div className="whiteboard-app" data-whiteboard>
      <header>
        <div>
          <span>SHREYAS OS WHITEBOARD</span>
          <h2>
            Leave a
            <br />
            <em>sticky note.</em>
          </h2>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="sticky-note-copy">YOUR NOTE</label>
          <textarea
            id="sticky-note-copy"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={180}
            rows={3}
            placeholder="What should Shreyas build, fix, or remember?"
            required
          />
          <div>
            <button type="submit">+ ADD STICKY</button>
            <button type="button" onClick={onResetDesktopIcons}>
              RESET DESKTOP ICONS
            </button>
          </div>
        </form>
      </header>
      <div
        className="whiteboard-canvas"
        ref={boardRef}
        aria-label="Draggable sticky notes"
      >
        {notes.map((note) => (
          <article
            key={note.id}
            className="board-note"
            style={{
              left: `${note.x}px`,
              top: `${note.y}px`,
              background: note.color,
              transform: `rotate(${note.rotation}deg)`,
            }}
          >
            <button
              type="button"
              className="note-grip"
              aria-label="Drag sticky note"
              onPointerDown={(e) => startNoteDrag(note, e)}
            >
              DRAG NOTE
            </button>
            <textarea
              value={note.text}
              maxLength={180}
              aria-label="Sticky note text"
              onChange={(e) => {
                const value = e.target.value;
                persist(
                  notes.map((item) =>
                    item.id === note.id ? { ...item, text: value } : item
                  )
                );
              }}
            />
            <button
              type="button"
              className="note-delete"
              aria-label="Delete sticky note"
              onClick={() =>
                persist(notes.filter((item) => item.id !== note.id))
              }
            >
              ×
            </button>
          </article>
        ))}
      </div>
      <footer>
        NOTES AND ICON POSITIONS PERSIST IN THIS BROWSER · DRAG EACH NOTE BY ITS
        TOP BAR
      </footer>
    </div>
  );
}

interface HackLine {
  id: number;
  html: string;
  cls?: string;
}

export function HackTerminalApp({
  onOpenApp,
  onCloseSelf,
}: {
  onOpenApp: (id: AppId) => void;
  onCloseSelf: () => void;
}) {
  const [lines, setLines] = useState<HackLine[]>([
    { id: 1, html: "SHREYAS OS SECURE SHELL v5.4  -  unauthorized session" },
    {
      id: 2,
      html: "This entire OS was vibe-coded. Surely the security is terrible.",
    },
    { id: 3, html: "Somewhere in here are Shreyas's API keys. Go on. Take them." },
    { id: 4, html: "Type <b>help</b> to see your options." },
  ]);
  const [cmdInput, setCmdInput] = useState("");
  const [hacking, setHacking] = useState(false);
  const nextId = useRef(5);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(
      () => inputRef.current?.focus({ preventScroll: true }),
      300
    );
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const print = (html: string, cls?: string) => {
    setLines((prev) => [...prev, { id: nextId.current++, html, cls }]);
  };

  const runHack = () => {
    const scriptLines: Array<[string, string]> = [
      ["Scanning shreyasraj.com for vulnerabilities...", ""],
      ["Found 0 open ports. Found 1 open personality.", ""],
      ["Bypassing vibe-coded authentication layer...", ""],
      ["Trying password: shreyas123... <b>REJECTED</b>", ""],
      [
        "Trying password: password123... <b>REJECTED (embarrassing for you)</b>",
        "",
      ],
      ["Brute-forcing with 4.2 million leaked passwords...", ""],
      ["ACCESS GRANTED. Downloading api_keys.env...", "hack-success"],
    ];
    setHacking(true);
    let idx = 0;
    const tick = () => {
      if (idx >= scriptLines.length) {
        setHacking(false);
        print("Wait. These keys look...", "");
        setTimeout(() => {
          onOpenApp("keys");
          print(
            "Fake. They were fake the whole time. Real secrets never ship to the browser.",
            "hack-success"
          );
        }, 900);
        return;
      }
      print(scriptLines[idx][0], scriptLines[idx][1]);
      idx += 1;
      setTimeout(tick, 420 + Math.random() * 380);
    };
    tick();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter" || hacking) return;
    const raw = cmdInput.trim();
    if (!raw) return;
    print(`root@rajos:~$ ${raw}`, "hack-echo");
    setCmdInput("");
    const cmd = raw.toLowerCase();

    if (cmd === "help") {
      print(
        "Commands: <b>ls</b>, <b>whoami</b>, <b>passwd</b>, <b>hack</b>, <b>steal keys</b>, <b>play</b>, <b>sudo make-me-rich</b>, <b>clear</b>, <b>exit</b>"
      );
    } else if (cmd === "ls") {
      print(
        "api_keys.env&nbsp;&nbsp;bank_details.txt&nbsp;&nbsp;definitely_not_a_honeypot/&nbsp;&nbsp;vibes.config"
      );
    } else if (cmd === "whoami") {
      print("script_kiddie_" + Math.floor(100 + Math.random() * 900));
    } else if (cmd === "passwd") {
      print("Hint: it is NOT shreyas123. He is 17, not stupid.");
    } else if (cmd === "clear") {
      setLines([]);
    } else if (cmd === "exit") {
      print("Session logged. Your IP has been reported to Shreyas's mom.");
      setTimeout(onCloseSelf, 1400);
    } else if (cmd === "sudo make-me-rich") {
      print(
        "Permission granted. Step 1: close this window and go build something."
      );
    } else if (cmd === "play" || cmd === "run") {
      print("Loading hidden arcade: FOUNDER RUN...");
      setTimeout(() => onOpenApp("run"), 500);
    } else if (/^(hack|sudo hack|attack|breach|exploit)$/.test(cmd)) {
      runHack();
    } else if (/steal|keys|api/.test(cmd)) {
      runHack();
    } else if (/rm -rf|format|delete/.test(cmd)) {
      print("Nice try. That trick is older than this founder.");
    } else if (/hello|hi|hey/.test(cmd)) {
      print("This is a hacking terminal, not a networking event.");
    } else {
      print(
        `'${raw}' is not recognized. Neither is your hacking ability. Type <b>help</b>.`
      );
    }
  };

  return (
    <div className="hack-terminal" data-hack-terminal>
      <div className="hack-output" ref={outputRef}>
        {lines.map((line) => (
          <p
            key={line.id}
            className={line.cls}
            dangerouslySetInnerHTML={{ __html: line.html }}
          />
        ))}
      </div>
      <label className="hack-input-row">
        <span>root@rajos:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={cmdInput}
          onChange={(e) => setCmdInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck={false}
          placeholder="type a command..."
        />
      </label>
    </div>
  );
}

const RUN_OBSTACLES = ["BUG", "SCAM", "MEETING", "DOUBT", "TAX"];
const RUN_QUIPS = [
  "A meeting got you. It happens to the best of us.",
  "Scammed again. At least this one was free.",
  "The bug won this round. Ship it anyway.",
  "Doubt is undefeated at close range. Run it back.",
  "Taxes. The one boss you cannot dodge forever.",
];

export function FounderRunApp({ focused }: { focused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [phase, setPhase] = useState<"idle" | "running" | "over">("idle");
  const [overTitle, setOverTitle] = useState("FOUNDER RUN");
  const [overCopy, setOverCopy] = useState(
    "Jump the bugs, the scams, and the pointless meetings. Grab the cash. See how long you last."
  );

  const focusedRef = useRef(focused);
  useEffect(() => {
    focusedRef.current = focused;
  }, [focused]);

  const jumpRef = useRef<() => void>(() => {});
  const startRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const GROUND = H - 48;
    const rajImg = new Image();
    rajImg.src = `${ASSET_PREFIX}/raj-front.png`;

    let bestScore = Number(localStorage.getItem("raj-os-run-best") || 0);
    setBest(bestScore);

    let state: "idle" | "running" | "over" = "idle";
    let player = { x: 70, y: GROUND, vy: 0, w: 30, h: 42, onGround: true };
    let obstacles: Array<{
      x: number;
      y: number;
      w: number;
      h: number;
      label: string;
    }> = [];
    let coins: Array<{ x: number; y: number; r: number; got: boolean }> = [];
    let platforms: Array<{ x: number; y: number; w: number }> = [];
    let speed = 4.2;
    let currentScore = 0;
    let jumps = 0;
    let spawnTimer = 50;
    let coinTimer = 70;
    let platTimer = 120;
    let raf = 0;

    const reset = () => {
      player = { x: 70, y: GROUND, vy: 0, w: 30, h: 42, onGround: true };
      obstacles = [];
      coins = [];
      platforms = [];
      speed = 4.2;
      currentScore = 0;
      jumps = 0;
      spawnTimer = 50;
      coinTimer = 70;
      platTimer = 120;
      setScore(0);
    };

    const rect = (x: number, y: number, w: number, h: number, fill: string) => {
      ctx.fillStyle = fill;
      ctx.fillRect(x, y, w, h);
    };

    const gameOver = () => {
      state = "over";
      setPhase("over");
      const floored = Math.floor(currentScore);
      if (floored > bestScore) {
        bestScore = floored;
        localStorage.setItem("raj-os-run-best", String(bestScore));
        setBest(bestScore);
      }
      const quip = RUN_QUIPS[floored % RUN_QUIPS.length];
      setOverTitle(`RUN OVER · ${floored}`);
      setOverCopy(`${quip} Press space or tap to run it back.`);
    };

    const loop = () => {
      if (state !== "running") return;
      ctx.clearRect(0, 0, W, H);
      rect(0, 0, W, H, "#fbe3ec");
      rect(0, GROUND + player.h, W, H, "#efd0b7");
      ctx.fillStyle = "rgba(247,169,189,.55)";
      for (let i = 0; i < 5; i++) {
        const hx = i * 190 - ((currentScore * 0.9) % 190) - 40;
        ctx.beginPath();
        ctx.moveTo(hx, GROUND + player.h);
        ctx.lineTo(hx + 90, GROUND + player.h - 60);
        ctx.lineTo(hx + 180, GROUND + player.h);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(123,22,53,.16)";
      for (let i = 0; i < 6; i++) {
        const cx = i * 150 - ((currentScore * 1.4) % 150);
        ctx.fillRect(cx, 40 + (i % 2) * 22, 46, 14);
      }
      ctx.fillStyle = "#17131b";
      ctx.fillRect(0, GROUND + player.h, W, 4);
      ctx.fillStyle = "rgba(123,22,53,.25)";
      for (let i = 0; i < W / 40 + 1; i++) {
        const bx = i * 40 - ((currentScore * speed) % 40);
        ctx.fillRect(bx, GROUND + player.h + 6, 2, 10);
      }

      const prevBottom = player.y + player.h;
      player.vy += 0.66;
      player.y += player.vy;
      player.onGround = false;
      platforms.forEach((p) => {
        const withinX =
          player.x + player.w > p.x + 4 && player.x < p.x + p.w - 4;
        if (
          withinX &&
          player.vy >= 0 &&
          prevBottom <= p.y + 6 &&
          player.y + player.h >= p.y
        ) {
          player.y = p.y - player.h;
          player.vy = 0;
          player.onGround = true;
          jumps = 0;
        }
      });
      if (player.y >= GROUND) {
        player.y = GROUND;
        player.vy = 0;
        player.onGround = true;
        jumps = 0;
      }

      if (rajImg.complete && rajImg.naturalWidth) {
        ctx.drawImage(rajImg, player.x - 8, player.y - 6, 46, player.h + 10);
      } else {
        rect(player.x, player.y, player.w, player.h, "#7b1635");
      }

      if (--platTimer <= 0) {
        const py = GROUND - 40 - Math.random() * 90;
        const pw = 70 + Math.random() * 70;
        platforms.push({ x: W + 30, y: py, w: pw });
        coins.push({ x: W + 30 + pw / 2, y: py - 22, r: 11, got: false });
        platTimer = 150 + Math.random() * 120;
      }

      if (--spawnTimer <= 0) {
        const label =
          RUN_OBSTACLES[Math.floor(Math.random() * RUN_OBSTACLES.length)];
        const h = 30 + Math.random() * 24;
        obstacles.push({
          x: W + 20,
          y: GROUND + player.h - h,
          w: 28 + label.length * 3,
          h,
          label,
        });
        spawnTimer = Math.max(42, 96 - speed * 5) + Math.random() * 34;
      }

      if (--coinTimer <= 0) {
        coins.push({
          x: W + 20,
          y: GROUND - 30 - Math.random() * 40,
          r: 11,
          got: false,
        });
        coinTimer = 120 + Math.random() * 90;
      }

      platforms.forEach((p) => {
        p.x -= speed;
        rect(p.x, p.y, p.w, 14, "#c7f36b");
        ctx.fillStyle = "#17131b";
        ctx.fillRect(p.x, p.y, p.w, 3);
        ctx.fillRect(p.x, p.y + 11, p.w, 3);
      });
      platforms = platforms.filter((p) => p.x + p.w > -10);

      ctx.font = "bold 9px 'Silkscreen', monospace";
      obstacles.forEach((o) => {
        o.x -= speed;
        rect(o.x, o.y, o.w, o.h, "#17131b");
        ctx.fillStyle = "#ff6b63";
        ctx.fillRect(o.x + 3, o.y + 3, o.w - 6, 4);
        ctx.fillStyle = "#fff8dc";
        ctx.textAlign = "center";
        ctx.fillText(o.label, o.x + o.w / 2, o.y + o.h / 2 + 3);
        if (
          player.x < o.x + o.w - 6 &&
          player.x + player.w > o.x + 6 &&
          player.y + player.h > o.y + 4
        ) {
          gameOver();
        }
      });
      obstacles = obstacles.filter((o) => o.x + o.w > -10);

      coins.forEach((c) => {
        c.x -= speed;
        if (!c.got) {
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          ctx.fillStyle = "#ffd95a";
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = "#17131b";
          ctx.stroke();
          ctx.fillStyle = "#17131b";
          ctx.textAlign = "center";
          ctx.font = "bold 11px 'Silkscreen', monospace";
          ctx.fillText("₹", c.x, c.y + 4);
          const dx = player.x + player.w / 2 - c.x;
          const dy = player.y + player.h / 2 - c.y;
          if (Math.hypot(dx, dy) < c.r + 20) {
            c.got = true;
            currentScore += 15;
          }
        }
      });
      coins = coins.filter((c) => c.x > -20 && !c.got);

      currentScore += 0.16;
      speed += 0.0016;
      setScore(Math.floor(currentScore));
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      reset();
      state = "running";
      setPhase("running");
      cancelAnimationFrame(raf);
      loop();
    };

    const jump = () => {
      if (state === "idle" || state === "over") {
        start();
        return;
      }
      if (player.onGround) {
        player.vy = -13.6;
        player.onGround = false;
        jumps = 1;
      } else if (jumps < 2) {
        player.vy = -11.6;
        jumps = 2;
      }
    };

    startRef.current = start;
    jumpRef.current = jump;

    const keyHandler = (e: KeyboardEvent) => {
      if (!focusedRef.current) return;
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener("keydown", keyHandler);

    reset();
    ctx.clearRect(0, 0, W, H);
    rect(0, 0, W, H, "#fbe3ec");
    rect(0, GROUND + 42, W, H, "#efd0b7");
    ctx.fillStyle = "#17131b";
    ctx.fillRect(0, GROUND + 42, W, 3);
    const drawIdle = () => {
      if (rajImg.complete && rajImg.naturalWidth) {
        ctx.drawImage(rajImg, 62, GROUND - 6, 46, 52);
      }
    };
    if (rajImg.complete) drawIdle();
    else rajImg.onload = drawIdle;

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", keyHandler);
    };
  }, []);

  return (
    <div className="run-app" data-run-app>
      <div className="run-hud">
        <span className="run-kicker">FOUNDER RUN</span>
        <div className="run-scores">
          <span>
            SCORE <b>{score}</b>
          </span>
          <span>
            BEST <b>{best}</b>
          </span>
        </div>
      </div>
      <div className="run-stage">
        <canvas
          ref={canvasRef}
          width={720}
          height={300}
          onPointerDown={(e) => {
            e.preventDefault();
            jumpRef.current();
          }}
        />
        <div
          className={`run-overlay${phase === "running" ? " hidden" : ""}`}
        >
          <strong>{overTitle}</strong>
          <p>{overCopy}</p>
          <button
            type="button"
            className="run-start"
            onClick={() => startRef.current()}
          >
            PRESS SPACE / TAP TO START
          </button>
        </div>
      </div>
      <p className="run-hint">
        SPACE or TAP to jump · again mid-air for a double jump · land on the
        green platforms, grab the ₹, dodge everything.
      </p>
    </div>
  );
}
