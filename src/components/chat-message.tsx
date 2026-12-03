"use client";

import ReactMarkdown from "react-markdown";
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
        className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 shadow-sm ${
          isUser
            ? "!bg-purple-600 !text-white rounded-tr-sm"
            : "!bg-white !text-slate-800 border border-purple-200 rounded-tl-sm"
        }`}
      >
        {isUser ? (
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {message.content}
          </p>
        ) : (
          <div className="text-sm leading-relaxed space-y-2.5 break-words">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-base font-bold text-purple-950 mt-3 mb-1">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-base font-bold text-purple-950 mt-3 mb-1">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-sm font-bold text-purple-900 mt-3 mb-1">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="leading-relaxed text-slate-800">{children}</p>
                ),
                strong: ({ children }) => (
                  <strong className="font-bold text-purple-950">
                    {children}
                  </strong>
                ),
                em: ({ children }) => (
                  <em className="italic text-slate-700">{children}</em>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc pl-5 space-y-1 text-slate-800">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal pl-5 space-y-1 text-slate-800">
                    {children}
                  </ol>
                ),
                hr: () => <hr className="my-3 border-purple-100" />,
                code: ({ className, children, ...props }) => {
                  const isBlock = Boolean(className);
                  if (isBlock) {
                    return (
                      <pre className="bg-slate-900 text-purple-100 rounded-xl p-3.5 overflow-x-auto text-xs font-mono my-2 leading-relaxed">
                        <code className={className} {...props}>
                          {children}
                        </code>
                      </pre>
                    );
                  }
                  return (
                    <code
                      className="bg-purple-50 text-purple-800 border border-purple-200 rounded px-1.5 py-0.5 text-xs font-mono font-medium"
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}

        <span
          className={`block text-[11px] mt-2 ${
            isUser ? "text-purple-200 text-right" : "text-slate-400"
          }`}
        >
          {message.timestamp}
        </span>
      </div>
    </div>
  );
}