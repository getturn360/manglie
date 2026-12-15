import { useSpring, motion } from 'framer-motion'
import type { PointerEvent, ReactNode } from 'react'

type MagneticProps = {
  children: ReactNode
  strength?: number
}

export function Magnetic({ children, strength = 0.16 }: MagneticProps) {
  const x = useSpring(0, { stiffness: 180, damping: 18, mass: 0.25 })
  const y = useSpring(0, { stiffness: 180, damping: 18, mass: 0.25 })

  const move = (event: PointerEvent<HTMLSpanElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * strength)
    y.set((event.clientY - rect.top - rect.height / 2) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      className="magnetic"
      style={{ x, y }}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  )
}
