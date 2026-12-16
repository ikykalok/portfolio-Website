"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ASSET_PREFIX,
  learningVideos,
  musicTracks,
  proofVideos,
  type AppId,
} from "../data";

export function TestimonialsApp({
  minimized,
  cinemaMode,
  onToggleCinema,
  onPauseMusic,
  onToast,
}: {
  minimized: boolean;
  cinemaMode: boolean;
  onToggleCinema: () => void;
  onPauseMusic: () => void;
  onToast: (title: string, message: string) => void;
}) {
  const [selectedId, setSelectedId] = useState(proofVideos[0].id);
  const [autoplay, setAutoplay] = useState(false);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const active =
    proofVideos.find((v) => v.id === selectedId) ?? proofVideos[0];

  const embedUrl = minimized
    ? "about:blank"
    : `https://www.youtube-nocookie.com/embed/${active.id}?${
        autoplay ? "autoplay=1&" : ""
      }rel=0&modestbranding=1`;

  return (
    <div className="app-content video-proof-app">
      <span className="app-kicker">CLIENT VOICES / YOUTUBE</span>
      <h2 className="app-heading">
        Do not trust me.
        <br />
        <em>Press play.</em>
      </h2>
      <p className="app-deck">
        Five real RapidXAI client testimonial videos with their actual voices.
        Choose a card to play it here, expand the theater, or open the canonical
        YouTube upload.
      </p>
      <section
        className={`proof-theater${cinemaMode ? " cinema-mode" : ""}`}
        data-proof-theater
      >
        <div className="proof-screen">
          <div className="proof-screen-bar">
            <span>
              <i /> NOW PLAYING
            </span>
            <strong data-proof-now>{active.label}</strong>
            <small data-proof-duration>{active.duration}</small>
          </div>
          <div className="proof-frame-wrap">
            <iframe
              data-proof-frame
              src={embedUrl}
              title={`${active.label} client testimonial`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="proof-screen-actions">
            <button
              type="button"
              data-proof-expand
              aria-pressed={cinemaMode}
              onClick={onToggleCinema}
            >
              {cinemaMode ? "EXIT THEATER" : "EXPAND THEATER"}
            </button>
            <a
              data-proof-external
              href={active.url}
              target="_blank"
              rel="noreferrer"
            >
              OPEN ON YOUTUBE ↗
            </a>
          </div>
          <div className="proof-story">
            <small>THE STORY BEHIND THIS FILE</small>
            <p data-proof-story>{active.story}</p>
          </div>
        </div>
        <div className="proof-playlist" aria-label="Client testimonial videos">
          {proofVideos.map((video, index) => {
            const isSelected = video.id === active.id;
            const thumbFailed = Boolean(failedThumbs[video.id]);
            return (
              <button
                key={video.id}
                className={`proof-video-card ${isSelected ? "active" : ""}`}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  onPauseMusic();
                  setSelectedId(video.id);
                  setAutoplay(true);
                  onToast("PROOF LOADED", `${video.label} · ${video.duration}`);
                }}
              >
                <span
                  className={`proof-thumb${thumbFailed ? " thumb-error" : ""}`}
                >
                  {!thumbFailed && (
                    <img
                      src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                      alt={`${video.label} YouTube thumbnail`}
                      loading="lazy"
                      onError={() =>
                        setFailedThumbs((prev) => ({ ...prev, [video.id]: true }))
                      }
                    />
                  )}
                  <i aria-hidden="true" />
                  <time>{video.duration}</time>
                </span>
                <span className="proof-card-copy">
                  <small>
                    {String(index + 1).padStart(2, "0")} / CLIENT VOICE
                  </small>
                  <strong>{video.label}</strong>
                  <em>{video.type}</em>
                </span>
              </button>
            );
          })}
        </div>
      </section>
      <p className="source-note">
        No invented client names, companies, or outcomes. The clean service
        labels are navigation categories; playback and source titles come
        directly from YouTube.
      </p>
    </div>
  );
}

