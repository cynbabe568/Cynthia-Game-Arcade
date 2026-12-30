const heading = document.querySelector('h1')
const intro = document.querySelector('#intro')
const englishIntro = intro.textContent
const buttons = document.querySelectorAll('.language button')
const labels = [...document.querySelectorAll('[data-zh]')].map(node => [node, node.textContent])

function render(language) {
  const zh = language === 'zh'
  document.documentElement.lang = zh ? 'zh-CN' : 'en'
  heading.firstChild.textContent = zh ? 'Cynthia 的' : "Cynthia's "
  heading.querySelector('span').textContent = zh ? '游戏大厅' : 'Game Arcade'
  document.title = heading.textContent
  intro.textContent = zh ? '你好，我是 Cynthia。这些是我和 Muse、Codex 一起做的免费网页小游戏。不用下载、不用注册，点开就能玩。希望你喜欢！' : englishIntro
  for (const [node, en] of labels) node.textContent = zh ? node.dataset.zh : en
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.lang === language))
}

for (const button of buttons) button.onclick = () => {
  render(button.lang)
  try { localStorage.setItem('cynthiaArcadeLang', button.lang) } catch {}
}
try { if (localStorage.getItem('cynthiaArcadeLang') === 'zh') render('zh') } catch {}
