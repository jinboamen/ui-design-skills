import {brand,icon,glyphs,sun,moon} from './icons.js'
import {avatar,home,detail,installation,instruction,cli} from './views.js'
import {avatarFailed} from './avatars.js'
import {arrive,confirmCopy,follow,prepareCovers,toggleRail,trackSelections} from './motion.js'

const $ = selector => document.querySelector(selector)
const root = document.documentElement
const query = $('#query')
const stage = $('#stage')
const repo = $('#github').href
const state = {cat:0,login:'',query:''}
const isPhone = navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod|Mobile|IEMobile|Opera Mini|webOS|BlackBerry/i.test(navigator.userAgent) ||
  (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1)
const wide = matchMedia('(min-width: 960px)')
let catalog, loading, current, authors, toastTimer
let homeTop = 0
const docCache = new Map()
history.scrollRestoration = 'manual'

// Image errors do not bubble. Capture them before rendering any of the three views.
document.addEventListener('error',({target})=>{
  if (target.matches?.('.avatar > img[data-login]')) avatarFailed(target)
},true)

$('#mobile').innerHTML = `<div class="mobile-head"><div class="brand">${brand}</div><button class="mode" data-mode></button></div>
  <div class="mobile-content">
    <div class="monitor">${icon('monitor',38)}</div>
    <h1>请使用 PC 电脑打开</h1>
    <p><span>UI Design Skills 仅支持在电脑端浏览、</span><span>复制安装指令及下载 Skill 压缩包，</span><span>请在 PC 浏览器中访问当前网址。</span></p>
    <button class="btn primary" data-share>${icon('copy')}复制当前页面链接</button>
    <a class="btn" href="${repo}" target="_blank" rel="noopener noreferrer">在 GitHub 查看源仓库 ${icon('ne',16)}</a>
  </div>`
$('.brandbar .brand').innerHTML = brand
$('#fold').innerHTML = icon('fold',17)
$('#mag').innerHTML = icon('search',20)
$('#help').innerHTML = icon('guide')+'<span>安装与使用指南</span>'
$('#github').innerHTML = icon('github')+'<span>GitHub 源仓库</span>'+icon('ne',16)
$('.how').innerHTML = icon('ask',17)+'怎么装？'

function mode(theme) {
  root.dataset.theme = theme
  prepareCovers(theme)
  const light = theme==='light'
  for (const button of document.querySelectorAll('[data-mode]')) {
    button.title = light?'切换至深色模式':'切换至浅色模式'
    button.setAttribute('aria-label',button.title)
    button.setAttribute('aria-pressed',String(light))
    if (!button.firstElementChild) button.innerHTML = `<span class="knob"></span><span class="night">${moon}</span><span class="day">${sun}</span>`
  }
}
mode(root.dataset.theme)

async function copy(text,label,button) {
  let success = false
  try {
    await navigator.clipboard.writeText(text)
    success = true
  } catch {
    const tmp = document.createElement('textarea')
    tmp.className = 'copy-buffer'
    tmp.value = text
    document.body.append(tmp)
    tmp.select()
    try { success = document.execCommand('copy') } catch {}
    tmp.remove()
    button.focus({preventScroll:true})
  }
  if (success) confirmCopy(button)
  $('#toast').textContent = success?`已复制「${label}」`:'复制失败，请允许浏览器访问剪贴板后重试'
  $('#toast').classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(()=>$('#toast').classList.remove('show'),2300)
}

function navigation(guide) {
  const {categories,skills} = catalog
  if (!$('#categories').childElementCount) $('#categories').innerHTML = categories.map((name,i)=>{
    const n = i?skills.filter(s=>s.category===name).length:skills.length
    return `<button class="row" data-cat="${i}" title="${name} (${n})">${icon(glyphs[i])}<span>${name}</span><em>${n}</em></button>`
  }).join('')
  if (!$('#authors').childElementCount) $('#authors').innerHTML = [...authors].map(([login,n])=>{
    return `<button class="row" data-author="${login}" title="@${login} (${n})">${avatar(login)}<span>@${login}</span><em>${n}</em></button>`
  }).join('')
  for (const button of document.querySelectorAll('.rail .row')) {
    const {cat,author} = button.dataset
    const active = !guide && (cat !== undefined
      ? (current ? current.category===categories[cat] : state.cat===Number(cat))
      : !current && state.login===author)
    button.classList.toggle('active',active)
    button.setAttribute('aria-pressed',String(active))
  }
  $('#help').classList.toggle('active',guide)
}

