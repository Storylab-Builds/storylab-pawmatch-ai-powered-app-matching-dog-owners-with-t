import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useLocalStorage } from '../useLocalStorage'

describe('useLocalStorage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('returns the initial value when nothing is stored', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'default'))
    expect(result.current[0]).toBe('default')
  })

  it('returns the initial value for complex objects', () => {
    const initial = { name: 'Buddy', age: 3 }
    const { result } = renderHook(() => useLocalStorage('test-obj', initial))
    expect(result.current[0]).toEqual(initial)
  })

  it('persists a value to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('persist-key', 'initial'))

    act(() => {
      result.current[1]('updated')
    })

    expect(result.current[0]).toBe('updated')
    expect(JSON.parse(window.localStorage.getItem('persist-key')!)).toBe('updated')
  })

  it('reads an existing value from localStorage', () => {
    window.localStorage.setItem('existing-key', JSON.stringify('pre-set'))

    const { result } = renderHook(() => useLocalStorage('existing-key', 'default'))
    expect(result.current[0]).toBe('pre-set')
  })

  it('supports updater function pattern', () => {
    const { result } = renderHook(() => useLocalStorage('counter', 0))

    act(() => {
      result.current[1]((prev) => prev + 1)
    })

    expect(result.current[0]).toBe(1)
  })

  it('falls back to initial value when stored JSON is invalid', () => {
    window.localStorage.setItem('bad-json', '{invalid}')

    const { result } = renderHook(() => useLocalStorage('bad-json', 'fallback'))
    expect(result.current[0]).toBe('fallback')
  })
})