export function LearnApp({ onPauseMusic }: { onPauseMusic: () => void }) {
  const [selectedId, setSelectedId] = useState(learningVideos[0].id);
  const [autoplay, setAutoplay] = useState(false);
  const active =
    learningVideos.find((v) => v.id === selectedId) ?? learningVideos[0];

  return (
    <div className="app-content learn-app">
      <span className="app-kicker">SHREYAS RAJ / VIDEO LIBRARY</span>
      <h2 className="app-heading">
        Learn from the
        <br />
        <em>actual uploads.</em>
      </h2>
      <p className="app-deck">
        A direct library of practical builds, agency lessons, voice
        infrastructure, client acquisition, and personal-brand systems from my
        YouTube channel.
      </p>
      <section className="learn-library" data-learn-library>
        <div className="learn-player">
          <iframe
            data-learn-frame
            src={`https://www.youtube-nocookie.com/embed/${active.id}?${
              autoplay ? "autoplay=1&" : ""
            }rel=0&modestbranding=1`}
            title={active.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <div>
            <strong data-learn-now>{active.title}</strong>
            <a
              data-learn-external
              href={active.url}
              target="_blank"
              rel="noreferrer"
            >
              OPEN ON YOUTUBE ↗
            </a>
          </div>
        </div>
        <div className="learn-video-grid">
          {learningVideos.map((video, index) => {
            const isSelected = video.id === active.id;
            return (
              <button
                key={video.id}
                className={isSelected ? "active" : ""}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  onPauseMusic();
                  setSelectedId(video.id);
                  setAutoplay(true);
                }}
              >
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                />
                <span>
                  <small>{String(index + 1).padStart(2, "0")} / VIDEO</small>
                  <strong>{video.title}</strong>
                </span>
              </button>
            );
          })}
        </div>
        <a
          className="youtube-library-link"
          href="https://www.youtube.com/@AIwithShreyasRaj/videos"
          target="_blank"
          rel="noreferrer"
        >
          OPEN THE FULL YOUTUBE LIBRARY ↗
        </a>
      </section>
    </div>
  );
}

