"use client";
import { useParams } from "next/navigation";
import { getScenario } from "@/data/scenarios";
import ChatInterface from "@/components/ChatInterface";
import Link from "next/link";

export default function PracticePage() {
  const params = useParams();
  const scenarioId = params.scenario as string;
  const scenario = getScenario(scenarioId);

  if (!scenario) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Scenario not found</h1>
          <Link href="/" className="text-indigo-400 hover:text-indigo-300">← Back to scenarios</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="border-b border-[#2a2a3e] px-4 py-3 flex items-center gap-4">
        <Link href="/" className="text-[#94a3b8] hover:text-white transition-colors text-sm">← Back</Link>
        <div className="text-sm font-medium">
          <span className="mr-2">{scenario.icon}</span>
          {scenario.title}
        </div>
      </nav>
      <ChatInterface scenario={scenario} />
    </div>
  );
}
