// Phone menu: the "Menu" button opens and closes the page links.
const header = document.querySelector('.site-header')
const toggle = header?.querySelector('.nav-toggle')

if (header && toggle) {
  toggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('nav-open')
    toggle.setAttribute('aria-expanded', String(isOpen))
  })
}

const themeToggle = document.querySelector('.theme-toggle')

if (themeToggle) {
  const syncThemeToggle = () => {
    const dark = document.documentElement.dataset.theme !== 'light'
    themeToggle.setAttribute('aria-checked', String(dark))
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode')
  }

  syncThemeToggle()
  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('flowfreight-theme', next)
    } catch {
      /* The page still switches for this visit. */
    }
    syncThemeToggle()
  })
}

// Entrance motion only. Sections stay visible if motion is reduced, if
// IntersectionObserver is missing, or if the observer never fires.
const revealSections = document.querySelectorAll('main > section:not(.hero)')
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (revealSections.length && 'IntersectionObserver' in window && !reduceMotion) {
  revealSections.forEach((section) => {
    section.classList.add('reveal-on-scroll')
    const rect = section.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      section.classList.add('is-visible')
    }
  })

  document.documentElement.classList.add('js-reveal')

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    })
  })

  revealSections.forEach((section) => observer.observe(section))

  window.setTimeout(() => {
    revealSections.forEach((section) => section.classList.add('is-visible'))
  }, 1200)
}
