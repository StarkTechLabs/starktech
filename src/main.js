
const registerScrollControl = () => {
  const parallax = document.querySelector('.parallax-container')
  const indicator = document.querySelector('.scroll-indicator')
  if (!parallax || !indicator) return

  parallax.addEventListener('scroll', () => {
    indicator.style.display = parallax.scrollTop > 75 ? 'none' : ''
  })
}

const registerCopyEmail = () => {
  const btn = document.querySelector('.copy-email-button')
  if (!btn) return

  const label = btn.querySelector('.copy-label')
  const originalText = label ? label.textContent : 'Copy'

  btn.addEventListener('click', async () => {
    const email = btn.dataset.email || ''
    if (!email) return

    try {
      await navigator.clipboard.writeText(email)
    } catch (_err) {
      const ta = document.createElement('textarea')
      ta.value = email
      ta.setAttribute('readonly', '')
      ta.style.position = 'absolute'
      ta.style.left = '-9999px'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }

    btn.classList.add('copied')
    if (label) label.textContent = 'Copied!'
    btn.setAttribute('title', 'Copied!')
    btn.setAttribute('aria-label', 'Email address copied')

    window.setTimeout(() => {
      btn.classList.remove('copied')
      if (label) label.textContent = originalText
      btn.setAttribute('title', 'Copy email address')
      btn.setAttribute('aria-label', 'Copy email address')
    }, 2000)
  })
}

registerScrollControl()
registerCopyEmail()

// window.addEventListener('resize', () => {
//   const parallax = document.querySelector('.parallax-container')
//   parallax.removeEventListener('scroll')
//   registerScrollControl()
//   registerSectionScrollFade()
// })
