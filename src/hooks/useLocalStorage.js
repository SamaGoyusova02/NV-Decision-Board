import { useEffect, useState } from 'react'

const resolve = (value) => (typeof value === 'function' ? value() : value)

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw === null ? resolve(initialValue) : JSON.parse(raw)
    } catch {
      return resolve(initialValue)
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {}
  }, [key, value])

  return [value, setValue]
}