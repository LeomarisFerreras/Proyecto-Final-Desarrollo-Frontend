export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  title: string;
  category: string;
  updatedAt: string;
}

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-1",
    title: "Optimización de JOINs en PostgreSQL",
    category: "SQL",
    updatedAt: "Hoy, 10:30 AM",
  },
  {
    id: "conv-2",
    title: "Diseño de esquema estrella (Data Warehouse)",
    category: "Modelado",
    updatedAt: "Ayer",
  },
  {
    id: "conv-3",
    title: "Limpieza de nulos con Pandas",
    category: "Python",
    updatedAt: "20 Nov",
  },
];

// Almacén en memoria del servidor para simular persistencia sin BD aún
export const messagesStore: Message[] = [
  {
    id: "msg-1",
    role: "assistant",
    content:
      "¡Hola! Soy DataQuery, tu tutor de Ingeniería de Datos. Puedo ayudarte a optimizar consultas SQL, diseñar modelos relacionales o depurar pipelines en Python. ¿Qué estamos analizando hoy?",
    timestamp: "10:30 AM",
  },
  {
    id: "msg-2",
    role: "user",
    content: "¿Cuál es la diferencia práctica entre INNER JOIN y LEFT JOIN?",
    timestamp: "10:31 AM",
  },
  {
    id: "msg-3",
    role: "assistant",
    content:
      "Un INNER JOIN devuelve únicamente las filas donde existe coincidencia en ambas tablas. En cambio, un LEFT JOIN devuelve todas las filas de la tabla izquierda y rellena con NULL las columnas de la tabla derecha cuando no hay coincidencia.",
    timestamp: "10:31 AM",
  },
];