"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { prefersLightEffects } from "@/lib/motion-preference"

const Ribbons = dynamic(
  () => import("@/components/ui/ribbons"),
  { ssr: false, loading: () => null }
)

// The ribbon follows the mouse, so it is only worth loading on devices with
// one, and only once the visitor actually moves it. Until then no WebGL
// context and no animation loop exist, which keeps page load free of it.
export function RibbonsWrapper() {
  const [startPointer, setStartPointer] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (prefersLightEffects()) return
    const enable = (e: MouseEvent) => setStartPointer({ x: e.clientX, y: e.clientY })
    window.addEventListener("mousemove", enable, { once: true, passive: true })
    return () => window.removeEventListener("mousemove", enable)
  }, [])

  if (!startPointer) return null

  return (
    <Ribbons
      initialPointer={startPointer}
      colors={["#999999"]}
      baseThickness={22}
      baseSpring={0.04}
      baseFriction={0.9}
      offsetFactor={0}
      pointCount={70}
      maxAge={600}
      speedMultiplier={0.35}
      enableFade={true}
      backgroundColor={[0, 0, 0, 0]}
    />
  )
}
