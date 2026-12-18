# pokerclockpalace

## Comprobación automática

Al terminar cada turno, un hook (`.claude/hooks/al-terminar.sh`) pasa el lint y `tsc`
(tsconfig.app.json) si hay código cambiado respecto a la rama principal que aún no
se comprobó. Si falla, el error vuelve a Claude para arreglarlo; tras tres intentos
con el mismo código deja pasar. Las dependencias se instalan con
`npm ci --legacy-peer-deps`.

## Lo que no se ve en el código

- **Sin `any`.** El lint lo prohíbe y quedó a cero (dic-2026). Los datos del
  asistente van en `src/types/wizard.ts`; las columnas JSON de la base se
  convierten solo con `comoJson`/`desdeJson` (`src/lib/json.ts`); las APIs de
  pantalla completa con prefijo de Safari, en `src/types/navegador.ts`.
- **La creación de torneos se valida sobre la estructura del asistente**
  (`buyIn`, en camelCase), no sobre la fila de la base: mirar `buy_in` rechazaba
  todos los torneos. Los freerolls (entrada 0) y los descansos (sin ciegas) son
  válidos.
