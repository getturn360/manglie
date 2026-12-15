import gsap from 'gsap'

export function playProducts(root: HTMLElement) {
  const rows = gsap.utils.toArray<HTMLElement>('.product', root)
  rows.forEach((row) => {
    gsap.from(row.querySelector('.product__figure'), {
      y: 48,
      autoAlpha: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: row, start: 'top 78%' },
    })
    gsap.from(row.querySelector('.product__copy'), {
      y: 28,
      autoAlpha: 0,
      duration: 0.9,
      delay: 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: row, start: 'top 76%' },
    })
  })
}

export function playCommitment(root: HTMLElement) {
  gsap.from('.commit__title .line__in', {
    yPercent: 110,
    stagger: 0.08,
    duration: 1,
    ease: 'power4.out',
    scrollTrigger: { trigger: root, start: 'top 70%' },
  })
  gsap.fromTo('.commit__photo img', { scale: 1.18 }, {
    scale: 1,
    ease: 'none',
    scrollTrigger: { trigger: '.commit__photo', start: 'top bottom', end: 'bottom top', scrub: true },
  })
  gsap.from('.commit__photo', {
    clipPath: 'inset(0% 0% 100% 0%)',
    duration: 1.2,
    ease: 'power3.inOut',
    scrollTrigger: { trigger: '.commit__photo', start: 'top 78%' },
  })
}

export function playWhy(root: HTMLElement) {
  const intro = root.querySelector('.why__intro')
  if (intro) {
    gsap.from(intro, {
      y: 24,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: intro, start: 'top 82%', once: true },
    })
  }
  gsap.from(root.querySelectorAll('.why__item'), {
    y: 34,
    autoAlpha: 0,
    stagger: 0.12,
    duration: 0.85,
    ease: 'power3.out',
    scrollTrigger: { trigger: root.querySelector('.why__reasons'), start: 'top 78%' },
  })
}

export function playClose(root: HTMLElement) {
  gsap.from(root.querySelectorAll('.home-contact__title, .home-contact__sub'), {
    y: 32,
    autoAlpha: 0,
    stagger: 0.12,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: { trigger: root, start: 'top 78%' },
  })
  gsap.from(root.querySelector('.enquiry-form'), {
    y: 28,
    autoAlpha: 0,
    duration: 0.9,
    delay: 0.12,
    ease: 'power3.out',
    scrollTrigger: { trigger: root, start: 'top 78%' },
  })
}

export function playContactPage(root: HTMLElement) {
  gsap.from(root.querySelectorAll('.page-hero__title, .page-hero__sub'), {
    y: 36,
    autoAlpha: 0,
    stagger: 0.12,
    duration: 0.95,
    ease: 'power3.out',
    scrollTrigger: { trigger: root.querySelector('.page-hero'), start: 'top 80%' },
  })
  gsap.from(root.querySelectorAll('.company-card'), {
    y: 32,
    autoAlpha: 0,
    stagger: 0.08,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: { trigger: root.querySelector('.company-grid'), start: 'top 82%' },
  })
  gsap.from(root.querySelectorAll('.page-visit__copy, .page-visit__form'), {
    y: 28,
    autoAlpha: 0,
    stagger: 0.1,
    duration: 0.85,
    ease: 'power3.out',
    scrollTrigger: { trigger: root.querySelector('.page-visit'), start: 'top 84%' },
  })
}

export function playFooter(root: HTMLElement) {
  gsap.from(root.querySelectorAll('.footer__top, .footer__cols > div, .footer__base'), {
    y: 20,
    autoAlpha: 0,
    stagger: 0.08,
    duration: 0.75,
    ease: 'power3.out',
    scrollTrigger: { trigger: root, start: 'top 90%', once: true },
  })
}

export function playAboutPage(root: HTMLElement) {
  gsap.from(root.querySelectorAll('.about-hero__logo, .about-hero .about-photo, .about-hero__title'), {
    y: 28,
    autoAlpha: 0,
    stagger: 0.12,
    duration: 0.9,
    ease: 'power3.out',
  })
  gsap.utils.toArray<HTMLElement>('.about-reveal', root).forEach((item) => {
    gsap.from(item, {
      y: 32,
      autoAlpha: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: { trigger: item, start: 'top 84%' },
    })
  })
}
