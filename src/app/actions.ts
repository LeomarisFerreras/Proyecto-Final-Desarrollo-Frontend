"use server";

import { revalidatePath } from "next/cache";
import { messagesStore } from "@/lib/mock-data";

export interface ActionState {
  error?: string;
  success?: boolean;
}

export async function enviarMensajeAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const contenido = String(formData.get("mensaje") ?? "").trim();

  // Validación obligatoria en el servidor (Módulo 6)
  if (!contenido) {
    return { error: "El mensaje no puede estar vacío." };
  }

  if (contenido.length < 2) {
    return { error: "Escribe al menos 2 caracteres." };
  }

  const horaActual = new Date().toLocaleTimeString("es-DO", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // 1. Guardar mensaje del usuario
  messagesStore.push({
    id: `msg-${Date.now()}-user`,
    role: "user",
    content: contenido,
    timestamp: horaActual,
  });

  // 2. Simular respuesta del asistente (datos de prueba)
  messagesStore.push({
    id: `msg-${Date.now()}-ai`,
    role: "assistant",
    content: `Consulta recibida sobre: "${contenido}". (Respuesta simulada: en la siguiente fase conectaremos el modelo de IA para generar el código SQL y análisis detallado).`,
    timestamp: horaActual,
  });

  // 3. Revalidar la caché de la página principal
  revalidatePath("/");

  return { success: true, error: "" };
}