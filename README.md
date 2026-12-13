# Remotion + ElevenLabs — Videos Verticales (Reels / TikTok)

Repositorio con proyectos de video vertical (**1080x1920, 30 FPS**) creados con **Remotion** y **ElevenLabs SDK** (`@elevenlabs/elevenlabs-js`), organizados por carpetas independientes y con subtítulos tipo karaoke sincronizados al milisegundo.

## Proyectos

- [`nacionalidad-video/`](./nacionalidad-video): Requisitos y ventajas para solicitar la nacionalidad española con 2 años de residencia legal para países hispanoamericanos.
- [`renovacion_regularizacion/`](./renovacion_regularizacion): Cómo modificar/renovar el permiso de 1 año de la regularización extraordinaria 2026 a tarjeta de 4 años, plazos clave, música instrumental y efectos de sonido.

## Uso dentro de cada proyecto

```powershell
cd <carpeta-del-proyecto>
npm.cmd install
npx.cmd -y @elevenlabs/cli@latest onboard init
npm.cmd run voz
npm.cmd run dev
npm.cmd run render
```
