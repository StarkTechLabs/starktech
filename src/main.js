
const registerScrollControl = () => {
  const parallax = document.querySelector('.parallax-container')
  parallax.addEventListener('scroll', () => {
    const ele = document.querySelector('.scroll-indicator')
    if (ele && ele.style) {
      ele.style.opacity = 1 - parallax.scrollTop / 75
    }
  })
}

const registerSectionScrollFade = () => {
  const parallax = document.querySelector('.parallax-container')
  let positionTop = 0
  for (const sec of parallax.children) {
    const { positionTop: current } = Object.assign({}, { positionTop }) // copy value
    positionTop += sec.clientHeight
    // console.log('section scroll listener', sec.id)
    parallax.addEventListener('scroll', () => {
      // const offsetModify = window.innerHeight > 100 ? 100 : 150
      const offsetModify = 0 // window.innerHeight > 100 ? 50 : 100
      sec.style.opacity = 1 - (parallax.scrollTop - current + offsetModify) / (window.innerHeight * 0.1)
    })
  }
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
registerSectionScrollFade()
registerCopyEmail()

// window.addEventListener('resize', () => {
//   const parallax = document.querySelector('.parallax-container')
//   parallax.removeEventListener('scroll')
//   registerScrollControl()
//   registerSectionScrollFade()
// })
