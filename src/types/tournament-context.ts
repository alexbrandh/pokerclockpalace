
import { TournamentLevel, TournamentState, TournamentStructure } from '@/types/tournament'
import { Database } from '@/types/supabase'
interface SimpleRealtimeState {
  isConnected: boolean
  status: 'active' | 'paused' | 'error'
  error: string | null
  lastSync: number | null
  reconnect: () => void
}

/** Los campos que edita la pantalla de ajustes del torneo y se guardan tal cual en su fila. */
export interface AjustesDelTorneo {
  name?: string
  city?: string
  buy_in?: number
  staff_fee?: number
  guaranteed_prize_pool?: number
  double_stack_allowed?: boolean
  early_entry_bonus?: boolean
  prize_pool_visible?: boolean
  levels?: TournamentLevel[]
  payout_structure?: number[]
  players?: number
  entries?: number
  reentries?: number
  double_entries?: number
  late_registration_levels?: number
}

export type Tournament = Database['public']['Tables']['tournaments']['Row']
export type TournamentStateDB = Database['public']['Tables']['tournament_states']['Row']

export interface SupabaseTournamentContextType {
  tournaments: Tournament[]
  currentTournament: TournamentState | null
  isLoading: boolean
  error: string | null
  isSupabaseConfigured: boolean
  createTournament: (structure: TournamentStructure, city: string) => Promise<string>
  joinTournament: (tournamentId: string) => Promise<void>
  updateTournamentState: (updates: Partial<TournamentState>) => Promise<void>
  updateTournament: (tournamentId: string, updates: AjustesDelTorneo) => Promise<void>
  leaveTournament: () => void
  loadTournaments: () => Promise<void>
  deleteTournament: (tournamentId: string) => Promise<void>
  realtimeConnection: SimpleRealtimeState
}
