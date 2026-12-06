"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SwarmReplayButton() {
  const handleReplay = () => {
    window.dispatchEvent(new CustomEvent("swarm-rebuild:replay"));
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleReplay}
      title="Replay Swarm Rebuild animation"
      className="gap-1.5 rounded-full border-border/80 bg-background/80 font-mono text-xs"
    >
      <Sparkles className="size-3.5 text-violet-500" />
      <span className="hidden sm:inline">Swarm</span>
    </Button>
  );
}
