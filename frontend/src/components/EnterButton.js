export function createEnterButton ({ onEnter } = {}) {
  const btn = document.createElement('button')
  btn.className = 'enter-btn'
  btn.setAttribute('aria-label', 'Enter Alumnet')
  btn.textContent = 'Enter Alumnet'
  btn.addEventListener('click', () => {
    btn.blur()
    if (typeof onEnter === 'function') onEnter()
  })
  return btn
}