export function MusicApp({
  activeIndex,
  onSelectTrack,
}: {
  activeIndex: number;
  onSelectTrack: (index: number, shouldPlay: boolean) => void;
}) {
  return (
    <div className="app-content music-app">
      <span className="app-kicker">SHREYAS&apos;S CURRENT ROTATION</span>
      <h2 className="app-heading">
        Sound on.
        <br />
        <em>Build mode.</em>
      </h2>
      <p className="app-deck">
        The player never autostarts. Pick a track here or use the compact deck
        on the desktop.
      </p>
      <div className="music-library">
        {musicTracks.map((track, index) => (
          <button
            key={track.src}
            type="button"
            className={index === activeIndex ? "active" : ""}
            onClick={() => onSelectTrack(index, true)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{track.title}</strong>
            <small>{track.artist}</small>
            <time>{track.duration}</time>
          </button>
        ))}
      </div>
      <p className="source-note">
        MEDIA NOTE: public deployment requires web-distribution permission for
        every track. Playback is opt-in and local to this browser tab.
      </p>
    </div>
  );
}

export function BrowserApp({
  onToast,
}: {
  onToast: (title: string, message: string) => void;
}) {
  const [address, setAddress] = useState("rapidxai.com");
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);

  const normalizeUrl = (value: string) => {
    const trimmed = value.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  };

  const navigateBrowser = (rawValue?: string) => {
    const url = normalizeUrl(rawValue ?? address);
    const display = url.replace(/^https?:\/\//i, "");
    setAddress(display);
    setLoadedUrl(url);
    onToast("RAJNET", `Loading ${display}`);
  };

  return (
    <div className="browser-app">
      <div className="browser-toolbar">
        <button
          type="button"
          aria-label="Browser home"
          onClick={() => setLoadedUrl(null)}
        >
          ⌂
        </button>
        <label>
          <span>HTTPS://</span>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") navigateBrowser();
            }}
            aria-label="Web address"
          />
        </label>
        <button type="button" onClick={() => navigateBrowser()}>
          GO
        </button>
        <button
          type="button"
          onClick={() =>
            window.open(normalizeUrl(address), "_blank", "noopener,noreferrer")
          }
        >
          OPEN ↗
        </button>
      </div>
      <nav className="browser-bookmarks" aria-label="Browser bookmarks">
        <button
          type="button"
          onClick={() => navigateBrowser("https://rapidxai.com")}
        >
          RAPIDXAI
        </button>
        <button
          type="button"
          onClick={() =>
            navigateBrowser("https://www.youtube.com/@AIwithShreyasRaj")
          }
        >
          YOUTUBE
        </button>
        <button
          type="button"
          onClick={() =>
            navigateBrowser("https://www.instagram.com/shreyasrajthegr8/")
          }
        >
          INSTAGRAM
        </button>
        <button
          type="button"
          onClick={() => navigateBrowser("https://github.com/TopR9595")}
        >
          GITHUB
        </button>
      </nav>
      {loadedUrl === null && (
        <div className="browser-start">
          <img src={`${ASSET_PREFIX}/premium-world/update-terminal.png`} alt="" />
          <span>RAJNET / READY</span>
          <h2>
            Where do you
            <br />
            <em>want to go?</em>
          </h2>
          <p>
            This is a working browser surface. Some websites block embedded
            viewing; OPEN ↗ always launches the address in a full browser tab.
          </p>
        </div>
      )}
      {loadedUrl !== null && (
        <iframe
          className="browser-frame"
          title="RajNet browser page"
          src={loadedUrl}
        />
      )}
    </div>
  );
}

