import React, { useState } from 'react'
import { PurchaseProvider, usePurchases } from './context/PurchaseContext.jsx'
import { LogModal } from './components/log/LogModal.jsx'
import { FollowUpCard } from './components/followup/FollowUpCard.jsx'
import { InsightsDashboard } from './components/insights/InsightsDashboard.jsx'
import { PurchaseHistory } from './components/insights/PurchaseHistory.jsx'
import { CategoryBadge } from './components/shared/CategoryBadge.jsx'
import { useFollowUpQueue } from './hooks/useFollowUpQueue.js'
import { useNotifications } from './hooks/useNotifications.js'
import { formatRupees, timeAgo } from './utils/dateHelpers.js'

const DECISION_CONFIG = {
  bought:  { label: 'Bought',   bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  skipped: { label: 'Skipped',  bg: '#e6faf2', color: '#0d7a4e', border: '#a7f3d0' },
  pending: { label: 'Deciding', bg: '#fff8e6', color: '#a06800', border: '#fde68a' },
}

// ── Purchase row ──────────────────────────────────────────────────────────────
function PurchaseRow({ purchase: p, index }) {
  const cfg = DECISION_CONFIG[p.decision] || DECISION_CONFIG.pending
  const accentColor = cfg.bg === '#eff6ff' ? '#3b82f6' : cfg.bg === '#e6faf2' ? '#22b573' : '#f5a623'

  return (
    <div
      className="card anim-fadeup"
      style={{
        padding: '16px 20px',
        animationDelay: `${index * 0.05}s`,
        borderLeft: `4px solid ${accentColor}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 15, fontWeight: 700,
          fontFamily: 'var(--font-display)',
          marginBottom: 8,
          color: 'var(--color-text-primary)',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {p.name}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
          <CategoryBadge category={p.category} />
          <span style={{
            fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 99,
            background: cfg.bg, color: cfg.color,
            border: `1px solid ${cfg.border}`,
            fontFamily: 'var(--font-display)',
          }}>
            {cfg.label}
          </span>
          <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
            {timeAgo(p.createdAt)}
          </span>
        </div>
      </div>
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{
          fontSize: 17, fontWeight: 800,
          fontFamily: 'var(--font-display)',
          color: p.decision === 'skipped' ? 'var(--color-text-muted)' : 'var(--color-text-primary)',
          textDecoration: p.decision === 'skipped' ? 'line-through' : 'none',
        }}>
          {formatRupees(p.amount)}
        </div>
        {p.regretScore !== null && (
          <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
            regret: {p.regretScore}/5
          </div>
        )}
      </div>
    </div>
  )
}

// ── Sidebar nav ───────────────────────────────────────────────────────────────
function Sidebar({ screen, onNav, onLog }) {
  const tabs = [
    { id: 'home',     label: 'Home',     emoji: '🏠' },
    { id: 'insights', label: 'Insights', emoji: '📊' },
    { id: 'history',  label: 'History',  emoji: '📋' },
  ]

  return (
    <aside style={{
      width: 220,
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
      padding: '32px 16px',
      borderRight: '1.5px solid var(--color-border)',
      background: 'rgba(255,255,255,0.7)',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: 0,
      height: '100vh',
      gap: 4,
    }}>
      {/* Logo */}
      <div style={{ marginBottom: 32, paddingLeft: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #ff6b2b, #ff9a5c)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, boxShadow: 'var(--shadow-brand)',
          }}>
            🧠
          </div>
          <span style={{
            fontSize: 20, fontWeight: 900,
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(135deg, #ff6b2b, #e05520)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            NeedOrFeel
          </span>
        </div>
        <p style={{ fontSize: 12, color: 'var(--color-text-muted)', paddingLeft: 46 }}>
          Log before you buy.
        </p>
      </div>

      {/* Nav items */}
      {tabs.map(t => {
        const active = screen === t.id
        return (
          <button
            key={t.id}
            onClick={() => onNav(t.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              background: active ? 'var(--color-brand-bg)' : 'transparent',
              border: active ? '1.5px solid rgba(255,107,43,0.2)' : '1.5px solid transparent',
              color: active ? 'var(--color-brand)' : 'var(--color-text-secondary)',
              fontFamily: 'var(--font-display)',
              fontWeight: active ? 800 : 600,
              fontSize: 14,
              transition: 'all 0.18s ease',
              cursor: 'pointer',
              textAlign: 'left',
            }}
            onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--color-surface-2)' }}
            onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
          >
            <span style={{ fontSize: 18 }}>{t.emoji}</span>
            {t.label}
          </button>
        )
      })}

      {/* Log button in sidebar */}
      <div style={{ marginTop: 'auto' }}>
        <button
          className="btn-primary"
          onClick={onLog}
          style={{ width: '100%', padding: '12px', fontSize: 14 }}
        >
          + Log a purchase
        </button>
      </div>
    </aside>
  )
}

// ── Home screen ───────────────────────────────────────────────────────────────
function HomeScreen() {
  const { purchases, rateRegret } = usePurchases()
  const { queue } = useFollowUpQueue(purchases)
  useNotifications(queue.length)

  const recent = purchases.slice(0, 12)
  const totalSpent = purchases.filter(p => p.decision === 'bought').reduce((s, p) => s + p.amount, 0)
  const skippedSaved = purchases.filter(p => p.decision === 'skipped').reduce((s, p) => s + p.amount, 0)
  const ratedCount = purchases.filter(p => p.regretScore !== null).length
  const regretted = purchases.filter(p => p.regretScore >= 4).length
  const regretRate = ratedCount > 0 ? Math.round((regretted / ratedCount) * 100) : null

  return (
    <div style={{ padding: '40px 40px 60px', maxWidth: 860 }}>

      {/* Page header */}
      <div className="anim-fadeup" style={{ marginBottom: 36 }}>
        <h1 style={{
          fontSize: 32, fontWeight: 900,
          fontFamily: 'var(--font-display)',
          letterSpacing: '-0.02em',
          marginBottom: 6,
        }}>
          Good to see you 👋
        </h1>
        <p style={{ fontSize: 15, color: 'var(--color-text-secondary)' }}>
          Here's your spending dashboard at a glance.
        </p>
      </div>

      {/* Stats row */}
      <div
        className="anim-fadeup"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          marginBottom: 40,
          animationDelay: '0.08s',
        }}
      >
        {[
          { label: 'Total spent', value: formatRupees(totalSpent), accent: '#ff6b2b', bg: 'linear-gradient(135deg,#fff0e8,#ffe4cc)', border: 'rgba(255,107,43,0.2)' },
          { label: 'Saved by skipping', value: formatRupees(skippedSaved), accent: '#22b573', bg: 'linear-gradient(135deg,#e6faf2,#ccf5e4)', border: 'rgba(34,181,115,0.2)' },
          { label: 'Regret rate', value: regretRate !== null ? `${regretRate}%` : '—', accent: regretRate > 50 ? '#ff4757' : '#22b573', bg: regretRate > 50 ? 'linear-gradient(135deg,#fff0f1,#ffd6d8)' : 'linear-gradient(135deg,#e6faf2,#ccf5e4)', border: regretRate > 50 ? 'rgba(255,71,87,0.2)' : 'rgba(34,181,115,0.2)' },
        ].map((s, i) => (
          <div key={i} style={{
            background: s.bg,
            borderRadius: 'var(--radius-lg)',
            padding: '20px 24px',
            border: `1.5px solid ${s.border}`,
            boxShadow: 'var(--shadow-sm)',
          }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: s.accent, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8, fontFamily: 'var(--font-display)' }}>
              {s.label}
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>

      {/* Follow-up queue */}
      {queue.length > 0 && (
        <section className="anim-fadeup" style={{ marginBottom: 40, animationDelay: '0.12s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ fontSize: 18, fontWeight: 900, fontFamily: 'var(--font-display)' }}>
              7-day check-in
            </div>
            <span style={{
              background: 'var(--color-brand)', color: '#fff',
              width: 24, height: 24, borderRadius: 99,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 900, fontFamily: 'var(--font-display)',
              animation: 'pulse 2s ease-in-out infinite',
            }}>
              {queue.length}
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 12 }} className="stagger">
            {queue.map(p => <FollowUpCard key={p.id} purchase={p} onRate={rateRegret} />)}
          </div>
        </section>
      )}

      {/* Recent purchases */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div className="section-label" style={{ marginBottom: 0 }}>Recent purchases</div>
          <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
            {purchases.length} total
          </span>
        </div>

        {recent.length === 0 ? (
          <div className="anim-popin" style={{
            background: 'var(--color-surface)',
            borderRadius: 'var(--radius-xl)',
            padding: '60px 40px',
            textAlign: 'center',
            border: '2px dashed var(--color-border-strong)',
          }}>
            <div style={{ fontSize: 56, marginBottom: 16, animation: 'wiggle 2s ease-in-out infinite' }}>💸</div>
            <div style={{ fontSize: 20, fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: 8 }}>
              Nothing logged yet
            </div>
            <div style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
              Use the button on the left next time you're about to buy something.
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }} className="stagger">
            {recent.map((p, i) => <PurchaseRow key={p.id} purchase={p} index={i} />)}
          </div>
        )}
      </section>
    </div>
  )
}

// ── App shell ─────────────────────────────────────────────────────────────────
function AppShell() {
  const [screen, setScreen] = useState('home')
  const [showLog, setShowLog] = useState(false)

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar screen={screen} onNav={setScreen} onLog={() => setShowLog(true)} />

      <main style={{ flex: 1, overflowY: 'auto', minWidth: 0 }}>
        {screen === 'home'     && <HomeScreen />}
        {screen === 'insights' && <InsightsDashboard />}
        {screen === 'history'  && <PurchaseHistory />}
      </main>

      {showLog && <LogModal onClose={() => setShowLog(false)} />}
    </div>
  )
}

export default function App() {
  return (
    <PurchaseProvider>
      <AppShell />
    </PurchaseProvider>
  )
}
