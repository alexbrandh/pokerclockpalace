/**
 * APIs del navegador con prefijo (Safari, Firefox viejo, Edge viejo) que no
 * vienen en los tipos de TypeScript. Todas opcionales: puede que no existan.
 */
type Promesa = Promise<void> | void;

export interface DocumentoConPrefijos extends Document {
  webkitFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promesa;
  mozCancelFullScreen?: () => Promesa;
  msExitFullscreen?: () => Promesa;
}

export interface ElementoConPrefijos extends HTMLElement {
  webkitRequestFullscreen?: () => Promesa;
  webkitEnterFullscreen?: () => Promesa;
  webkitExitFullscreen?: () => Promesa;
  mozRequestFullScreen?: () => Promesa;
  msRequestFullscreen?: () => Promesa;
}

export interface OrientacionConBloqueo extends Omit<ScreenOrientation, 'lock' | 'unlock'> {
  lock?: (orientacion: string) => Promise<void>;
  unlock?: () => void;
}

export interface PantallaConPrefijos extends Screen {
  mozOrientation?: string;
  msOrientation?: string;
  lockOrientation?: (orientacion: string) => boolean;
}

export interface NavigatorConStandalone extends Navigator {
  standalone?: boolean;
}