export function ContactApp({
  onCopyText,
  onToast,
}: {
  onCopyText: (value: string) => void;
  onToast: (title: string, message: string) => void;
}) {
  const [garageStatus, setGarageStatus] = useState(
    "NETLIFY DELIVERY · EMAIL FALLBACK READY"
  );
  const [garageMailto, setGarageMailto] = useState<string | null>(null);
  const [garageBusy, setGarageBusy] = useState(false);

  const [videoStatus, setVideoStatus] = useState(
    "GOOD IDEAS BECOME PUBLIC BUILDS"
  );
  const [videoMailto, setVideoMailto] = useState<string | null>(null);
  const [videoBusy, setVideoBusy] = useState(false);

  const submitForm = async (
    event: React.FormEvent<HTMLFormElement>,
    kind: "garage-mail" | "video-suggestion"
  ) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const setBusy = kind === "garage-mail" ? setGarageBusy : setVideoBusy;
    const setStatus = kind === "garage-mail" ? setGarageStatus : setVideoStatus;
    const setMailto = kind === "garage-mail" ? setGarageMailto : setVideoMailto;

    setStatus("TRANSMITTING…");
    setMailto(null);
    setBusy(true);

    const formData = new FormData(form);
    const data = Object.fromEntries(formData) as Record<string, string>;
    const body = new URLSearchParams(formData as unknown as Record<string, string>).toString();

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus(
        kind === "video-suggestion"
          ? "IDEA QUEUED. THANK YOU."
          : "MESSAGE DELIVERED TO RAJ."
      );
      onToast("GARAGE MAIL", "Transmission received. Shreyas has your note.");
      form.reset();
    } catch {
      const subject =
        kind === "video-suggestion"
          ? "Video suggestion for Shreyas"
          : "Garage Mail for Shreyas";
      const message = data.message || data.suggestion || "";
      const href = `mailto:shreyasrajbusiness@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(
        `${message}\n\nFrom: ${data.name || ""} <${data.email || ""}>`
      )}`;
      setStatus("NETLIFY IS NOT ACTIVE HERE. ");
      setMailto(href);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="app-content">
      <span className="app-kicker">OPEN A CHANNEL</span>
      <h2 className="app-heading">
        Bring me a real
        <br />
        <em>business problem.</em>
      </h2>
      <p className="app-deck">
        If the problem is expensive, repetitive, slow, or impossible to scale
        manually, there is probably a system worth building.
      </p>
      <div className="contact-panel">
        <div className="contact-links">
          <a
            className="big-contact"
            href="mailto:shreyasrajbusiness@gmail.com"
          >
            SHREYAS@RAPID-XAI.COM ↗
          </a>
          <a
            className="big-contact"
            href="https://calendly.com/shreyasrajsony11/30min"
            target="_blank"
            rel="noreferrer"
          >
            BOOK A 30-MIN CALL ↗
          </a>
          <button
            className="contact-option"
            type="button"
            onClick={() => onCopyText("shreyasrajbusiness@gmail.com")}
          >
            COPY EMAIL TO CLIPBOARD
          </button>
          <a
            className="contact-option"
            href="https://rapidxai.com"
            target="_blank"
            rel="noreferrer"
          >
            VISIT RAPIDXAI.COM
          </a>
        </div>
        <aside className="system-card">
          <p className="availability">
            <i /> SELECT BUILDS OPEN
          </p>
          <ul>
            <li>AI voice agents</li>
            <li>Revenue automations</li>
            <li>Premium web systems</li>
            <li>Product experiences</li>
          </ul>
          <p className="source-note">
            BEST INPUT: the constraint, current cost, desired outcome, and
            deadline.
          </p>
        </aside>
      </div>
      <div className="garage-mail-grid">
        <form
          className="garage-mail"
          name="garage-mail"
          method="POST"
          onSubmit={(e) => submitForm(e, "garage-mail")}
        >
          <input type="hidden" name="form-name" value="garage-mail" />
          <input
            className="form-trap"
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
          />
          <header>
            <span>GARAGE MAIL</span>
            <small>DIRECT TO RAJ</small>
          </header>
          <label>
            Your name
            <input
              name="name"
              type="text"
              maxLength={80}
              required
              autoComplete="name"
            />
          </label>
          <label>
            Your email
            <input
              name="email"
              type="email"
              maxLength={160}
              required
              autoComplete="email"
            />
          </label>
          <label>
            What should we build?
            <textarea name="message" rows={4} maxLength={1600} required />
          </label>
          <button type="submit" disabled={garageBusy}>
            SEND MESSAGE ↗
          </button>
          <p className="form-status" aria-live="polite">
            {garageStatus}
            {garageMailto && <a href={garageMailto}>SEND BY EMAIL ↗</a>}
          </p>
        </form>
        <form
          className="garage-mail suggestion-mail"
          name="video-suggestion"
          method="POST"
          onSubmit={(e) => submitForm(e, "video-suggestion")}
        >
          <input type="hidden" name="form-name" value="video-suggestion" />
          <input
            className="form-trap"
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
          />
          <header>
            <span>VIDEO SUGGESTION</span>
            <small>CONTENT QUEUE</small>
          </header>
          <label>
            Your name
            <input
              name="name"
              type="text"
              maxLength={80}
              required
              autoComplete="name"
            />
          </label>
          <label>
            Reply email
            <input
              name="email"
              type="email"
              maxLength={160}
              required
              autoComplete="email"
            />
          </label>
          <label>
            What should Shreyas make?
            <textarea name="suggestion" rows={4} maxLength={1000} required />
          </label>
          <button type="submit" disabled={videoBusy}>
            QUEUE THE IDEA ↗
          </button>
          <p className="form-status" aria-live="polite">
            {videoStatus}
            {videoMailto && <a href={videoMailto}>SEND BY EMAIL ↗</a>}
          </p>
        </form>
      </div>
    </div>
  );
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  [index: number]: SpeechRecognitionAlternativeLike;
}
interface SpeechRecognitionEventLike {
  results: { [index: number]: SpeechRecognitionResultLike };
}
interface SpeechRecognitionErrorEventLike {
  error: string;
}
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  addEventListener: (
    type: string,
    listener: (event: unknown) => void
  ) => void;
}

