import React from "react";
import { cn } from "@/lib/utils";

interface CharacterBubbleProps {
  character: "rato" | "hodam";
  message: string;
  className?: string;
}

const characterConfig = {
  rato: {
    name: "라토",
    emoji: "🐱",
    colorClass: "bg-char-rato/15 border-char-rato/30",
  },
  hodam: {
    name: "호담",
    emoji: "🐻",
    colorClass: "bg-char-hodam/15 border-char-hodam/30",
  },
};

export function CharacterBubble({ character, message, className }: CharacterBubbleProps) {
  const config = characterConfig[character];

  return (
    <div className={cn("flex items-start gap-3", className)}>
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-surface-2 flex items-center justify-center text-xl">
        {config.emoji}
      </div>
      <div
        className={cn(
          "rounded-2xl border px-4 py-3 max-w-[85%]",
          config.colorClass
        )}
      >
        <p className="text-body2 text-foreground leading-relaxed line-clamp-2">{message}</p>
      </div>
    </div>
  );
}
