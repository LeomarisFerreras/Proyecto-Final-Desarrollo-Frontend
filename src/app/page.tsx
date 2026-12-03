"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { ChatSidebar } from "@/components/chat-sidebar";
import { ChatMessage } from "@/components/chat-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Conversation,
  INITIAL_CONVERSATIONS,
  INITIAL_MESSAGES_BY_CONV,
  Message,
} from "@/lib/mock-data";

const STORAGE_KEYS = {
  conversations: "dataquery_tutor_conversations_v1",
  messages: "dataquery_tutor_messages_v1",
  activeId: "dataquery_tutor_active_conv_v1",
};

const SUGGESTED_PROMPTS = [
  {
    topic: "SQL",
    text: "Explícame INNER JOIN vs LEFT JOIN con un ejemplo práctico",
  },
  {
    topic: "Modelado",
    text: "Diseña un esquema estrella para un sistema de ventas",
  },
  {
    topic: "Python",
    text: "¿Cómo limpiar valores nulos y agrupar datos con Pandas?",
  },
];

export default function ChatPage() {
  const [conversations, setConversations] =
    useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeConvId, setActiveConvId] = useState<string>(
    INITIAL_CONVERSATIONS[0].id
  );
  const [messagesByConv, setMessagesByConv] = useState<
    Record<string, Message[]>
  >(INITIAL_MESSAGES_BY_CONV);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const savedConvs = localStorage.getItem(STORAGE_KEYS.conversations);
      const savedMsgs = localStorage.getItem(STORAGE_KEYS.messages);
      const savedActiveId = localStorage.getItem(STORAGE_KEYS.activeId);

      if (savedConvs) {
        const parsedConvs = JSON.parse(savedConvs) as Conversation[];
        if (Array.isArray(parsedConvs) && parsedConvs.length > 0) {
          setConversations(parsedConvs);
        }
      }

      if (savedMsgs) {
        const parsedMsgs = JSON.parse(savedMsgs) as Record<string, Message[]>;
        if (parsedMsgs && typeof parsedMsgs === "object") {
          setMessagesByConv(parsedMsgs);
        }
      }

      if (savedActiveId) {
        setActiveConvId(savedActiveId);
      }
    } catch {
      // Ignorar errores de lectura en localStorage
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.conversations,
        JSON.stringify(conversations)
      );
      localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messagesByConv));
      localStorage.setItem(STORAGE_KEYS.activeId, activeConvId);
    } catch {
      // Ignorar errores de escritura en localStorage
    }
  }, [conversations, messagesByConv, activeConvId, hasHydrated]);

  const currentConversation =
    conversations.find((c) => c.id === activeConvId) ?? conversations[0];
  const messages = messagesByConv[activeConvId] ?? [];

  // Mostrar sugerencias cuando el usuario aún no ha enviado ningún mensaje en esta conversación
  const hasUserMessages = messages.some((m) => m.role === "user");

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, activeConvId]);

  function formatTime() {
    return new Date().toLocaleTimeString("es-DO", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function handleSelectConversation(id: string) {
    if (isLoading) return;
    setErrorMsg(null);
    setActiveConvId(id);
  }

  function handleNewConversation() {
    if (isLoading) return;
    const newId = `conv-${Date.now()}`;
    const newConv: Conversation = {
      id: newId,
      title: "Nueva consulta de datos",
      topic: "General",
      updatedAt: "Ahora",
    };

    setConversations((prev) => [newConv, ...prev]);
    setMessagesByConv((prev) => ({
      ...prev,
      [newId]: [
        {
          id: `welcome-${Date.now()}`,
          role: "assistant",
          content:
            "¡Hola! Soy **DataQuery Tutor**. Escribe tu duda sobre SQL, modelado de datos o Python, o elige una de las consultas rápidas de abajo:",
          timestamp: formatTime(),
        },
      ],
    }));
    setActiveConvId(newId);
    setErrorMsg(null);
  }

  function handleResetHistory() {
    if (isLoading) return;
    try {
      localStorage.removeItem(STORAGE_KEYS.conversations);
      localStorage.removeItem(STORAGE_KEYS.messages);
      localStorage.removeItem(STORAGE_KEYS.activeId);
    } catch {
      // Ignorar errores
    }
    setConversations(INITIAL_CONVERSATIONS);
    setMessagesByConv(INITIAL_MESSAGES_BY_CONV);
    setActiveConvId(INITIAL_CONVERSATIONS[0].id);
    setErrorMsg(null);
  }

  async function sendQuestion(questionText: string, topicLabel?: string) {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    const targetConvId = activeConvId;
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

    const baseHistory = messagesByConv[targetConvId] ?? [];
    const nextHistory = [...baseHistory, userMessage];

    setMessagesByConv((prev) => ({
      ...prev,
      [targetConvId]: [...nextHistory, assistantPlaceholder],
    }));

    if (
      baseHistory.length <= 1 &&
      conversations.find((c) => c.id === targetConvId)?.title ===
        "Nueva consulta de datos"
    ) {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetConvId
            ? {
                ...c,
                title: trimmed.length > 42 ? `${trimmed.slice(0, 42)}…` : trimmed,
                topic: topicLabel ?? c.topic,
                updatedAt: "Ahora",
              }
            : c
        )
      );
    }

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

        setMessagesByConv((prev) => ({
          ...prev,
          [targetConvId]: (prev[targetConvId] ?? []).map((m) =>
            m.id === assistantId ? { ...m, content: accumulatedText } : m
          ),
        }));
      }

      if (!accumulatedText.trim()) {
        throw new Error(
          "La respuesta llegó vacía. Intenta enviar tu consulta de nuevo."
        );
      }
    } catch (err) {
      setMessagesByConv((prev) => ({
        ...prev,
        [targetConvId]: (prev[targetConvId] ?? []).filter(
          (m) => m.id !== assistantId
        ),
      }));
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Ocurrió un error al conectar con el asistente."
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await sendQuestion(inputValue);
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-purple-50/60 text-slate-900">
      <ChatSidebar
        conversations={conversations}
        activeId={activeConvId}
        onSelectConversation={handleSelectConversation}
        onNewConversation={handleNewConversation}
      />

      <main className="flex-1 flex flex-col min-w-0 h-full">
        <header className="hidden md:flex items-center justify-between px-6 py-3.5 bg-white border-b border-purple-100">
          <div className="min-w-0 pr-4">
            <h1 className="text-base font-semibold text-purple-950 truncate">
              {currentConversation?.title ?? "DataQuery Tutor"}
            </h1>
            <p className="text-xs text-purple-600">
              DataQuery Tutor · Guardado automático activo
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleResetHistory}
              disabled={isLoading}
              className="text-xs border-purple-200 text-purple-800 hover:bg-purple-50 gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restaurar historial
            </Button>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 border border-purple-200 whitespace-nowrap">
              IA Activa
            </span>
          </div>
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

            {!hasUserMessages && !isLoading && (
              <div className="pl-11 pt-1">
                <p className="text-xs font-medium text-purple-700 mb-2 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-purple-600" />
                  Consultas sugeridas para empezar:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SUGGESTED_PROMPTS.map((item) => (
                    <button
                      key={item.text}
                      type="button"
                      onClick={() => sendQuestion(item.text, item.topic)}
                      className="text-left p-3 rounded-xl bg-white border border-purple-200 hover:border-purple-500 hover:bg-purple-50/80 transition-all shadow-sm cursor-pointer group"
                    >
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 mb-1.5">
                        {item.topic}
                      </span>
                      <p className="text-xs text-slate-700 group-hover:text-purple-950 leading-snug">
                        {item.text}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div
                role="status"
                className="flex items-center gap-2 text-xs text-purple-900 bg-white border border-purple-200 rounded-xl px-4 py-2.5 w-fit shadow-sm"
              >
                <Loader2 className="h-4 w-4 animate-spin text-purple-600" />
                <span>DataQuery Tutor está escribiendo…</span>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </section>

        <div className="border-t border-purple-100 bg-white p-4">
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
                className="flex-1 bg-purple-50/50 border-purple-200 focus-visible:ring-purple-600"
              />
              <Button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="bg-purple-600 hover:bg-purple-700 text-white gap-2 shrink-0 cursor-pointer"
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