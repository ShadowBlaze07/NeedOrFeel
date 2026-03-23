import { getHour, getDayOfWeek } from './dateHelpers.js'

/**
 * All pattern rule functions.
 * Each returns null (no match) or { message, regretRate, patternKey }.
 *
 * A "rated" purchase has regretScore !== null.
 * regretScore of 4 or 5 counts as "regretted".
 */

function ratedPurchases(purchases) {
  return purchases.filter(p => p.regretScore !== null)
}

function regretRate(subset) {
  if (subset.length === 0) return null
  const regretted = subset.filter(p => p.regretScore >= 4).length
  return Math.round((regretted / subset.length) * 100)
}

/**
 * Rule 1: Same time-of-day window (±2 hours) has high regret rate.
 */
export function checkTimeOfDay(purchases, currentHour) {
  const rated = ratedPurchases(purchases)
  const inWindow = rated.filter(p => {
    const diff = Math.abs(getHour(p.createdAt) - currentHour)
    return diff <= 2
  })
  if (inWindow.length < 3) return null

  const rate = regretRate(inWindow)
  if (rate < 60) return null

  const hourLabel = currentHour >= 22 || currentHour <= 2 ? 'late night' :
    currentHour <= 6 ? 'early morning' :
    currentHour <= 11 ? 'morning' :
    currentHour <= 17 ? 'afternoon' : 'evening'

  return {
    patternKey: 'timeOfDay',
    regretRate: rate,
    message: `You regret ${rate}% of ${hourLabel} purchases (based on ${inWindow.length} past entries).`,
  }
}

/**
 * Rule 2: Same category has high regret rate.
 */
export function checkCategory(purchases, category) {
  if (!category) return null
  const rated = ratedPurchases(purchases).filter(p => p.category === category)
  if (rated.length < 3) return null

  const rate = regretRate(rated)
  if (rate < 60) return null

  return {
    patternKey: 'category',
    regretRate: rate,
    message: `${rate}% of your past "${category}" purchases were regretted (${rated.length} logged).`,
  }
}

/**
 * Rule 3: Low mood (1–2) at purchase time correlates with high regret.
 */
export function checkMood(purchases, currentMood) {
  if (!currentMood || currentMood > 2) return null
  const rated = ratedPurchases(purchases).filter(p => p.mood <= 2)
  if (rated.length < 3) return null

  const rate = regretRate(rated)
  if (rate < 60) return null

  return {
    patternKey: 'mood',
    regretRate: rate,
    message: `When you're in a low mood, you regret ${rate}% of purchases. You seem to be in a low mood right now.`,
  }
}

/**
 * Rule 4: Unplanned + high urgency is a strong regret predictor.
 */
export function checkImpulse(purchases, isPlanned, urgency) {
  if (isPlanned || urgency < 3) return null
  const rated = ratedPurchases(purchases).filter(p => !p.isPlanned && p.urgency >= 3)
  if (rated.length < 3) return null

  const rate = regretRate(rated)
  if (rate < 55) return null

  return {
    patternKey: 'impulse',
    regretRate: rate,
    message: `Unplanned, urgent purchases like this one are regretted ${rate}% of the time in your history.`,
  }
}

/**
 * Master detector: runs all rules and returns the strongest match.
 */
export function detectPatterns(purchases, { hour, category, mood, isPlanned, urgency }) {
  const results = [
    checkTimeOfDay(purchases, hour),
    checkCategory(purchases, category),
    checkMood(purchases, mood),
    checkImpulse(purchases, isPlanned, urgency),
  ].filter(Boolean)

  if (results.length === 0) return { matched: false, regretRate: 0, message: '', matchedPatterns: [] }

  // Pick the result with the highest regret rate
  results.sort((a, b) => b.regretRate - a.regretRate)
  const top = results[0]

  return {
    matched: true,
    regretRate: top.regretRate,
    message: top.message,
    matchedPatterns: results.map(r => r.patternKey),
  }
}
