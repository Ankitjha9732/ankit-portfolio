import { useContext } from 'react'
import { PaletteContext } from '../app/PaletteContext'

export function usePalette() {
  const ctx = useContext(PaletteContext)
  if (!ctx) {
    throw new Error('usePalette must be used within a PaletteProvider')
  }
  return ctx
}

export default usePalette
