"use client";

import { Database, Menu, MessageSquarePlus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Conversation } from "@/lib/mock-data";

interface ChatSidebarProps {
  conversations: Conversation[];
  activeId: string;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
}

interface SidebarContentProps extends ChatSidebarProps {
  onItemClick?: () => void;
}

function SidebarContent({
  conversations,
  activeId,
  onSelectConversation,
  onNewConversation,
  onItemClick,
}: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full bg-purple-950 text-purple-50">
      {/* Encabezado de marca */}
      <div className="p-4 flex items-center gap-2.5">
        <div className="h-8 w-8 rounded-lg bg-purple-600 flex items-center justify-center shadow-sm">
          <Database className="h-4 w-4 text-white" />
        </div>
        <div>
          <span className="font-semibold text-base tracking-tight text-white block leading-tight">
            DataQuery Tutor
          </span>
          <span className="text-[11px] text-purple-300">
            SQL · Modelado · Python
          </span>
        </div>
      </div>

      {/* Botón Nueva consulta */}
      <div className="px-3 pb-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            onNewConversation();
            onItemClick?.();
          }}
          className="w-full justify-start gap-2 bg-purple-900/70 border-purple-700 text-purple-50 hover:bg-purple-800 hover:text-white cursor-pointer"
        >
          <MessageSquarePlus className="h-4 w-4 text-purple-300" />
          Nueva consulta
        </Button>
      </div>

      <Separator className="bg-purple-800/80" />

      {/* Lista de historial */}
      <div className="px-3 pt-3 pb-1.5 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">
          Historial reciente
        </p>
        <Sparkles className="h-3.5 w-3.5 text-purple-400" />
      </div>

      <ScrollArea className="flex-1 px-2">
        <nav aria-label="Conversaciones" className="space-y-1 pb-4">
          {conversations.map((conv) => {
            const isActive = conv.id === activeId;
            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => {
                  onSelectConversation(conv.id);
                  onItemClick?.();
                }}
                aria-current={isActive ? "page" : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                  isActive
                    ? "bg-purple-600 text-white shadow-sm"
                    : "text-purple-100 hover:bg-purple-900/80"
                }`}
              >
                <div className="font-medium text-sm truncate">{conv.title}</div>
                <div
                  className={`text-xs mt-0.5 flex items-center justify-between ${
                    isActive ? "text-purple-100" : "text-purple-300"
                  }`}
                >
                  <span>{conv.topic}</span>
                  <span>{conv.updatedAt}</span>
                </div>
              </button>
            );
          })}
        </nav>
      </ScrollArea>
    </div>
  );
}

export function ChatSidebar({
  conversations,
  activeId,
  onSelectConversation,
  onNewConversation,
}: ChatSidebarProps) {
  return (
    <>
      {/* Vista Escritorio */}
      <aside className="hidden md:block w-72 shrink-0 h-screen">
        <SidebarContent
          conversations={conversations}
          activeId={activeId}
          onSelectConversation={onSelectConversation}
          onNewConversation={onNewConversation}
        />
      </aside>

      {/* Vista Móvil */}
      <div className="md:hidden flex items-center justify-between p-3 border-b border-purple-200 bg-white">
        <div className="flex items-center gap-2 font-semibold text-purple-950">
          <Database className="h-5 w-5 text-purple-600" />
          <span>DataQuery Tutor</span>
        </div>
        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Abrir menú de historial"
                className="text-purple-900 hover:bg-purple-50"
              >
                <Menu className="h-5 w-5" />
              </Button>
            }
          />
          <SheetContent side="left" className="p-0 w-72 border-purple-800">
            <SheetTitle className="sr-only">
              Historial de conversaciones
            </SheetTitle>
            <SidebarContent
              conversations={conversations}
              activeId={activeId}
              onSelectConversation={onSelectConversation}
              onNewConversation={onNewConversation}
            />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}