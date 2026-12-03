export interface Conversation {
  id: string;
  title: string;
  topic: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-1",
    title: "Optimización de JOINs en PostgreSQL",
    topic: "SQL",
    updatedAt: "Hoy, 10:30 AM",
  },
  {
    id: "conv-2",
    title: "Diseño de esquema estrella (Data Warehouse)",
    topic: "Modelado",
    updatedAt: "Ayer",
  },
  {
    id: "conv-3",
    title: "Limpieza de nulos con Pandas",
    topic: "Python",
    updatedAt: "20 Nov",
  },
];

export const INITIAL_MESSAGES_BY_CONV: Record<string, Message[]> = {
  "conv-1": [
    {
      id: "m-1",
      role: "user",
      content: "¿Cuándo conviene usar un índice compuesto en PostgreSQL?",
      timestamp: "10:28 AM",
    },
    {
      id: "m-2",
      role: "assistant",
      content:
        "Conviene cuando filtras o haces JOINs frecuentemente por varias columnas juntas, respetando el orden de izquierda a derecha (principio del prefijo más selectivo).",
      timestamp: "10:29 AM",
    },
  ],
  "conv-2": [
    {
      id: "m-3",
      role: "user",
      content: "¿Cuál es la diferencia principal entre una tabla de hechos y una de dimensiones?",
      timestamp: "Ayer",
    },
    {
      id: "m-4",
      role: "assistant",
      content:
        "La tabla de hechos almacena métricas numéricas y claves foráneas de eventos (ej. ventas), mientras que las dimensiones guardan el contexto descriptivo (ej. cliente, fecha, producto).",
      timestamp: "Ayer",
    },
  ],
  "conv-3": [
    {
      id: "m-5",
      role: "user",
      content: "¿Cómo revisar qué porcentaje de valores nulos tiene cada columna en Pandas?",
      timestamp: "20 Nov",
    },
    {
      id: "m-6",
      role: "assistant",
      content:
        "Puedes usar `(df.isna().mean() * 100).round(2)` para ver el porcentaje de nulos por columna antes de decidir si imputas, llenas o eliminas registros.",
      timestamp: "20 Nov",
    },
  ],
};

export const messagesStore: Message[] = INITIAL_MESSAGES_BY_CONV["conv-1"];