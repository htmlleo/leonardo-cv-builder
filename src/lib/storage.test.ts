import { describe, expect, it, vi } from 'vitest'
import { emptyResume } from '../types'
import { loadResume, normalizeResume, saveResume, STORAGE_KEY } from './storage'

describe('resume persistence', () => {
  it('returns a fresh empty resume when storage is empty', () => {
    expect(loadResume({ getItem: () => null })).toEqual(emptyResume)
  })

  it('normalizes malformed persisted data without throwing', () => {
    const result = normalizeResume({ name: 42, experiences: [{ role: 'Dev' }, null], skills: ['bad'] })
    expect(result.name).toBe('')
    expect(result.experiences[0]).toEqual({ role: 'Dev', company: '', period: '', description: '' })
    expect(result.skills).toBe('')
  })

  it('recovers from invalid JSON', () => {
    expect(loadResume({ getItem: () => '{invalid' })).toEqual(emptyResume)
  })

  it('saves using the stable storage key', () => {
    const setItem = vi.fn()
    expect(saveResume({ setItem }, emptyResume)).toBe(true)
    expect(setItem).toHaveBeenCalledWith(STORAGE_KEY, JSON.stringify(emptyResume))
  })

  it('reports storage quota or permission errors', () => {
    expect(saveResume({ setItem: () => { throw new Error('quota') } }, emptyResume)).toBe(false)
  })
})
