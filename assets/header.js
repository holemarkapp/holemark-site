(() => {
  const bar = document.querySelector('body > header')
  const root = document.documentElement
  const menu = bar.querySelector('details')
  const layout = bar.querySelector('.header-layout') || bar
  let compact = false

  function update() {
    const next = window.scrollY > 24
    if (next === compact) return
    compact = next
    bar.classList.toggle('compact', compact)
  }

  function measure() {
    const height = bar.offsetHeight
    const items = Array.from(layout.children).filter(item => item.offsetHeight)
    // Trim only spare vertical space. Wrapped rows and short screens keep their targets.
    const room = Math.min(...items.map(item => Math.min(
      item.offsetTop, height - item.offsetTop - item.offsetHeight
    )))
    const trim = Math.max(0, Math.min(height >= 76 ? 18 : 10, 2 * (room - 4)))
    root.style.setProperty('--bar-height', height + 'px')
    bar.style.setProperty('--trim', trim + 'px')
  }

  measure()
  update()
  root.classList.add('measured')
  new ResizeObserver(measure).observe(bar)
  window.addEventListener('scroll', update, {passive:true})
  window.addEventListener('resize', measure)
  if (menu) matchMedia('(max-width:1000px)').addEventListener('change', () => { menu.open = false })
})()
