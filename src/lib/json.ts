import type { Json } from '@/integrations/supabase/types';

/**
 * Las columnas JSON de la base (niveles, premios, registro de acciones) guardan
 * estructuras propias de la app. La base solo sabe que son JSON, así que el
 * cambio de tipo se hace aquí, en un único sitio, y no con `as any` repartidos.
 */
export const comoJson = (valor: unknown): Json => valor as Json;

export const desdeJson = <T>(valor: Json): T => valor as unknown as T;
