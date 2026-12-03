"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AlertCircle, Loader2, Send } from "lucide-react";
import { ChatSidebar } from "@/components/chat-sidebar";
import { ChatMessage } from "@/components/chat-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  INITIAL_CONVERSATIONS,
  Message,
  messagesStore,
} from "@/lib/mock-data";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(messagesStore);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  function formatTime() {
    return new Date().toLocaleTimeString("es-DO", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      content: trimmed,
      timestamp: formatTime(),
    };

    const assistantId = `msg-${Date.now()}-ai`;
    const assistantPlaceholder: Message = {
      id: assistantId,
      role: "assistant",
      content: "",
      timestamp: formatTime(),
    };

    const nextHistory = [...messages, userMessage];
    setMessages([...nextHistory, assistantPlaceholder]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextHistory }),
      });

      if (!response.ok) {
        let detail = `Error ${response.status} al obtener respuesta de la IA.`;
        try {
          const errData = (await response.json()) as { error?: string };
          if (errData.error) detail = errData.error;
        } catch {
          // Mantener mensaje por defecto
        }
        throw new Error(detail);
      }

      if (!response.body) {
        throw new Error("El servidor no devolvió un flujo de respuesta.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulatedText += decoder.decode(value, { stream: true });

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: accumulatedText } : m
          )
        );
      }

      if (!accumulatedText.trim()) {
        throw new Error("La respuesta llegó vacía. Intenta enviar tu consulta de nuevo.");
      }
    } catch (err) {
      setMessages((prev) => prev.filter((m) => m.id !== assistantId));
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Ocurrió un error al conectar con el asistente."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-100 text-slate-900">
      <ChatSidebar conversations={INITIAL_CONVERSATIONS} activeId="conv-1" />

      <main className="flex-1 flex flex-col min-w-0 h-full">
        <header className="hidden md:flex items-center justify-between px-6 py-3.5 bg-white border-b border-slate-200">
          <div>
            <h1 className="text-base font-semibold text-slate-900">
              Optimización de JOINs en PostgreSQL
            </h1>
            <p className="text-xs text-slate-500">
              DataQuery Tutor · Respuesta en streaming con IA
            </p>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
            IA Activa
          </span>
        </header>

        <section
          aria-label="Mensajes de la conversación"
          aria-live="polite"
          className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4"
        >
          <div className="max-w-3xl mx-auto space-y-4">
            {messages
              .filter((msg) => msg.content.length > 0 || msg.role === "user")
              .map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}

            {isLoading && (
              <div
                role="status"
                className="flex items-center gap-2 text-xs text-slate-600 bg-white border border-slate-200 rounded-xl px-4 py-2.5 w-fit shadow-sm"
              >
                <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                <span>DataQuery Tutor está escribiendo…</span>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </section>

        <div className="border-t border-slate-200 bg-white p-4">
          <div className="max-w-3xl mx-auto">
            {errorMsg && (
              <div
                role="alert"
                className="mb-2.5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex gap-2">
              <label htmlFor="campo-mensaje-ia" className="sr-only">
                Escribe tu mensaje para DataQuery Tutor
              </label>
              <Input
                id="campo-mensaje-ia"
                name="mensaje"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Pregunta sobre SQL, modelado dimensional o Python..."
                disabled={isLoading}
                autoComplete="off"
                className="flex-1 bg-slate-50 border-slate-300 focus-visible:ring-blue-600"
              />
              <Button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="bg-blue-600 hover:bg-blue-700 text-white gap-2 shrink-0"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="hidden sm:inline">Enviando…</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span className="hidden sm:inline">Enviar</span>
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}