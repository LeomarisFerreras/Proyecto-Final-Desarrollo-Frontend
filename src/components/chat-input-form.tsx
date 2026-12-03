"use client";

import { useActionState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { enviarMensajeAction, ActionState } from "@/app/actions";
import { SubmitButton } from "./submit-button";

interface ChatInputFormProps {
  placeholder?: string;
}

const initialState: ActionState = { error: "", success: false };

export function ChatInputForm({
  placeholder = "Escribe tu duda sobre SQL, Python o modelado de datos...",
}: ChatInputFormProps) {
  const [state, formAction] = useActionState(enviarMensajeAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div className="border-t border-slate-200 bg-white p-4">
      <div className="max-w-3xl mx-auto">
        {state.error && (
          <p role="alert" className="text-xs text-red-600 mb-2 font-medium">
            {state.error}
          </p>
        )}
        <form ref={formRef} action={formAction} className="flex gap-2">
          <label htmlFor="campo-mensaje" className="sr-only">
            Escribe tu mensaje
          </label>
          <Input
            id="campo-mensaje"
            name="mensaje"
            type="text"
            placeholder={placeholder}
            autoComplete="off"
            className="flex-1 bg-slate-50 border-slate-300 focus-visible:ring-blue-600"
          />
          <SubmitButton label="Enviar" />
        </form>
      </div>
    </div>
  );
}