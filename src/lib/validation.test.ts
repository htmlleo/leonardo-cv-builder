import { describe, expect, it } from 'vitest'
import { emptyResume } from '../types'
import { validateResume } from './validation'

describe('resume validation', () => {
  it('requires a name and target role', () => {
    expect(validateResume(emptyResume).map(issue => issue.field)).toEqual(['name', 'title'])
  })

  it('accepts an empty optional email', () => {
    expect(validateResume({ ...emptyResume, name: 'Ana', title: 'Designer' })).toEqual([])
  })

  it('rejects malformed email addresses', () => {
    const issues = validateResume({ ...emptyResume, name: 'Ana', title: 'Designer', email: 'ana@' })
    expect(issues).toContainEqual({ field: 'email', message: 'Informe um endereço de e-mail válido.' })
  })
})
