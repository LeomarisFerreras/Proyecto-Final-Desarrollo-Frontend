"use client";

import { useFormStatus } from "react-dom";
import { Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SubmitButtonProps {
  label?: string;
}

export function SubmitButton({ label = "Enviar" }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="bg-blue-600 hover:bg-blue-700 text-white gap-2 shrink-0"
      aria-label={pending ? "Enviando mensaje" : label}
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          <span className="hidden sm:inline">Enviando…</span>
        </>
      ) : (
        <>
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">{label}</span>
        </>
      )}
    </Button>
  );
}