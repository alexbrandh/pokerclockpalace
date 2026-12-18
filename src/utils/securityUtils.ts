import type { TournamentStructure } from '@/types/tournament';

// Security utilities for safe logging and error handling

export const secureLog = (message: string, data?: unknown) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(message, data);
  }
};

export const secureError = (message: string, error?: unknown) => {
  if (process.env.NODE_ENV === 'development') {
    console.error(message, error);
  }
};

export const sanitizeError = (error: unknown): string => {
  // Return generic error messages in production
  if (process.env.NODE_ENV === 'production') {
    return 'An error occurred. Please try again.';
  }
  
  // Return detailed error in development
  return (error instanceof Error ? error.message : (error as { message?: string } | null)?.message) || 'Unknown error occurred';
};

/**
 * Comprueba la estructura que entrega el asistente antes de crear el torneo.
 * Antes miraba `buy_in` (el nombre de la columna) en vez de `buyIn`, así que
 * rechazaba todos los torneos; tampoco admitía freerolls (entrada 0) ni
 * descansos (sin ciegas).
 */
export const validateTournamentData = (data: TournamentStructure): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.name || typeof data.name !== 'string' || data.name.trim().length < 1) {
    errors.push('Tournament name is required');
  }

  if (typeof data.buyIn !== 'number' || Number.isNaN(data.buyIn) || data.buyIn < 0) {
    errors.push('Valid buy-in amount is required');
  }

  if (!Array.isArray(data.levels) || data.levels.length === 0) {
    errors.push('At least one level is required');
  }

  if (Array.isArray(data.levels)) {
    data.levels.forEach((level, index) => {
      if (!level.isBreak) {
        if (!level.smallBlind || typeof level.smallBlind !== 'number') {
          errors.push(`Level ${index + 1}: Small blind must be a valid number`);
        }
        if (!level.bigBlind || typeof level.bigBlind !== 'number') {
          errors.push(`Level ${index + 1}: Big blind must be a valid number`);
        }
      }
      if (!level.duration || typeof level.duration !== 'number') {
        errors.push(`Level ${index + 1}: Duration must be a valid number`);
      }
    });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};
