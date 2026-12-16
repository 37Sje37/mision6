# LoL Nexus Explorer · Misión M6 (Next.js 16)

## Uso de IA y Supervisión
- **Instrucciones dadas:** Generación de estructura base en Next.js 16 App Router con TypeScript y consumo de Data Dragon.
- **Verificación y ajustes:** Se revisó que `params` en rutas dinámicas se resolviera asíncronamente (`await params`), que `error.tsx` incluyera `'use client'` y que se configurara `remotePatterns` en `next.config.ts` para las imágenes externas de Riot Games.

## Ejecución local
\`\`\`bash
npm install
npm run dev
\`\`\`