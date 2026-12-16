import type { LeadModalConfig } from '../components/LeadModal';

export const TIER_LEADS = {
  contender: {
    tag: 'arena-contender',
    title: 'Join The Contender',
    subtitle: 'Step into the arena. Build your foundation and start winning.',
  },
  challenger: {
    tag: 'arena-challenger',
    title: 'Apply For The Challenger',
    subtitle: "Live workshops, deal reviews, and mentorship from investors who've won.",
  },
  champion: {
    tag: 'arena-champion',
    title: 'Book Your Champion Call',
    subtitle: '1:1 mentorship, complete systems, white-glove support. Reserved for the elite.',
  },
} as const satisfies Record<string, LeadModalConfig>;
