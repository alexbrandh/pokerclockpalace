import type { TournamentLevel } from './tournament';

export interface WizardPlayer {
  id: string;
  name: string;
  buyin: number;
  bounty: number;
}

export interface ChipDenomination {
  id: string;
  value: number;
  color: string;
  image?: string;
}

/** Lo que va rellenando el asistente de torneos, paso a paso. */
export interface WizardData {
  // Información básica
  name?: string;
  city?: string;
  location?: string;
  tournament_date?: string;
  currency?: string;
  description?: string;
  rules?: string;
  min_players?: number;
  max_players?: number;
  players?: WizardPlayer[];
  expectedBuyins?: number;
  is_freeroll?: boolean;

  // Fee / rake
  fee_type?: string;
  fee_percentage?: number;
  fee_exact_amount?: number;
  staff_fee?: number;

  // Tipo de torneo y entradas
  tournament_elimination_type?: string;
  buyIn?: number;
  reentryFee?: number;
  guaranteedPrizePool?: number;
  overlay?: number;
  starting_chips?: number;
  initialStack?: number;
  reentry_allowed?: boolean;
  allowReentries?: boolean;
  maxReentriesPerPlayer?: number;
  reentry_stack?: number;
  addon_allowed?: boolean;
  allowAddons?: boolean;
  addon_stack?: number;
  addon_cost?: number;
  addonPrice?: number;
  addonChips?: number;
  double_stack_allowed?: boolean;
  double_stack_multiplier?: number;
  early_entry_bonus?: boolean;
  early_entry_percentage?: number;
  early_entry_levels?: number;
  late_registration_levels?: number;
  late_registration_minutes?: number;

  // Bounties
  enableBounties?: boolean;
  bountyMode?: string;
  bountyAmount?: number;
  bountyPercentage?: number;

  // Ciegas y tiempos
  blind_structure_type?: string;
  starting_blinds_sb?: number;
  starting_blinds_bb?: number;
  antes_start_level?: number;
  level_duration_type?: string;
  default_level_duration?: number;
  levels?: TournamentLevel[];
  break_frequency?: number;
  break_duration?: number;
  first_break_after?: number;
  breakAfterLevels?: number;
  color_up_time?: number;
  end_of_level_warning?: number;
  chipDenominations?: ChipDenomination[];

  // Premios
  tournament_type?: string;
  satellite_target?: string;
  qualifier_seats?: number;
  payoutStructure?: number[];
  payout_distribution_type?: string;
  prizeDistributionType?: string;
  itm_percentage?: number;
  placesItm?: number;
  payoutSteepness?: number;
  useNiceNumbers?: boolean;
  roundPrizeAmounts?: boolean;
  prize_pool_visible?: boolean;
  displayPrizeMoney?: boolean;
  displayPrizeDistribution?: boolean;
  best_hand_winner?: string;
  best_hand_type?: string;
  trackPlayers?: boolean;

  // Pantalla y sonidos
  clockTheme?: string;
  secondScreenLayout?: boolean;
  fullScreenMode?: boolean;
  enableSounds?: boolean;
  voiceAnnouncements?: boolean;
  voiceRate?: string;
  voiceLanguage?: string;
  sounds?: Record<string, string>;
}

/** Props comunes de cada paso del asistente. */
export interface WizardStepProps {
  data: WizardData;
  onUpdate: (data: Partial<WizardData>) => void;
}
