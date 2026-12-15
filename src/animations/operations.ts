import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function playOperations(root: HTMLElement) {
  const mm = gsap.matchMedia()
  const track = root.querySelector<HTMLElement>('.ops__track')
  const slides = gsap.utils.toArray<HTMLElement>('.ops__slide', root)
  const bar = root.querySelector<HTMLElement>('.ops__bar span')
  const num = root.querySelector<HTMLElement>('.ops__now-num')
  const name = root.querySelector<HTMLElement>('.ops__now-name')
  if (!track || !slides.length) return mm

  const fit = () => {
    const width = root.clientWidth
    slides.forEach((slide) => {
      slide.style.width = `${width}px`
      slide.style.flexBasis = `${width}px`
    })
  }

  const distance = () => Math.max(0, track.scrollWidth - root.clientWidth)

  mm.add('(min-width: 1024px)', () => {
    fit()
    const onRefreshInit = () => fit()
    ScrollTrigger.addEventListener('refreshInit', onRefreshInit)

    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const index = Math.min(slides.length - 1, Math.round(self.progress * (slides.length - 1)))
          const slide = slides[index]
          if (num) num.textContent = String(index + 1).padStart(2, '0')
          if (name && slide?.dataset.title) name.textContent = slide.dataset.title
        },
      },
    })

    timeline.to(track, { x: () => -distance(), duration: 1 }, 0)
    if (bar) timeline.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)

    slides.forEach((slide, index) => {
      const media = slide.querySelector<HTMLElement>('.ops__media')
      const image = slide.querySelector<HTMLElement>('img')
      const copy = slide.querySelector<HTMLElement>('.ops__copy')
      if (media) {
        gsap.fromTo(media, { clipPath: 'inset(7% 9% 7% 9%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: slide,
            containerAnimation: timeline,
            start: 'left right',
            end: 'left left',
            scrub: true,
          },
        })
      }
      if (image) {
        gsap.fromTo(image, { scale: 1.08 }, {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: slide,
            containerAnimation: timeline,
            start: 'left right',
            end: 'left left',
            scrub: true,
          },
        })
      }
      if (copy && index > 0) {
        gsap.fromTo(copy, { y: 28, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: slide,
            containerAnimation: timeline,
            start: 'left 78%',
            end: 'left 42%',
            scrub: true,
          },
        })
      }
    })

    return () => {
      ScrollTrigger.removeEventListener('refreshInit', onRefreshInit)
      slides.forEach((slide) => {
        slide.style.width = ''
        slide.style.flexBasis = ''
      })
      gsap.set(track, { clearProps: 'transform' })
    }
  })

  mm.add('(max-width: 1023px)', () => {
    gsap.set(track, { clearProps: 'transform' })
    slides.forEach((slide) => {
      slide.style.width = ''
      slide.style.flexBasis = ''
      const media = slide.querySelector<HTMLElement>('.ops__media')
      const copy = slide.querySelector<HTMLElement>('.ops__copy')
      if (media) {
        gsap.from(media, {
          clipPath: 'inset(8% 8% 8% 8%)',
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: slide, start: 'top 84%' },
        })
      }
      if (copy) {
        gsap.from(copy, {
          y: 22,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.06,
          scrollTrigger: { trigger: slide, start: 'top 80%' },
        })
      }
    })
  })

  return mm
}
