"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import "./voice-agent.css";

const AGENTS: Record<string, string> = {
  "1": "emb_z9iBPg_Sor8bdYgUyhg3e9pWCvumQjPIXfAKvqE8URo",
  "2": "emb_R6kUxYEnE_sZanJz1RnJagAx-yuBrm2WQMJoaYowOek",
  "3": "emb_ngM6eKN3yO3-F2_ikJKqc4SecVVVrbGAUvTe0UAewLU",
  "4": "emb_4mtol5uax6wPNtSyGwPcz7ZqPS4M6L1I_OOHHaTyC9g",
};

function VoiceAgentWidget({ selected }: { selected: string }) {
  const [status, setStatus] = useState("Connecting to the selected agent…");

  useEffect(() => {
    const prev = document.getElementById("dograh-widget");
    if (prev) prev.remove();

    const script = document.createElement("script");
    script.id = "dograh-widget";
    script.src = `https://app.auto4you.in/embed/dograh-widget.js?token=${encodeURIComponent(
      selected
    )}&environment=production&apiEndpoint=${encodeURIComponent(
      "https://api.auto4you.in"
    )}`;
    script.async = true;
    const onLoad = () =>
      setStatus("Agent loaded. Use the voice control to begin.");
    const onError = () =>
      setStatus("Dograh Cloud is under maintenance. Please retry shortly.");
    script.addEventListener("load", onLoad);
    script.addEventListener("error", onError);
    document.head.append(script);

    return () => {
      script.removeEventListener("load", onLoad);
      script.removeEventListener("error", onError);
      script.remove();
    };
  }, [selected]);

  return <p id="status">{status}</p>;
}

function VoiceAgentLoader() {
  const searchParams = useSearchParams();
  const agentKey = searchParams.get("agent") || "1";
  const selected = AGENTS[agentKey] || AGENTS["1"];
  return <VoiceAgentWidget key={selected} selected={selected} />;
}

export default function VoiceAgentsPage() {
  return (
    <div className="voice-agent-embed-shell">
      <main>
        <span>SHREYAS OS / DOGRAH CLOUD</span>
        <h1>Live voice agent</h1>
        <Suspense
          fallback={<p id="status">Connecting to the selected agent…</p>}
        >
          <VoiceAgentLoader />
        </Suspense>
        <small>
          Dograh Cloud may be temporarily unavailable during provider
          maintenance.
        </small>
      </main>
    </div>
  );
}
