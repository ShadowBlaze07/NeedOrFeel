import { useMemo } from 'react'

/**
 * Derives all dashboard statistics from the purchases array.
 * Pure computation — no side effects.
 */
export function useRegretStats(purchases) {
  return useMemo(() => {
    const rated = purchases.filter(p => p.regretScore !== null && p.decision === 'bought')
    const regretted = rated.filter(p => p.regretScore >= 4)

    const overallRate = rated.length > 0
      ? Math.round((regretted.length / rated.length) * 100)
      : null

    // Worst category
    const categoryMap = {}
    rated.forEach(p => {
      if (!categoryMap[p.category]) categoryMap[p.category] = { total: 0, regretted: 0 }
      categoryMap[p.category].total++
      if (p.regretScore >= 4) categoryMap[p.category].regretted++
    })
    let worstCategory = null
    let worstCategoryRate = 0
    Object.entries(categoryMap).forEach(([cat, data]) => {
      if (data.total >= 2) {
        const rate = Math.round((data.regretted / data.total) * 100)
        if (rate > worstCategoryRate) {
          worstCategoryRate = rate
          worstCategory = { name: cat, rate }
        }
      }
    })

    // Worst hour bucket (6-hour windows)
    const hourBuckets = {
      'Late night (10pm–2am)': { total: 0, regretted: 0 },
      'Morning (6am–12pm)':   { total: 0, regretted: 0 },
      'Afternoon (12pm–6pm)': { total: 0, regretted: 0 },
      'Evening (6pm–10pm)':   { total: 0, regretted: 0 },
    }
    rated.forEach(p => {
      const h = new Date(p.createdAt).getHours()
      let bucket
      if (h >= 22 || h <= 2)  bucket = 'Late night (10pm–2am)'
      else if (h <= 12)        bucket = 'Morning (6am–12pm)'
      else if (h <= 18)        bucket = 'Afternoon (12pm–6pm)'
      else                     bucket = 'Evening (6pm–10pm)'
      hourBuckets[bucket].total++
      if (p.regretScore >= 4) hourBuckets[bucket].regretted++
    })
    let worstHour = null
    let worstHourRate = 0
    Object.entries(hourBuckets).forEach(([label, data]) => {
      if (data.total >= 2) {
        const rate = Math.round((data.regretted / data.total) * 100)
        if (rate > worstHourRate) {
          worstHourRate = rate
          worstHour = { label, rate }
        }
      }
    })

    // Total money in regretted purchases
    const totalRegrettedSpend = regretted.reduce((sum, p) => sum + p.amount, 0)

    // Money saved by explicitly skipping
    const skipped = purchases.filter(p => p.decision === 'skipped')
    const savedBySkipping = skipped.reduce((sum, p) => sum + p.amount, 0)

    return {
      totalLogged: purchases.length,
      totalRated: rated.length,
      overallRate,
      worstCategory,
      worstHour,
      totalRegrettedSpend,
      savedBySkipping,
    }
  }, [purchases])
}
