export interface FastSeason {
  id: string
  name: string
  approx2026: string
  summary: string
}

export const fastSeasons2026: FastSeason[] = [
  {
    id: 'nativity-2025-26',
    name: 'Nativity Fast (Advent)',
    approx2026: 'Nov 15 – Dec 24, 2026',
    summary: 'Preparation for the Nativity of Christ. Intensity often increases near Dec 18–24. Confirm details yearly.',
  },
  {
    id: 'great-lent',
    name: 'Great Lent & Holy Week',
    approx2026: 'Feb 23 – Apr 11, 2026 (Pascha Apr 12, 2026)',
    summary: 'The most intense fasting season culminating in Holy Week and Pascha. Follow parish guidance closely.',
  },
  {
    id: 'apostles',
    name: 'Apostles’ Fast',
    approx2026: 'Jun 8–28, 2026',
    summary: 'Leads to the Feast of Peter and Paul (June 29). Variable length depending on Pascha.',
  },
  {
    id: 'dormition',
    name: 'Dormition Fast',
    approx2026: 'Aug 1–14, 2026',
    summary: 'Two-week fast before the Dormition of the Theotokos (Aug 15).',
  },
]

interface FastRange {
  id: string
  name: string
  detail: string
  start: string
  end: string
}

function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

function dateKey(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
}

function monthDayKey(date: Date): string {
  return `${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
}

function isBetweenKeys(key: string, start: string, end: string): boolean {
  return key >= start && key <= end
}

const fixedSeasonRanges: FastRange[] = [
  {
    id: 'nativity',
    name: 'Nativity Fast (Advent)',
    detail:
      'Seasonal fast before the Nativity of Christ. Traditional outline: abstain from meat, dairy, and eggs; fish, wine, and oil allowances vary by day and feast rank, and the fast tightens Dec 18–24. Confirm details with the parish calendar.',
    start: '11-15',
    end: '12-24',
  },
  {
    id: 'dormition',
    name: 'Dormition Fast',
    detail:
      'Seasonal fast before the Dormition of the Theotokos. Traditional outline: abstain from meat, dairy, and eggs; fish, wine, and oil allowances vary by day and feast rank. Confirm details with the parish calendar.',
    start: '08-01',
    end: '08-14',
  },
]

const movableSeasonRanges2026: FastRange[] = [
  {
    id: 'great-lent',
    name: 'Great Lent & Holy Week',
    detail:
      'Great Lent/Holy Week fasting season. The traditional outline is stricter than ordinary Wednesdays and Fridays; Lazarus Saturday and Palm Sunday have mitigations. Follow parish guidance closely.',
    start: '2026-02-23',
    end: '2026-04-11',
  },
  {
    id: 'apostles',
    name: 'Apostles’ Fast',
    detail:
      'Seasonal fast before Ss. Peter and Paul. Traditional outline: abstain from meat, dairy, and eggs; fish, wine, and oil allowances vary by day and feast rank. Confirm details with the parish calendar.',
    start: '2026-06-08',
    end: '2026-06-28',
  },
]

const fastFreeRanges2026: FastRange[] = [
  {
    id: 'bright-week',
    name: 'Bright Week',
    detail: 'Fast-free week after Pascha in this simplified outline. Confirm feast-day practice with the parish calendar.',
    start: '2026-04-13',
    end: '2026-04-18',
  },
  {
    id: 'trinity-week',
    name: 'Week after Pentecost',
    detail: 'Fast-free week after Pentecost in this simplified outline. Confirm feast-day practice with the parish calendar.',
    start: '2026-06-01',
    end: '2026-06-06',
  },
]

function fixedFastFreeForDate(date: Date): FastRange | undefined {
  const key = monthDayKey(date)
  if (isBetweenKeys(key, '12-25', '12-31') || isBetweenKeys(key, '01-01', '01-04')) {
    return {
      id: 'nativity-to-theophany',
      name: 'Fast-free season',
      detail: 'Fast-free period from the Nativity of Christ to the Eve of Theophany in this simplified outline. Confirm feast-day practice with the parish calendar.',
      start: '12-25',
      end: '01-04',
    }
  }
  return undefined
}

function fastFreeForDate(date: Date): FastRange | undefined {
  const key = dateKey(date)
  return fastFreeRanges2026.find((range) => isBetweenKeys(key, range.start, range.end)) ?? fixedFastFreeForDate(date)
}

export function seasonalFastForDate(date: Date): FastRange | undefined {
  const key = dateKey(date)
  const movable = movableSeasonRanges2026.find((range) => isBetweenKeys(key, range.start, range.end))
  if (movable) return movable

  const monthDay = monthDayKey(date)
  return fixedSeasonRanges.find((range) => isBetweenKeys(monthDay, range.start, range.end))
}

/** Simplified fasting awareness for display (not a full typikon). */
export function isWedOrFri(date: Date): boolean {
  const day = date.getDay()
  return day === 3 || day === 5
}

export function simplifiedFastLabel(date: Date): { label: string; detail: string } {
  const fastFree = fastFreeForDate(date)
  if (fastFree) {
    return {
      label: fastFree.name,
      detail: fastFree.detail,
    }
  }

  const seasonal = seasonalFastForDate(date)
  const weekly = isWedOrFri(date)
  const weeklyName = date.getDay() === 3 ? 'Wednesday fast' : 'Friday fast'

  if (seasonal) {
    return {
      label: weekly ? `${seasonal.name} · ${weeklyName}` : seasonal.name,
      detail: weekly ? `${seasonal.detail} This is also a weekly fast day.` : seasonal.detail,
    }
  }

  if (weekly) {
    return {
      label: weeklyName,
      detail:
        'Traditional outline: abstain from meat, dairy, and eggs. Fish, wine, and oil depend on the day’s rank. Adjust for health, work, or travel as needed.',
    }
  }

  return {
    label: 'No fast indicated',
    detail: 'No Wednesday/Friday or seasonal fast is indicated by this simplified outline. Feast-day mitigations and parish guidance still apply.',
  }
}

export const fastingDisclaimer =
  'Educational outline only. Fasting practice varies; do not harm your health.'
