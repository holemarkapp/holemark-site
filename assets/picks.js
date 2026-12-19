const byId = id => document.getElementById(id)

function pickTheme(button, name) {
  const art = byId('panorama')
  art.src = button.querySelector('img').src.replace('-small.webp', '.webp')
  art.alt = name + ' theme artwork'
  const link = byId('zoomcard')
  const card = link.querySelector('img')
  link.href = 'assets/back-nine/' + name.toLowerCase().replaceAll(' ', '-') + '.png'
  card.src = link.href
  card.alt = name + ' Back 9 on unfolded iPhone Duo, Coral Turn through hole 14'
  byId('themeNote').textContent = name + ' scorecard · Select the card to enlarge'
}

for (const button of document.querySelectorAll('button[data-type]')) {
  button.disabled = false
  button.onclick = () => {
    const type = button.dataset.type
    const name = button.textContent.trim()
    for (const peer of document.querySelectorAll('button[data-type="' + type + '"]')) {
      peer.setAttribute('aria-pressed', String(peer === button))
    }
    if (type === 'theme') {
      pickTheme(button, name)
    } else if (type === 'print') {
      const theme = button.dataset.theme
      byId('zoomprint').href = 'assets/' + name + '.png'
      byId('zoomprint').textContent = 'Enlarge ' + name + ' · ' + theme + ' ↗'
    } else {
      document.querySelector('.largeicon img').src = button.querySelector('img').src
      const edition = button.closest('.designers') ? 'Designer Edition' : 'Core Collection'
      byId('iconName').textContent = name + ' · ' + edition
    }
  }
}
