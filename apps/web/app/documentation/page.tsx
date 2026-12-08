import type { Metadata } from "next";
import DocumentationClient from "./DocumentationClient";

export const metadata: Metadata = {
  title: "JanSamadhan Documentation | Citizen Resolution Platform",
  description:
    "Comprehensive technical documentation for JanSamadhan, including architecture, lifecycle guarantees, API surface, operations, and roadmap.",
  alternates: {
    canonical: "http://localhost:3000/documentation",
  },
  openGraph: {
    title: "JanSamadhan Documentation",
    description:
      "Detailed JanSamadhan platform documentation for judges, engineers, and civic stakeholders.",
    url: "http://localhost:3000/documentation",
    siteName: "JanSamadhan",
    locale: "en_IN",
    type: "website",
  },
};

export default function DocumentationPage() {
  return <DocumentationClient />;
}