export function VoiceAgentApp({
  onOpenApp,
}: {
  onOpenApp: (id: AppId) => void;
}) {
  const voiceSupported = useSyncExternalStore(
    () => () => {},
    () => {
      const w = window as unknown as {
        SpeechRecognition?: unknown;
        webkitSpeechRecognition?: unknown;
      };
      return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
    },
    () => true
  );
  const [lines, setLines] = useState<Array<{ role: "RAJ OS" | "YOU"; text: string }>>([
    { role: "RAJ OS", text: "Say “show me the projects” or type below." },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [dograhAgent, setDograhAgent] = useState("1");
  const transcriptRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const speak = (copy: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(copy);
    utterance.rate = 1.05;
    utterance.pitch = 0.94;
    window.speechSynthesis.speak(utterance);
  };

  const answer = useCallback(
    (query: string) => {
      const clean = query.trim();
      if (!clean) {
        setStatus("TYPE OR SAY SOMETHING FIRST");
        return;
      }
      const q = clean.toLowerCase();
      let response =
        "I can open projects, results, systems, testimonials, the journey, Founder.txt, socials, browser, or the emergency contact channel.";
      let target: AppId | undefined;
      if (/project|kawsay|ship|work/.test(q)) {
        response =
          "Opening the shipped project files. Kawsaypac Preview 3 is the final commerce preview.";
        target = "projects";
      } else if (/result|revenue|number|proof|money/.test(q)) {
        response =
          "Opening public results and inspectable proof. Internal company revenue stays private.";
        target = "revenue";
      } else if (/system|process|how.*work/.test(q)) {
        response = "Opening the RapidXAI operating system and delivery loop.";
        target = "process";
      } else if (/testimonial|client|voice.*proof/.test(q)) {
        response = "Opening five canonical client testimonial videos.";
        target = "testimonials";
      } else if (/journey|timeline|2015|milestone/.test(q)) {
        response = "Opening Shreyas's public journey and milestone file.";
        target = "journey";
      } else if (/founder|note|who.*shreyas|about/.test(q)) {
        response =
          "Opening Founder dot text - the plain-language note behind the operating system.";
        target = "founder";
      } else if (/instagram|social|youtube|github|twitter|\bx\b/.test(q)) {
        response =
          "Opening the live social channels. LinkedIn is intentionally not listed.";
        target = "socials";
      } else if (/contact|call|whatsapp|emergency|hire|start/.test(q)) {
        response =
          "Opening the priority contact channel. You can WhatsApp, call, email, or book thirty minutes.";
        target = "emergency";
      } else if (/browser|web|internet/.test(q)) {
        response = "Opening RajNet, the built-in browser surface.";
        target = "browser";
      }

      setLines((prev) => [
        ...prev,
        { role: "YOU", text: clean },
        { role: "RAJ OS", text: response },
      ]);
      setStatus("COMMAND COMPLETE");
      speak(response);
      if (target) setTimeout(() => onOpenApp(target), 420);
    },
    [onOpenApp]
  );

  const answerRef = useRef(answer);
  useEffect(() => {
    answerRef.current = answer;
  }, [answer]);

  useEffect(() => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const Recognition = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Recognition) return;
    const rec = new Recognition();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.addEventListener("start", () => {
      setListening(true);
      setStatus("MICROPHONE LIVE");
    });
    rec.addEventListener("result", (ev) => {
      const event = ev as SpeechRecognitionEventLike;
      answerRef.current(event.results[0][0].transcript);
    });
    rec.addEventListener("error", (ev) => {
      const event = ev as SpeechRecognitionErrorEventLike;
      setStatus(`MIC ERROR: ${event.error.toUpperCase()}`);
      setLines((prev) => [
        ...prev,
        {
          role: "RAJ OS",
          text: "Microphone access failed. You can still type your command below.",
        },
      ]);
    });
    rec.addEventListener("end", () => {
      setListening(false);
    });
    recognitionRef.current = rec;
  }, []);

  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }, [lines]);

  const displayStatus =
    status ?? (voiceSupported ? "READY FOR A COMMAND" : "TYPE MODE READY");

  return (
    <div className="voice-agent">
      <header className="voice-agent-hero">
        <img src={`${ASSET_PREFIX}/premium-world/voice-lab.png`} alt="" />
        <div>
          <span>SHREYAS AI CONCIERGE</span>
          <h2>
            Talk to the
            <br />
            <em>AI voice agent.</em>
          </h2>
          <p>
            Ask about projects, results, systems, testimonials, the journey, or
            starting a project.
          </p>
        </div>
      </header>
      <div className="voice-console">
        <div className="voice-status">
          <i />
          <span>{displayStatus}</span>
        </div>
        <div
          className="voice-transcript"
          ref={transcriptRef}
          aria-live="polite"
        >
          {lines.map((line, i) => (
            <p
              key={i}
              className={line.role === "YOU" ? "user-line" : "agent-line"}
            >
              <strong>{line.role}</strong>
              <span>{line.text}</span>
            </p>
          ))}
        </div>
        <div className="voice-controls">
          <button
            type="button"
            className={listening ? "listening" : ""}
            disabled={!voiceSupported}
            onClick={() => recognitionRef.current?.start()}
          >
            {!voiceSupported
              ? "VOICE UNSUPPORTED"
              : listening
                ? "LISTENING..."
                : "HOLD TO TALK"}
          </button>
          <label>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  answer(inputValue);
                  setInputValue("");
                }
              }}
              placeholder="Ask RAJ OS..."
              autoComplete="off"
            />
            <button
              type="button"
              onClick={() => {
                answer(inputValue);
                setInputValue("");
              }}
            >
              SEND
            </button>
          </label>
        </div>
        <div className="voice-prompts">
          <button
            type="button"
            onClick={() => answer("Show me the projects")}
          >
            PROJECTS
          </button>
          <button
            type="button"
            onClick={() => answer("What results have you generated?")}
          >
            RESULTS
          </button>
          <button
            type="button"
            onClick={() => answer("How can I contact Shreyas?")}
          >
            CONTACT
          </button>
        </div>
      </div>
      <div className="voice-embed-slot" data-dograh-lab>
        <header>
          <div>
            <span>LIVE VOICE AGENT EMBEDS</span>
            <strong>DOGRAH CLOUD / PRODUCTION</strong>
          </div>
          <small>AGENT {dograhAgent.padStart(2, "0")} SELECTED</small>
        </header>
        <nav aria-label="Voice agent selection">
          {["1", "2", "3", "4"].map((id) => (
            <button
              key={id}
              className={dograhAgent === id ? "active" : ""}
              type="button"
              onClick={() => setDograhAgent(id)}
            >
              AGENT 0{id}
            </button>
          ))}
        </nav>
        <iframe
          src={`/voice-agents/?agent=${dograhAgent}`}
          title={`Shreyas production voice agent 0${dograhAgent}`}
          loading="lazy"
          allow="microphone"
        />
        <p>
          Each agent runs in an isolated frame so the provider widgets cannot
          collide. Dograh Cloud is currently under maintenance; the local RAJ
          OS concierge above remains available.
        </p>
      </div>
      <p className="source-note">
        PRIVACY: this version uses the browser&apos;s speech recognition and
        speech synthesis. No Gemini or other private API key is exposed in the
        static site.
      </p>
    </div>
  );
}

