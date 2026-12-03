import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Message } from "@/lib/mock-data";

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex items-start gap-3 ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <Avatar className="h-8 w-8 shrink-0 border border-purple-200">
        <AvatarFallback
          className={
            isUser
              ? "bg-purple-950 text-white text-xs font-semibold"
              : "bg-purple-600 text-white text-xs font-semibold"
          }
        >
          {isUser ? "TÚ" : "DQ"}
        </AvatarFallback>
      </Avatar>

      <div
        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 shadow-sm ${
          isUser
            ? "!bg-purple-600 !text-white rounded-tr-sm"
            : "!bg-white !text-slate-800 border border-purple-200 rounded-tl-sm"
        }`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
          {message.content}
        </p>
        <span
          className={`block text-[11px] mt-1.5 ${
            isUser ? "text-purple-200 text-right" : "text-slate-400"
          }`}
        >
          {message.timestamp}
        </span>
      </div>
    </div>
  );
}