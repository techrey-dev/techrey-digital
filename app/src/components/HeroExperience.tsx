import { Component, lazy, Suspense, useEffect, useMemo, useState, type ReactNode } from "react"
// A still render of the same 3D scene: phones see it instead of the scene, desktops see it while the scene loads.
import fallbackImage from "../assets/hero-scene.webp"

const LazyHeroScene = lazy(() => import("./HeroScene").then((module) => ({ default: module.HeroSceneCanvas })))

function canRenderWebGL() {
  try {
    const canvas = document.createElement("canvas")
    return Boolean(window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl")))
  } catch {
    return false
  }
}

function Fallback() {
  return <img className="hero-fallback" src={fallbackImage} width={540} height={540} fetchPriority="high" decoding="async" alt="Ilustrasi perangkat kerja digital untuk dokumen, presentasi, dan coding" />
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <Fallback /> : this.props.children }
}

// The 3D scene (three.js, ~230 KB gzipped) is only worth it on large screens. Phones, data savers and
// reduced-motion users get the still image, which is also what everyone sees while the scene loads.
const LARGE_SCREEN = "(min-width: 1024px)"

function whenIdle(callback: () => void) {
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback
  if (idle) {
    const id = idle(callback, { timeout: 2500 })
    return () => window.cancelIdleCallback?.(id)
  }
  const id = window.setTimeout(callback, 1200)
  return () => window.clearTimeout(id)
}

export function HeroExperience() {
  const webgl = useMemo(() => canRenderWebGL(), [])
  const [large, setLarge] = useState(() => window.matchMedia(LARGE_SCREEN).matches)
  const [ready, setReady] = useState(false)
  const preferLite = window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)
  const useScene = webgl && !preferLite && large

  useEffect(() => {
    const media = window.matchMedia(LARGE_SCREEN)
    const update = () => setLarge(media.matches)
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  // Start downloading the scene only after the page has finished loading and the browser is idle.
  useEffect(() => {
    if (!useScene || ready) return
    let cancelIdle = () => {}
    const start = () => { cancelIdle = whenIdle(() => setReady(true)) }
    if (document.readyState === "complete") start()
    else window.addEventListener("load", start, { once: true })
    return () => { window.removeEventListener("load", start); cancelIdle() }
  }, [useScene, ready])

  if (!useScene || !ready) return <Fallback />
  return (
    <SceneErrorBoundary>
      <Suspense fallback={<Fallback />}>
        <LazyHeroScene compact={false} />
      </Suspense>
    </SceneErrorBoundary>
  )
}