export function GamesApp({
  minimized,
  isFullscreen,
  onSetFullscreen,
  onToast,
}: {
  minimized: boolean;
  isFullscreen: boolean;
  onSetFullscreen: (value: boolean) => void;
  onToast: (title: string, message: string) => void;
}) {
  const [game, setGame] = useState<{ url: string; title: string }>({
    url: "/games/viper-arena/",
    title: "VIPER ARENA",
  });
  const galleryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const syncFullscreen = () => {
      const winEl = document.getElementById("os-win-games");
      const active = document.fullscreenElement === winEl;
      onSetFullscreen(active);
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, [onSetFullscreen]);

  const enterFullscreen = async () => {
    const winEl = document.getElementById("os-win-games");
    try {
      if (winEl) {
        await winEl.requestFullscreen();
        onSetFullscreen(true);
      }
    } catch {
      onToast(
        "FULLSCREEN BLOCKED",
        "Use the green window control or open the game in a new tab."
      );
    }
  };

  const exitFullscreen = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    onSetFullscreen(false);
  };

  return (
    <div className="game-room">
      <header>
        <div>
          <span>SHREYAS BUILT THESE</span>
          <h2>
            Game
            <br />
            <em>Room.</em>
          </h2>
        </div>
        <nav aria-label="Playable games">
          <button
            className={game.title === "VIPER ARENA" ? "active" : ""}
            type="button"
            onClick={() => {
              setGame({ url: "/games/viper-arena/", title: "VIPER ARENA" });
              onToast("ARCADE LOADED", "VIPER ARENA is ready.");
            }}
          >
            VIPER ARENA
          </button>
          <button
            className={game.title === "FANGS.IO" ? "active" : ""}
            type="button"
            onClick={() => {
              setGame({ url: "/games/fangs-io/", title: "FANGS.IO" });
              onToast("ARCADE LOADED", "FANGS.IO is ready.");
            }}
          >
            FANGS.IO
          </button>
          <button
            type="button"
            onClick={() =>
              galleryRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              })
            }
          >
            ALL GAMES
          </button>
          {!isFullscreen && (
            <button type="button" onClick={enterFullscreen}>
              FULLSCREEN
            </button>
          )}
          {isFullscreen && (
            <button type="button" onClick={exitFullscreen}>
              EXIT FULLSCREEN
            </button>
          )}
        </nav>
      </header>
      <div className="game-stage">
        <div className="game-stage-bar">
          <strong>{game.title}</strong>
          <span>USERNAME · LOADOUT · BOSSES · LOCAL LEADERBOARD · ASMR</span>
          <a href={game.url} target="_blank" rel="noreferrer">
            OPEN FULLSCREEN ↗
          </a>
        </div>
        <iframe
          data-game-frame
          src={minimized ? "about:blank" : game.url}
          title={`${game.title} game`}
          loading="lazy"
          allow="autoplay; fullscreen"
        />
      </div>
      <div className="game-case-files" ref={galleryRef}>
        <article>
          <img
            src={`${ASSET_PREFIX}/games/viper-arena.png`}
            alt="Viper Arena gameplay screenshot"
          />
          <div>
            <strong>VIPER ARENA</strong>
            <span>FLAGSHIP · BOSSES · LOADOUTS · ASMR · SCORES</span>
          </div>
        </article>
        <article className="fangs-feature">
          <span className="fangs-art" aria-hidden="true">
            FANGS.IO
          </span>
          <div>
            <strong>FANGS.IO</strong>
            <span>PLAYABLE · LOCAL HIGH SCORES</span>
          </div>
        </article>
        <article className="neon-feature">
          <img
            src={`${ASSET_PREFIX}/games/neon-drift.png`}
            alt="Neon Drift gameplay screenshot"
          />
          <div>
            <strong>NEON DRIFT</strong>
            <span>FEATURED CASE FILE · PLAYABLE SOURCE RECOVERY NEXT</span>
          </div>
        </article>
      </div>
    </div>
  );
}
