# pokerclockpalace

## Comprobación automática

Al terminar cada turno, un hook (`.claude/hooks/al-terminar.sh`) pasa `tsc` (tsconfig.app.json) si hay
código cambiado respecto a la rama principal que aún no se comprobó. Si falla, el
error vuelve a Claude para arreglarlo; tras tres intentos con el mismo código deja
pasar. El lint no se exige: tenía unos 186 errores de
antes. Las dependencias se instalan con `npm ci --legacy-peer-deps`.
