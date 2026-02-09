"use client";
import Link from "next/link";

interface Props {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  difficulty: 1 | 2 | 3;
  estimatedMinutes: number;
  index: number;
}

const difficultyLabels = ["", "Beginner", "Intermediate", "Advanced"];
const difficultyColors = ["", "text-emerald-400", "text-amber-400", "text-red-400"];

export default function ScenarioCard({ id, icon, title, subtitle, difficulty, estimatedMinutes, index }: Props) {
  return (
    <Link href={`/practice/${id}`}>
      <div
        className={`group relative bg-[#12121a] border border-[#2a2a3e] rounded-2xl p-6 hover:border-indigo-500/50 hover:bg-[#1a1a2e] transition-all duration-300 cursor-pointer animate-fade-in-up opacity-0 stagger-${index + 1}`}
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative">
          <div className="text-4xl mb-4">{icon}</div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-300 transition-colors">{title}</h3>
          <p className="text-[#94a3b8] text-sm mb-4 leading-relaxed">{subtitle}</p>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-medium ${difficultyColors[difficulty]}`}>
              {"●".repeat(difficulty)}{"○".repeat(3 - difficulty)} {difficultyLabels[difficulty]}
            </span>
            <span className="text-[#94a3b8]">~{estimatedMinutes} min</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
