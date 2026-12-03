"use client";

import { MessageSquarePlus, Database, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Conversation } from "@/lib/mock-data";

interface ChatSidebarProps {
  conversations: Conversation[];
  activeId: string;
}

function SidebarContent({ conversations, activeId }: ChatSidebarProps) {
  return (
    <div className="flex h-full flex-col bg-slate-50 border-r border-slate-200">
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-slate-900">
          <Database className="h-5 w-5 text-blue-600" />
          <span>DataQuery Tutor</span>
        </div>
      </div>

      <div className="p-3">
        <Button
          variant="outline"
          className="w-full justify-start gap-2 border-blue-200 text-blue-700 hover:bg-blue-50"
          aria-label="Iniciar nueva consulta"
        >
          <MessageSquarePlus className="h-4 w-4" />
          Nueva consulta
        </Button>
      </div>

      <ScrollArea className="flex-1 px-3">
        <p className="px-2 py-1.5 text-xs font-medium text-slate-500 uppercase tracking-wider">
          Historial reciente
        </p>
        <nav aria-label="Historial de conversaciones" className="space-y-1 mt-1">
          {conversations.map((conv) => {
            const isActive = conv.id === activeId;
            return (
              <button
                key={conv.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white font-medium"
                    : "text-slate-700 hover:bg-slate-200/70"
                }`}
              >
                <div className="truncate">{conv.title}</div>
                <div
                  className={`text-xs mt-0.5 ${
                    isActive ? "text-blue-100" : "text-slate-400"
                  }`}
                >
                  {conv.category} · {conv.updatedAt}
                </div>
              </button>
            );
          })}
        </nav>
      </ScrollArea>
    </div>
  );
}

export function ChatSidebar({ conversations, activeId }: ChatSidebarProps) {
  return (
    <>
      {/* Vista Escritorio */}
      <aside className="hidden md:block w-72 shrink-0 h-screen">
        <SidebarContent conversations={conversations} activeId={activeId} />
      </aside>

      {/* Vista Móvil (Menú deslizable accesible) */}
      <div className="md:hidden flex items-center justify-between p-3 border-b bg-white">
        <div className="flex items-center gap-2 font-semibold text-slate-900">
          <Database className="h-5 w-5 text-blue-600" />
          <span>DataQuery Tutor</span>
        </div>
        <Sheet>
          <SheetTrigger
          render={
            <Button variant="ghost" size="icon" aria-label="Abrir menú de historial">
              <Menu className="h-5 w-5" />
            </Button>
          }
        />
          <SheetContent side="left" className="p-0 w-72">
            <SheetTitle className="sr-only">Historial de conversaciones</SheetTitle>
            <SidebarContent conversations={conversations} activeId={activeId} />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}