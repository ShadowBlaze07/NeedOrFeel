import React from 'react'

const CATEGORY_COLORS = {
  food:            { bg: '#fff3e0', color: '#e65100', border: '#ffcc80' },
  clothing:        { bg: '#fce4ec', color: '#880e4f', border: '#f48fb1' },
  tech:            { bg: '#e3f2fd', color: '#0d47a1', border: '#90caf9' },
  entertainment:   { bg: '#ede7f6', color: '#4527a0', border: '#ce93d8' },
  'personal care': { bg: '#e8f5e9', color: '#1b5e20', border: '#a5d6a7' },
  other:           { bg: '#fafafa', color: '#424242', border: '#e0e0e0' },
}

export function CategoryBadge({ category }) {
  const style = CATEGORY_COLORS[category] || CATEGORY_COLORS.other
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '3px 10px',
      borderRadius: 99,
      fontSize: 11,
      fontWeight: 800,
      fontFamily: 'var(--font-display)',
      background: style.bg,
      color: style.color,
      border: `1.5px solid ${style.border}`,
      textTransform: 'capitalize',
      letterSpacing: '0.02em',
    }}>
      {category}
    </span>
  )
}

export const CATEGORIES = Object.keys(CATEGORY_COLORS)
