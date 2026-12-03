# DataQuery Tutor — Asistente de Ingeniería de Datos con IA

Asistente web conversacional especializado en **Ingeniería de Datos**, enfocado en resolver consultas prácticas de **SQL**, **modelado dimensional (esquemas estrella y normalización)** y **Python para análisis y ETL**.

## Enlaces del proyecto

- **Aplicación desplegada (Vercel):** https://proyecto-final-desarrollo-frontend-orpin.vercel.app/
- **Repositorio (GitHub):** https://github.com/LeomarisFerreras/Proyecto-Final-Desarrollo-Frontend

## Stack tecnológico

- **Framework:** Next.js 16 (App Router) y React 19
- **Lenguaje:** TypeScript (componentes y estructuras tipadas)
- **Estilos y UI:** Tailwind CSS v4 y shadcn/ui (`Button`, `Input`, `Avatar`, `ScrollArea`, `Separator`, `Sheet`)
- **IA y Streaming:** Route Handler en Next.js (`/api/chat`) conectado a la API de Gemini (`gemini-3.5-flash-lite`) con respuesta en streaming (`ReadableStream`)
- **Persistencia local:** Guardado automático de conversaciones y mensajes en `localStorage`

## Cómo ejecutarlo localmente

1. Clona este repositorio e instala las dependencias:
   ```bash
   npm install
