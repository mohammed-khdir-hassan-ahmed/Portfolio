"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { ThemeSpecularButton } from "@/components/theme-specular-button";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <ThemeSpecularButton
      variant="secondary"
      size="md"
      onClick={handleCopy}
    >
      {copied ? (
        <>
          <Check className="size-4 text-emerald-500" />
          Email Copied
        </>
      ) : (
        <>
          <Copy className="size-4" />
          Copy Email
        </>
      )}
    </ThemeSpecularButton>
  );
}
