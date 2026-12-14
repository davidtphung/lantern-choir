import { create } from 'zustand'
import { tuning } from '../config/tuning'

export type Phase = 'intro' | 'drift' | 'warning' | 'warp' | 'choir' | 'explore'
type State = {
  phase: Phase
  realm: number
  awake: number
  menu: boolean
  warned: boolean
  reduced: boolean
  gentle: boolean
  mic: boolean
  muted: boolean
  volume: number
  quality: 'Auto' | 'High' | 'Low'
  load: number
  destination?: number
  reflection?: number
  error?: string
}
export const useGame = create<State>(() => ({
  phase: 'intro',
  realm: 0,
  awake: 0,
  menu: false,
  warned: false,
  reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
  gentle: false,
  mic: false,
  muted: false,
  volume: tuning.master,
  quality: 'Auto',
  load: 0,
}))
export const get = useGame.getState,
  set = useGame.setState
