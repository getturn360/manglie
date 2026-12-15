import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

function cover(image: HTMLImageElement, width: number, height: number) {
  const scale = Math.max(width / image.width, height / image.height)
  const w = image.width * scale
  const h = image.height * scale
  return { x: (width - w) / 2, y: (height - h) / 2, w, h }
}

export function drawHeroFrame(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  if (canvas.clientWidth < 2 || canvas.clientHeight < 2 || !image.complete || image.naturalWidth < 2) return
  const context = canvas.getContext('2d', { alpha: false, desynchronized: true })
  if (!context) return
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  const width = Math.round(canvas.clientWidth * ratio)
  const height = Math.round(canvas.clientHeight * ratio)
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width
    canvas.height = height
  }
  const box = cover(image, width, height)
  context.imageSmoothingEnabled = true
  context.imageSmoothingQuality = 'high'
  context.drawImage(image, box.x, box.y, box.w, box.h)
}

export function loadHeroFrames(
  sources: readonly string[],
  onFrame: (image: HTMLImageElement, index: number, loaded: number, total: number) => void,
) {
  const images = new Array<HTMLImageElement>(sources.length)
  let loaded = 0
  let cursor = 0
  let stopped = false
  const total = sources.length

  const promise = new Promise<HTMLImageElement[]>((resolve, reject) => {
    const pump = () => {
      if (stopped || cursor >= total) return
      const index = cursor
      cursor += 1
      const image = new Image()
      image.decoding = 'async'
      image.src = sources[index]
      image.onload = () => {
        if (stopped) return
        images[index] = image
        loaded += 1
        onFrame(image, index, loaded, total)
        if (loaded === total) resolve(images)
        else pump()
      }
      image.onerror = () => {
        if (!stopped) reject(new Error(sources[index]))
      }
    }
    const workers = Math.min(8, total)
    for (let i = 0; i < workers; i += 1) pump()
  })

  return {
    promise,
    cancel: () => {
      stopped = true
    },
  }
}

export function playHeroEntrance(root: HTMLElement) {
  const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const heading = root.querySelector('.hero h1')
  const kicker = root.querySelector('.hero__kicker')
  const copy = root.querySelector('.hero__copy')
  const cta = root.querySelector('.hero__cta')
  const scroll = root.querySelector('.hero__scroll')
  if (heading) entrance.from(heading, { y: 36, autoAlpha: 0, duration: 1.05 }, 0.06)
  if (kicker) entrance.from(kicker, { y: 14, autoAlpha: 0, duration: 0.7 }, 0.16)
  if (copy) entrance.from(copy, { y: 16, autoAlpha: 0, duration: 0.8 }, 0.4)
  if (cta) entrance.from(cta, { y: 12, autoAlpha: 0, scale: 0.94, duration: 0.75, clearProps: 'transform' }, 0.58)
  if (scroll) entrance.from(scroll, { autoAlpha: 0, duration: 0.5 }, 0.82)
  return entrance
}

export function playHeroFrames(root: HTMLElement, canvas: HTMLCanvasElement, frames: HTMLImageElement[]) {
  const overlay = root.querySelector<HTMLElement>('.hero__overlay')
  let shown = -1
  let target = 0
  let raf = 0
  let overlayOpacity = -1

  const paint = (index: number) => {
    const image = frames[index]
    if (!image || index === shown) return
    shown = index
    drawHeroFrame(canvas, image)
  }

  const render = () => {
    raf = 0
    paint(target)
  }

  const seek = (index: number, progress: number) => {
    target = index
    if (overlay) {
      const fade = progress <= 0.72 ? 1 : progress >= 0.9 ? 0 : 1 - (progress - 0.72) / 0.18
      const next = Math.round(fade * 1000) / 1000
      if (next !== overlayOpacity) {
        overlayOpacity = next
        overlay.style.opacity = String(next)
        overlay.classList.toggle('is-clear', next === 0)
      }
    }
    if (!raf && shown !== target) raf = window.requestAnimationFrame(render)
  }

  paint(0)

  const onResize = () => {
    shown = -1
    paint(target)
  }
  window.addEventListener('resize', onResize)
  const observer = new ResizeObserver(onResize)
  observer.observe(canvas)

  const trigger = ScrollTrigger.create({
    trigger: root,
    start: 'top top',
    end: 'bottom bottom',
    pin: root.querySelector<HTMLElement>('.hero__pin') ?? root,
    pinSpacing: false,
    scrub: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      const index = Math.min(frames.length - 1, Math.round(self.progress * (frames.length - 1)))
      seek(index, self.progress)
    },
  })
  ScrollTrigger.refresh()

  return () => {
    if (raf) window.cancelAnimationFrame(raf)
    window.removeEventListener('resize', onResize)
    observer.disconnect()
    trigger.kill()
  }
}
