import { render, screen, act } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { DashboardProvider, useDashboard } from './DashboardContext'
import React from 'react'

// Mock Supabase to prevent actual network calls during testing
vi.mock('@/lib/supabaseClient', () => ({
  supabase: {
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      limit: vi.fn().mockImplementation(() => {
        const p = Promise.resolve({ data: [] }) as any
        p.single = vi.fn().mockResolvedValue({ data: { business_name: 'Vee Clothing Co', target_location: 'Lagos', status: 'ready' } })
        return p
      })
    }),
    channel: vi.fn().mockReturnValue({
      on: vi.fn().mockReturnThis(),
      subscribe: vi.fn()
    }),
    removeChannel: vi.fn()
  }
}))

vi.mock('@/lib/api', () => ({
  healthCheck: vi.fn().mockResolvedValue(true)
}))

function TestComponent() {
  const { articles, setArticles } = useDashboard()
  
  return (
    <div>
      <div data-testid="article-count">{articles.length}</div>
      <button 
        onClick={() => setArticles([{ id: 99, title: 'Test Article', status: 'pending', location: 'Lagos', intent: 'Info', certaintyScore: 90, infoGain: 50, models: 1, sources: 1 } as any])}
      >
        Update Articles
      </button>
    </div>
  )
}

describe('DashboardContext', () => {
  it('provides isolated state updates to children without throwing', async () => {
    await act(async () => {
      render(
        <DashboardProvider>
          <TestComponent />
        </DashboardProvider>
      )
    })

    // Initial state check
    expect(screen.getByTestId('article-count')).toHaveTextContent('0')
    
    // Simulate state update
    act(() => {
      screen.getByText('Update Articles').click()
    })
    
    // Verify state updated
    expect(screen.getByTestId('article-count')).toHaveTextContent('1')
  })
})
