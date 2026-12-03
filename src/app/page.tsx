import { ChatSidebar } from "@/components/chat-sidebar";
import { ChatMessage } from "@/components/chat-message";
import { ChatInputForm } from "@/components/chat-input-form";
import { INITIAL_CONVERSATIONS, messagesStore } from "@/lib/mock-data";

export default function ChatPage() {
  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-100 text-slate-900">
      {/* Barra lateral */}
      <ChatSidebar conversations={INITIAL_CONVERSATIONS} activeId="conv-1" />

      {/* Área principal de chat */}
      <main className="flex-1 flex flex-col min-w-0 h-full">
        {/* Encabezado de la conversación */}
        <header className="hidden md:flex items-center justify-between px-6 py-3.5 bg-white border-b border-slate-200">
          <div>
            <h1 className="text-base font-semibold text-slate-900">
              Optimización de JOINs en PostgreSQL
            </h1>
            <p className="text-xs text-slate-500">
              Modo demostración · Datos simulados en servidor
            </p>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
            SQL Tutor
          </span>
        </header>

        {/* Área de mensajes */}
        <section
          aria-label="Mensajes de la conversación"
          aria-live="polite"
          className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4"
        >
          <div className="max-w-3xl mx-auto space-y-4">
            {messagesStore.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
          </div>
        </section>

        {/* Campo de entrada */}
        <ChatInputForm />
      </main>
    </div>
  );
}