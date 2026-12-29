import {icon} from './icons.js'

const root = document.documentElement
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const ease = getComputedStyle(root).getPropertyValue('--ease-out-expo').trim()
const running = new Set()
function animate(element,frames,options) {
  if (reduce.matches) return
  const effect = element.animate(frames,{easing:ease,...options})
  running.add(effect)
  effect.finished.catch(()=>{}).finally(()=>running.delete(effect))
  return effect
}
reduce.addEventListener('change',()=>{
  if (reduce.matches) for (const effect of running) effect.cancel()
})

let entries = []
export function arrive(stage) {
  for (const effect of entries) effect?.cancel()
  entries = []
  if (reduce.matches || document.activeElement?.id === 'query') return
  const nodes = stage.querySelectorAll('.hero,.card,.back,.description,.side-panels>.panel,.guide>div,.empty')
  entries = [...nodes].map((node,index)=>animate(node,
    [{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],
    {duration:280,delay:Math.min(index*20,140),fill:'backwards'}))
}

// Each marker stays mounted while the active control changes. Only its transform interpolates.
export function follow(group) {
  const active = group.querySelector('button.active, button[aria-selected="true"]')
  let marker = group.querySelector(':scope > .selection-marker')
  if (!active) {
    if (marker) {
      marker.style.opacity = '0'
      marker.style.width = '0px'
      // Keep compact row metrics in sync so a short viewport reflows the inactive rail too.
      marker.style.height = (group.querySelector('button')?.offsetHeight || 0)+'px'
    }
    return
  }
  const x = active.offsetLeft, y = active.offsetTop
  const width = active.offsetWidth, height = active.offsetHeight
  if (!marker) {
    marker = document.createElement('span')
    marker.className = 'selection-marker'
    marker.setAttribute('aria-hidden','true')
    group.prepend(marker)
  }
  Object.assign(marker.style,{width:width+'px',height:height+'px',opacity:'1',
    transform:`translate(${x}px,${y}px)`})
}
const markerObserver = new ResizeObserver(records=>{
  for (const {target} of records) follow(target)
})
let groups = []
export function trackSelections() {
  const next = [...document.querySelectorAll('.rail nav,.tabs')]
  for (const group of groups) if (!next.includes(group)) markerObserver.unobserve(group)
  for (const group of next) {
    if (!groups.includes(group)) markerObserver.observe(group)
    follow(group)
  }
  groups = next
}

const imageReady = new WeakMap()
function decoded(image) {
  if (!imageReady.has(image)) imageReady.set(image,image.decode().then(()=>true,()=>false))
  return imageReady.get(image)
}
export function prepareCovers(theme,initial=false) {
  for (const print of document.querySelectorAll('.print')) {
    if (initial) {
      print.dataset.cover = theme
      for (const image of print.querySelectorAll('img')) decoded(image)
    }
    const target = print.querySelectorAll('.'+theme+' img')
    Promise.all([...target].map(decoded)).then(ready=>{
      if (ready.every(Boolean) && root.dataset.theme === theme && print.isConnected) print.dataset.cover = theme
    })
  }
}

let folded = root.classList.contains('mini')
let foldTimer
export function toggleRail(button) {
  folded = !folded
  clearTimeout(foldTimer)
  button.title = folded?'展开侧边快捷栏':'收起侧边快捷栏'
  button.setAttribute('aria-label',button.title)
  button.setAttribute('aria-expanded',String(!folded))
  const commit = ()=>{
    const main = document.querySelector('main')
    const oldX = main.getBoundingClientRect().x
    main.getAnimations().filter(a=>a.id==='rail-shift').forEach(a=>a.cancel())
    root.classList.toggle('mini',folded)
    const delta = oldX-main.getBoundingClientRect().x
    if (delta) {
      animate(main,[{transform:`translateX(${delta}px)`},{transform:'none'}],{duration:260,id:'rail-shift'})
    }
    root.classList.remove('rail-fading')
    trackSelections()
  }
  if (reduce.matches) return commit()
  if (folded && !root.classList.contains('mini')) {
    root.classList.add('rail-fading')
    foldTimer = setTimeout(commit,120)
  } else {
    commit()
    if (!folded) for (const label of document.querySelectorAll('aside .brand span,.rail h2,.row span:not(.avatar),.row em,footer a span')) {
      animate(label,[{opacity:0},{opacity:1}],{duration:180})
    }
  }
}

const copied = new WeakMap()
export function confirmCopy(button) {
  if (!button?.isConnected) return
  let record = copied.get(button)
  if (!record) {
    const original = [...button.childNodes]
    const slot = document.createElement('span')
    slot.className = 'copy-icon'
    slot.innerHTML = icon('yes',16)
    if (original[0] instanceof SVGElement) slot.prepend(original[0])
    button.replaceChildren(slot,'已复制')
    record = {original}
    copied.set(button,record)
    animate(slot.lastElementChild,[{opacity:0,transform:'scale(.84)'},{opacity:1,transform:'none'}],{duration:180})
    if (slot.childElementCount>1) animate(slot.firstElementChild,[{opacity:1},{opacity:0}],{duration:120})
  }
  clearTimeout(record.timer)
  record.timer = setTimeout(()=>{
    button.replaceChildren(...record.original)
    const symbol = button.querySelector('svg')
    if (symbol) animate(symbol,[{opacity:0},{opacity:1}],{duration:180})
    copied.delete(button)
  },1650)
}
