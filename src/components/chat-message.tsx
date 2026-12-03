import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Message } from "@/lib/mock-data";

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <article
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
      aria-label={`Mensaje de ${isUser ? "usuario" : "asistente"}`}
    >
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarFallback
          className={
            isUser
              ? "bg-slate-800 text-white text-xs"
              : "bg-blue-600 text-white text-xs"
          }
        >
          {isUser ? "TÚ" : "DQ"}
        </AvatarFallback>
      </Avatar>

      <div
        className={`max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
          isUser
            ? "bg-blue-600 text-white rounded-tr-none"
            : "bg-white border border-slate-200 text-slate-800 rounded-tl-none"
        }`}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
        <time
          className={`block text-[11px] mt-1.5 ${
            isUser ? "text-blue-100 text-right" : "text-slate-400"
          }`}
        >
          {message.timestamp}
        </time>
      </div>
    </article>
  );
}