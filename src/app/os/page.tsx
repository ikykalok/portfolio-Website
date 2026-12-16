import type { Metadata } from "next";
import { ShreyasOsShell } from "@/components/sites/shreyasraj-os/ShreyasOsShell";

export const metadata: Metadata = {
  title: "Shreyas Raj OS | Interactive portfolio",
  description:
    "Shreyas Raj is a Pune-based AI builder and founder of RapidXAI and EducateX AI. Explore his AI voice, automation, website and teaching work.",
};

export default function OsPage() {
  return <ShreyasOsShell />;
}
