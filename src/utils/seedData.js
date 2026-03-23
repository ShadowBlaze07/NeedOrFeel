/**
 * Call seedDemoData() from the browser console during dev to populate
 * localStorage with realistic test purchases spanning 30 days.
 *
 * Usage: import { seedDemoData } from './utils/seedData.js'
 *        seedDemoData()  // then refresh the page
 */
import { savePurchases } from './storage.js'

const categories = ['food', 'clothing', 'tech', 'entertainment', 'personal care', 'other']

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString()
}

export function seedDemoData() {
  const purchases = [
    // Regretted late-night food orders
    { id: crypto.randomUUID(), name: 'Zomato order', amount: 480, category: 'food', createdAt: daysAgo(28), mood: 2, urgency: 3, isPlanned: false, usedBefore: true, decision: 'bought', regretScore: 5, patternWarning: null },
    { id: crypto.randomUUID(), name: 'Swiggy at midnight', amount: 320, category: 'food', createdAt: daysAgo(21), mood: 1, urgency: 3, isPlanned: false, usedBefore: true, decision: 'bought', regretScore: 4, patternWarning: null },
    { id: crypto.randomUUID(), name: 'Late-night chai + snacks', amount: 180, category: 'food', createdAt: daysAgo(14), mood: 2, urgency: 2, isPlanned: false, usedBefore: true, decision: 'bought', regretScore: 4, patternWarning: null },

    // Clothing impulse buys — high regret
    { id: crypto.randomUUID(), name: 'Myntra sale haul', amount: 2200, category: 'clothing', createdAt: daysAgo(25), mood: 3, urgency: 3, isPlanned: false, usedBefore: false, decision: 'bought', regretScore: 5, patternWarning: null },
    { id: crypto.randomUUID(), name: 'Random hoodie', amount: 899, category: 'clothing', createdAt: daysAgo(18), mood: 2, urgency: 2, isPlanned: false, usedBefore: false, decision: 'bought', regretScore: 4, patternWarning: null },
    { id: crypto.randomUUID(), name: 'Nike shoes (duplicate)', amount: 3500, category: 'clothing', createdAt: daysAgo(10), mood: 4, urgency: 3, isPlanned: false, usedBefore: true, decision: 'bought', regretScore: 3, patternWarning: null },

    // Tech impulse — high regret
    { id: crypto.randomUUID(), name: 'Phone case I never use', amount: 599, category: 'tech', createdAt: daysAgo(22), mood: 3, urgency: 3, isPlanned: false, usedBefore: false, decision: 'bought', regretScore: 5, patternWarning: null },
    { id: crypto.randomUUID(), name: 'Cheap earphones', amount: 499, category: 'tech', createdAt: daysAgo(15), mood: 2, urgency: 2, isPlanned: false, usedBefore: false, decision: 'bought', regretScore: 4, patternWarning: null },

    // Planned, no regret
    { id: crypto.randomUUID(), name: 'Monthly groceries', amount: 1800, category: 'food', createdAt: daysAgo(20), mood: 4, urgency: 1, isPlanned: true, usedBefore: true, decision: 'bought', regretScore: 1, patternWarning: null },
    { id: crypto.randomUUID(), name: 'Textbook for semester', amount: 650, category: 'other', createdAt: daysAgo(16), mood: 4, urgency: 1, isPlanned: true, usedBefore: false, decision: 'bought', regretScore: 1, patternWarning: null },
    { id: crypto.randomUUID(), name: 'Birthday gift for friend', amount: 500, category: 'other', createdAt: daysAgo(12), mood: 5, urgency: 2, isPlanned: true, usedBefore: false, decision: 'bought', regretScore: 1, patternWarning: null },

    // Skipped — good decision
    { id: crypto.randomUUID(), name: 'Expensive headphones', amount: 8999, category: 'tech', createdAt: daysAgo(9), mood: 3, urgency: 3, isPlanned: false, usedBefore: false, decision: 'skipped', regretScore: null, patternWarning: 'Tech impulse: 80% regret rate' },
    { id: crypto.randomUUID(), name: 'Amazon random buy', amount: 1200, category: 'other', createdAt: daysAgo(5), mood: 2, urgency: 3, isPlanned: false, usedBefore: false, decision: 'skipped', regretScore: null, patternWarning: 'Low mood purchase detected' },

    // Recent — awaiting 7-day follow-up
    { id: crypto.randomUUID(), name: 'Game on Steam', amount: 999, category: 'entertainment', createdAt: daysAgo(8), mood: 4, urgency: 2, isPlanned: false, usedBefore: false, decision: 'bought', regretScore: null, patternWarning: null },
    { id: crypto.randomUUID(), name: 'Skincare set', amount: 1400, category: 'personal care', createdAt: daysAgo(7), mood: 3, urgency: 2, isPlanned: false, usedBefore: false, decision: 'bought', regretScore: null, patternWarning: null },

    // Very recent — not yet due for follow-up
    { id: crypto.randomUUID(), name: 'Pizza with friends', amount: 600, category: 'food', createdAt: daysAgo(2), mood: 5, urgency: 2, isPlanned: true, usedBefore: true, decision: 'bought', regretScore: null, patternWarning: null },
    { id: crypto.randomUUID(), name: 'Random t-shirt', amount: 399, category: 'clothing', createdAt: daysAgo(1), mood: 3, urgency: 3, isPlanned: false, usedBefore: false, decision: 'bought', regretScore: null, patternWarning: null },
  ]

  savePurchases(purchases)
  console.log(`✅ Seeded ${purchases.length} demo purchases. Refresh the page.`)
}