function render(restore=false) {
  if (!catalog || root.classList.contains('gated')) return
  const route = location.hash || '#/'
  const guide = route==='#/guide'
  const listing = route==='#/'
  if (listing && restore && history.state?.list) {
    const {filters,top} = history.state.list
    Object.assign(state,filters)
    query.value = state.query
    homeTop = top
  }
  const previousSkill = current
  const focusInside = stage.contains(document.activeElement)
  current = catalog.skills.find(s=>route==='#/skill/'+s.slug)
  navigation(guide)
  document.title = listing?'UI Design Skills':(guide?'安装与使用指南':current?.title || '未找到 Skill')+' · UI Design Skills'
  const back = '<a class="back" href="/#/">'+icon('back')+'返回列表</a>'
  if (listing) stage.innerHTML = home(catalog,state)
  else if (guide) stage.innerHTML = back+$('#guide').innerHTML
  else if (current) {
    stage.innerHTML = back+detail(current,catalog.categories)
    showDocument(current,current.hasReadme?'readme':'skill')
  }
  else stage.innerHTML = back+'<div class="empty">未找到这个 Skill</div>'
  if (focusInside) {
    const destination = listing && previousSkill && stage.querySelector(`a.target[href="/#/skill/${previousSkill.slug}"]`)
    const focus = destination || stage.querySelector('h1,h2,.back') || query
    if (focus.matches('h1,h2')) focus.tabIndex = -1
    focus.focus({preventScroll:true})
  }
  scrollTo(0,listing && restore?homeTop:0)
  trackSelections()
  prepareCovers(root.dataset.theme,true)
  arrive(stage)
}
function reset() {
  state.query = query.value = state.login = ''
  state.cat = 0
}
function showList() {
  homeTop = 0
  if (!location.hash || location.hash==='#/') {
    if (history.state?.list) history.replaceState(null,'')
    render()
  }
  else location.hash = '#/'
}
async function showDocument(skill,key) {
  const panel = $('#document-body')
  panel.dataset.doc = key
  panel.setAttribute('aria-busy','true')
  try {
    if (!docCache.has(skill.slug)) docCache.set(skill.slug,fetch(skill.docPath).then(response=>{
      if (!response.ok) throw Error()
      return response.json()
    }).catch(error=>{ docCache.delete(skill.slug); throw error }))
    const docs = await docCache.get(skill.slug)
    if (panel.isConnected && panel.dataset.doc===key) panel.innerHTML = docs[key].html
  } catch {
    if (panel.isConnected && panel.dataset.doc===key) panel.textContent = '文档加载失败，请刷新页面重试。'
  } finally {
    if (panel.dataset.doc===key) panel.removeAttribute('aria-busy')
  }
}
function selectTab(button) {
  const group = button.closest('[role="tablist"]')
  for (const tab of group.querySelectorAll('[role="tab"]')) {
    tab.setAttribute('aria-selected',String(tab===button))
    tab.tabIndex = tab===button?0:-1
  }
  follow(group)
  if (button.dataset.doc) {
    $('#document-body').setAttribute('aria-labelledby',button.id)
    showDocument(current,button.dataset.doc)
  } else {
    $('#install').setAttribute('aria-labelledby',button.id)
    $('#install').innerHTML = installation(current,button.dataset.tab)
  }
}
query.addEventListener('input',()=>{
  state.query = query.value
  showList()
})
document.addEventListener('click',event=>{
  const link = event.target.closest('a')
  if (link) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.hasAttribute('download')) return
    if (link.matches('.brand')) {
      event.preventDefault()
      reset()
      showList()
    } else if ((!location.hash || location.hash==='#/') && link.hash) {
      homeTop = scrollY
      history.replaceState({list:{filters:state,top:homeTop}},'')
    }
    return
  }
  const button = event.target.closest('button')
  if (!button) return
  const d = button.dataset
  if ('mode' in d) {
    mode(root.dataset.theme==='dark'?'light':'dark')
    try { localStorage.setItem('ui-design-skills.theme',root.dataset.theme) } catch {}
  }
  if ('share' in d) copy(location.href,'当前页面链接',button)
  if (button.id==='fold') toggleRail(button)
  if ('cat' in d) { state.cat = Number(d.cat); showList() }
  if ('author' in d) { state.login = state.login===d.author?'':d.author; showList() }
  if ('only' in d) { reset(); state.login = d.only; showList() }
  if ('reset' in d) { reset(); showList() }
  if ('clear' in d) { state.query = query.value = ''; showList() }
  if ('inst' in d) copy(instruction(catalog.skills.find(s=>s.slug===d.inst)),'安装指令',button)
  if ('example' in d) copy(current.promptExample,'调用口令',button)
  if ('cli' in d) copy(cli(current),'CLI 命令',button)
  if ('tab' in d || 'doc' in d) selectTab(button)
})
document.addEventListener('keydown',event=>{
  if (event.key==='/' && document.activeElement!==query && !event.ctrlKey && !event.metaKey &&
      !event.altKey && !root.classList.contains('gated')) {
    event.preventDefault()
    query.focus()
    query.select()
  }
  if (event.target.matches('[role="tab"]') && ['ArrowLeft','ArrowRight'].includes(event.key)) {
    event.preventDefault()
    const buttons = [...event.target.closest('[role="tablist"]').querySelectorAll('button')]
    const next = (buttons.indexOf(event.target)+(event.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length
    buttons[next].focus()
    selectTab(buttons[next])
  }
})
async function gate() {
  const gated = isPhone || !wide.matches
  root.classList.toggle('gated',gated)
  root.classList.add('ready')
  if (gated) return
  try {
    loading ??= fetch('/catalog.json').then(response=>{
      if (!response.ok) throw Error()
      return response.json()
    })
    catalog = await loading
    authors = new Map()
    for (const s of catalog.skills) {
      for (const login of s.contributors) authors.set(login,(authors.get(login)||0)+1)
    }
    render()
  } catch {
    loading = null
    stage.innerHTML = '<div class="empty">技能列表加载失败，请刷新页面重试。</div>'
  }
}
wide.addEventListener('change',gate)
addEventListener('hashchange',()=>render(true))
gate()
