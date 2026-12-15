import gsap from 'gsap'

export function playAbout(root: HTMLElement) {
  const words = root.querySelectorAll('.about__in')
  const copy = root.querySelector('.about__body')
  if (words.length) {
    gsap.fromTo(words, { yPercent: 110 }, {
      yPercent: 0,
      stagger: 0.05,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: root.querySelector('.about__copy'),
        start: 'top 82%',
        toggleActions: 'play none none reverse',
      },
    })
  }
  if (copy) {
    gsap.fromTo(copy, { y: 20, autoAlpha: 0 }, {
      y: 0,
      autoAlpha: 1,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.15,
      scrollTrigger: {
        trigger: copy,
        start: 'top 86%',
        toggleActions: 'play none none reverse',
      },
    })
  }
  const packs = root.querySelector('.about__packs')
  if (packs) {
    gsap.from(packs, {
      y: 32,
      autoAlpha: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: packs, start: 'top 86%', once: true },
    })
  }
}
