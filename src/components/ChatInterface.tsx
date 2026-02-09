"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Scenario, DialogNode, Choice, getNode } from "@/data/scenarios";

interface Message {
  sender: "opponent" | "user";
  text: string;
}

export default function ChatInterface({ scenario }: { scenario: Scenario }) {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentNode, setCurrentNode] = useState<DialogNode | null>(null);
  const [choicesMade, setChoicesMade] = useState<Choice[]>([]);
  const [totalSavings, setTotalSavings] = useState(0);
  const [showChoices, setShowChoices] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const startNode = getNode(scenario, "start");
    if (startNode) {
      setIsTyping(true);
      setTimeout(() => {
        setMessages([{ sender: "opponent", text: startNode.opponentMessage }]);
        setCurrentNode(startNode);
        setIsTyping(false);
        setTimeout(() => setShowChoices(true), 300);
      }, 800);
    }
  }, [scenario]);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, showChoices, isTyping]);

  function handleChoice(choice: Choice, index: number) {
    setShowChoices(false);
    const newChoices = [...choicesMade, choice];
    setChoicesMade(newChoices);
    setTotalSavings(prev => prev + choice.savings);

    setMessages(prev => [...prev, { sender: "user", text: choice.text }]);

    const nextNode = getNode(scenario, choice.nextNodeId);
    if (!nextNode) return;

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      if (nextNode.isEnd) {
        setMessages(prev => [
          ...prev,
          { sender: "opponent", text: nextNode.opponentMessage || nextNode.endMessage || "" }
        ]);
        setCurrentNode(nextNode);
        // Navigate to results
        const finalSavings = totalSavings + choice.savings;
        const params = new URLSearchParams({
          scenario: scenario.id,
          choices: JSON.stringify(newChoices.map(c => ({
            scores: c.scores,
            savings: c.savings
          }))),
          savings: String(finalSavings),
          endMessage: nextNode.endMessage || "",
        });
        setTimeout(() => router.push(`/results?${params.toString()}`), 2000);
      } else {
        setMessages(prev => [...prev, { sender: "opponent", text: nextNode.opponentMessage }]);
        setCurrentNode(nextNode);
        setTimeout(() => setShowChoices(true), 300);
      }
    }, 1000 + Math.random() * 800);
  }

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] max-w-3xl mx-auto">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#2a2a3e] flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-lg font-bold">
          {scenario.opponentName[0]}
        </div>
        <div>
          <div className="font-semibold text-sm">{scenario.opponentName}</div>
          <div className="text-xs text-[#94a3b8]">{scenario.opponentRole}</div>
        </div>
        <div className="ml-auto text-xs text-[#94a3b8] text-right">
          <div>You: {scenario.yourRole}</div>
          <div>Target: {scenario.targetOutcome}</div>
        </div>
      </div>

      {/* Context */}
      <div className="px-4 py-3 bg-indigo-500/5 border-b border-[#2a2a3e]">
        <p className="text-xs text-[#94a3b8] leading-relaxed">{scenario.context}</p>
      </div>

      {/* Messages */}
      <div ref={chatRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} ${
              msg.sender === "user" ? "animate-slide-in-right" : "animate-slide-in"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.sender === "user"
                  ? "bg-indigo-600/20 border border-indigo-500/30 text-indigo-100"
                  : "bg-[#1c1917] border border-[#2a2a3e] text-[#e2e8f0]"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start animate-slide-in">
            <div className="bg-[#1c1917] border border-[#2a2a3e] rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-[#94a3b8] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-[#94a3b8] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-[#94a3b8] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Choices */}
      {showChoices && currentNode && !currentNode.isEnd && (
        <div className="px-4 py-4 border-t border-[#2a2a3e] space-y-2 bg-[#0a0a0f]/80 backdrop-blur">
          <div className="text-xs text-[#94a3b8] mb-2 font-medium">Choose your response:</div>
          {currentNode.choices.map((choice, i) => (
            <button
              key={i}
              onClick={() => handleChoice(choice, i)}
              className="w-full text-left px-4 py-3 rounded-xl border border-[#2a2a3e] bg-[#12121a] hover:border-indigo-500/50 hover:bg-[#1a1a2e] transition-all text-sm leading-relaxed text-[#e2e8f0] animate-fade-in-up opacity-0"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {choice.text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
