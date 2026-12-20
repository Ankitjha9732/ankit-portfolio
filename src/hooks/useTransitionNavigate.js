import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { TransitionContext } from '../app/TransitionContext'

export function useTransitionNavigate() {
  const ctx = useContext(TransitionContext)
  const fallbackNavigate = useNavigate()

  if (!ctx) {
    return fallbackNavigate
  }

  return ctx.navigateWithTransition
}

export default useTransitionNavigate
