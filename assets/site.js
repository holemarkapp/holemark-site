const menu = document.querySelector('.links details')
document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false
    menu.querySelector('summary').focus()
  }
})

const group = document.querySelector('#switch')
const buttons = [...group.querySelectorAll('button')]
const statusLine = document.querySelector('#status')
const foldedCopy = statusLine.textContent
const enlargement = document.querySelector('#open details')
const pan = enlargement.querySelector('.pan')

function showView(selected) {
  enlargement.open = false
  for (const button of buttons) {
    const active = button === selected
    button.setAttribute('aria-pressed', String(active))
    document.getElementById(button.getAttribute('aria-controls')).inert = !active
  }
  statusLine.textContent = selected === buttons[0]
    ? foldedCopy
    : 'See who’s ahead and where the round turned, hole by hole.'
}

for (const button of buttons) button.onclick = () => showView(button)
group.onkeydown = event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
  event.preventDefault()
  const button = buttons[event.key === 'ArrowRight' ? 1 : 0]
  button.focus()
  showView(button)
}
enlargement.ontoggle = () => {
  if (enlargement.open) pan.scrollLeft = pan.scrollWidth - pan.clientWidth
}
showView(buttons[0])
group.hidden = statusLine.hidden = false
document.body.classList.add('enhanced')

menu.addEventListener('focusout', event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false
})
menu.addEventListener('click', event => {
  const link = event.target.closest('a')
  if (!link) return
  menu.open = false
  document.querySelector(link.hash).focus({preventScroll: true})
})
pan.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    enlargement.open = false
    enlargement.querySelector('summary').focus()
  }
})
