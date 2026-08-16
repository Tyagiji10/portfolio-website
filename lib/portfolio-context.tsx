'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { defaultPortfolioData, type PortfolioData } from './portfolio-data'

const STORAGE_KEY = 'portfolio-data'

type PortfolioContextType = {
  data: PortfolioData
  updateData: (newData: PortfolioData) => void
  resetData: () => void
  isLoaded: boolean
}

const PortfolioContext = createContext<PortfolioContextType>({
  data: defaultPortfolioData,
  updateData: () => {},
  resetData: () => {},
  isLoaded: false,
})

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(defaultPortfolioData)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage on mount (client-side only)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<PortfolioData>
        // Deep merge stored data with defaults so new fields are always present
        setData(deepMerge(defaultPortfolioData, parsed))
      }
    } catch {
      // If parsing fails, fall back to defaults silently
    }
    setIsLoaded(true)
  }, [])

  const updateData = (newData: PortfolioData) => {
    setData(newData)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData))
    } catch {
      // Storage full or unavailable — ignore
    }
  }

  const resetData = () => {
    setData(defaultPortfolioData)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  return (
    <PortfolioContext.Provider value={{ data, updateData, resetData, isLoaded }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  return useContext(PortfolioContext)
}

// ── Deep merge helper ────────────────────────────────────────
// Recursively merges `source` into `target`. Arrays are replaced wholesale.
function deepMerge<T extends Record<string, unknown>>(target: T, source: Partial<T>): T {
  const result = { ...target }
  for (const key in source) {
    const sv = source[key]
    const tv = target[key]
    if (
      sv !== null &&
      typeof sv === 'object' &&
      !Array.isArray(sv) &&
      tv !== null &&
      typeof tv === 'object' &&
      !Array.isArray(tv)
    ) {
      ;(result as Record<string, unknown>)[key] = deepMerge(
        tv as Record<string, unknown>,
        sv as Record<string, unknown>,
      )
    } else if (sv !== undefined) {
      ;(result as Record<string, unknown>)[key] = sv
    }
  }
  return result
}
