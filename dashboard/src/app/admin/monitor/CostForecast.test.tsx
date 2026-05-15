import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import CostForecast from './CostForecast'
import React from 'react'

describe('CostForecast Component', () => {
  it('calculates $3.60 for high API spend (e.g. OpenAI)', () => {
    // 0.12 * 30 = 3.60
    render(<CostForecast kpis={{ totalCostUsd: 0.12 }} />)
    expect(screen.getByText('$3.60')).toBeInTheDocument()
    
    // Check if optimization recommendation appears
    expect(screen.getByText(/Optimization Available/i)).toBeInTheDocument()
    // 3.60 * 0.8 = 2.88
    expect(screen.getByText(/\$2\.88\/mo/i)).toBeInTheDocument()
  })

  it('calculates $0.30 for low API spend (e.g. Groq) without optimization warning', () => {
    // 0.01 * 30 = 0.30
    render(<CostForecast kpis={{ totalCostUsd: 0.01 }} />)
    expect(screen.getByText('$0.30')).toBeInTheDocument()
    
    // Since currentDailyBurn (0.01) < 1.0, it is considered optimized
    expect(screen.queryByText(/Optimization Available/i)).not.toBeInTheDocument()
  })
})
