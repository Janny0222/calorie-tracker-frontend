import { describe, it, expect } from 'vitest'
import { formatKcal, formatMacro, formatDate, toDateString } from './formatters'

describe('formatKcal', () => {
  it('rounds and adds kcal suffix', () => {
    expect(formatKcal(1842.6)).toBe('1,843 kcal')
  })
  it('handles zero', () => {
    expect(formatKcal(0)).toBe('0 kcal')
  })
})

describe('formatMacro', () => {
  it('rounds to one decimal and adds g', () => {
    expect(formatMacro(31.456)).toBe('31.5g')
  })
  it('shows whole number when decimal is zero', () => {
    expect(formatMacro(31.0)).toBe('31g')
  })
})

describe('formatDate', () => {
  it('formats ISO date to readable string', () => {
    expect(formatDate('2025-06-01')).toBe('Jun 1, 2025')
  })
})

describe('toDateString', () => {
  it('converts Date to YYYY-MM-DD', () => {
    expect(toDateString(new Date('2025-06-01T12:00:00Z'))).toBe('2025-06-01')
  })
})
