import {icon,glyphs} from './icons.js'
import {localAvatar} from './avatars.js'

const entities = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}
export const escape = text => String(text).replace(/[&<>"']/g,c=>entities[c])
const ext = 'target="_blank" rel="noopener noreferrer"'
export function avatar(login) {
  return `<span class="avatar" aria-hidden="true"><img src="${escape(localAvatar(login))}" data-login="${escape(login)}" alt="" draggable="false" referrerpolicy="no-referrer"></span>`
}

const category = (s,categories) =>
  `<span class="tag">${icon(glyphs[categories.indexOf(s.category)],13)}${escape(s.category)}</span>`
const version = s => s.release ? `<span class="ver">${escape(s.release)}</span>` : ''
function cover(s,categories,large=false) {
  const images = ['light','dark'].map(mode => {
    if (!s.covers[mode]) return `<div class="plate fallback ${mode}">${icon(glyphs[categories.indexOf(s.category)],72)}</div>`
    const src = escape(s.covers[mode])
    const edge = `<img src="${src}" alt="" decoding="async" draggable="false">`
    return `<div class="plate ${mode}">
      <span class="edge left">${edge}</span>
      <span class="edge right">${edge}</span>
      <img class="scene" src="${src}" alt="" decoding="async" draggable="false">
    </div>`
  })
  return `<div class="art${large?' large':''}"><div class="print" data-skill="${s.slug}" aria-hidden="true">${images.join('')}</div>
    ${large?'':category(s,categories)}</div>`
}
const zipButton = (s,primary=false) => `<a class="btn${primary?' primary':''}" download="${s.slug}.zip"
  href="${escape(s.download)}">${icon('save',16)}下载 ZIP</a>`
const installButton = (s,label='复制安装指令') => `<button class="btn primary" data-inst="${s.slug}">${icon('copy',16)}${label}</button>`

function card(s,categories) {
  const login = s.contributors[0]
  return `<article class="card">
    <a class="target" href="/#/skill/${s.slug}" aria-label="${escape(s.title)}">
      ${cover(s,categories)}
      <div class="summary">
        <h3>${escape(s.title)}</h3>
        <div class="identity"><code>$${s.slug}</code>${version(s)}</div>
        <p title="${escape(s.brief)}">${escape(s.brief)}</p>
      </div>
    </a>
    <div class="by">
      ${login?`<button data-author="${login}" title="${s.contributors.map(l=>'@'+l).join('、')}">${avatar(login)}<span>@${login}${s.contributors.length>1?' +'+(s.contributors.length-1):''}</span></button>`:'<span></span>'}
      <time>${s.updatedAt}</time>
    </div>
    <div class="actions">${installButton(s)}${zipButton(s)}</div>
  </article>`
}

export function home({skills,categories},{cat,login,query}) {
  const q = query.trim().toLowerCase()
  const list = skills.filter(s => (!cat || categories[cat] === s.category) &&
    (!login || s.contributors.includes(login)) &&
    [s.title,'$'+s.slug,s.desc,s.brief,s.category,s.scenario,s.input,s.output,...s.contributors.map(l=>'@'+l)]
      .some(field=>field.toLowerCase().includes(q)))
  return `<section class="hero">
    <div><h1>${cat?categories[cat]:'全部设计 Skill'}</h1><p>共收录 ${skills.length} 个开源设计 Skill<span class="sep">·</span>复制安装指令发给 AI 即可安装，或直接下载 ZIP</p></div>
    ${cat||login||query?`<div class="chips">
      ${login?`<button data-author="${login}">贡献者 @${login}${icon('close',14)}</button>`:''}
      ${query?`<button data-clear><span>搜索 “${escape(query)}”</span>${icon('close',14)}</button>`:''}
      <button data-reset>重置筛选</button>
    </div>`:''}
  </section>
  <section class="grid">${list.map(s=>card(s,categories)).join('')||'<div class="empty">没有匹配的 Skill，试试清空搜索词或从左侧切换分类。</div>'}</section>`
}

function fileTree(s) {
  const root = new Map()
  for (const path of s.files) {
    let dir = root
    const parts = path.split('/')
    for (const name of parts.slice(0,-1)) {
      if (!dir.has(name)) dir.set(name,new Map())
      dir = dir.get(name)
    }
    dir.set(parts.at(-1),path)
  }
  function render(dir) {
    return `<ul>${[...dir].map(([name,item])=>{
      if (item instanceof Map) return `<li><details open><summary>${icon('folder',15)}${escape(name)}/</summary>${render(item)}</details></li>`
      const label = icon('file',14)+'<span>'+escape(name)+'</span>'
      const href = s.source && s.source.replace('/tree/','/blob/')+'/'+item.split('/').map(encodeURIComponent).join('/')
      return `<li class="file">${href?`<a href="${escape(href)}" ${ext}>${label}</a>`:label}</li>`
    }).join('')}</ul>`
  }
  return `<div class="tree">${render(root)}</div>`
}

export function instruction(s) {
  const url = s.source || new URL(s.download,location.href).href
  return `请帮我下载并安装「${s.title}」（$${s.slug}）这个 Skill。请从 ${url} 获取完整的 ${s.slug} 文件夹，保留 SKILL.md 和所有附带文件，放进你所用工具的全局 skills 目录。装好后告诉我怎么使用。`
}
export const cli = s => `npx skills add ${s.source} --skill ${s.slug}`

export function installation(s,tab) {
  const copy = tab==='ai' ? `请帮我下载并安装「${escape(s.title)}」（$${s.slug}）这个 Skill，保留完整文件夹，装好后告诉我怎么使用。`
    : tab==='zip' ? `下载并解压 ${s.slug}.zip，把整个 ${s.slug}/ 文件夹放进所用 AI 工具的全局 skills 目录，开启新对话。`
    : `安装 Node.js 后，复制命令到终端运行，选择要安装到的 AI 工具。<code>${escape(cli(s))}</code>`
  const button = tab==='ai' ? installButton(s,'一键复制指令') : tab==='zip' ? zipButton(s,true)
    : `<button class="btn primary" data-cli>${icon('copy',16)}复制 CLI 命令</button>`
  return `<div class="install-copy">${copy}</div><div class="install-actions">${button}
    ${s.source?`<a class="btn" href="${escape(s.source)}" ${ext}>查看源文件 ${icon('ne',15)}</a>`:''}</div>`
}

export function detail(s,categories) {
  const notes = [['适用场景',s.scenario!==s.desc && s.scenario],['输入',s.input],['交付',s.output],['依赖环境',s.deps],['小贴士',s.tip]]
    .filter(([,value])=>value).map(([label,value])=>`<div><strong>${label}</strong><span>${escape(value)}</span></div>`).join('')
  return `<article class="columns">
    <section class="description">
      <div class="badges">${category(s,categories)}${version(s)}</div>
      <h1>${escape(s.title)} <code>$${s.slug}</code></h1>
      <p>${escape(s.desc)}</p>
      ${cover(s,categories,true)}
      <section class="documentation" aria-labelledby="document-title">
        <h2 id="document-title">完整技能介绍</h2>
        ${s.hasReadme?`<div class="tabs doc-tabs" role="tablist" aria-label="完整技能介绍">
          <button role="tab" id="doc-readme" aria-controls="document-body" aria-selected="true" data-doc="readme">详细说明</button>
          <button role="tab" id="doc-skill" aria-controls="document-body" aria-selected="false" tabindex="-1" data-doc="skill">SKILL.md 完整规则</button>
        </div>`:''}
        <div id="document-body" class="markdown" ${s.hasReadme?'role="tabpanel" aria-labelledby="doc-readme" tabindex="0"':''}></div>
      </section>
    </section>
    <div class="side-panels">
      <section class="panel"><h2>贡献者</h2>
        ${s.contributors.map(login=>`<div class="profile">${avatar(login)}<div>
          <a href="https://github.com/${login}" ${ext} title="查看 GitHub 主页">@${login} ${icon('ne',14)}</a>
          <small>更新于 ${s.updatedAt}</small></div>
          <button class="btn" data-only="${login}">TA 的全部 Skill</button></div>`).join('')||`<time>更新于 ${s.updatedAt}</time>`}
      </section>
      <section class="panel"><h2>安装方式</h2>
        <div class="tabs" role="tablist" aria-label="安装方式">
          <button role="tab" id="ai" aria-controls="install" aria-selected="true" data-tab="ai">让 AI 自动装</button>
          <button role="tab" id="zip" aria-controls="install" aria-selected="false" tabindex="-1" data-tab="zip">下载 ZIP</button>
          ${s.source?'<button role="tab" id="cli" aria-controls="install" aria-selected="false" tabindex="-1" data-tab="cli">CLI 命令</button>':''}
        </div>
        <div id="install" role="tabpanel" aria-labelledby="ai">${installation(s,'ai')}</div>
      </section>
      <section class="panel"><h2>常用调用口令示例</h2>
        <div class="example"><span>${escape(s.promptExample)}</span><button class="btn" data-example>${icon('copy',16)}复制</button></div>
      </section>
      ${notes?`<section class="panel"><h2>使用说明与依赖工具</h2><div class="notes">${notes}</div></section>`:''}
      <section class="panel"><h2>包含文件 <small>${s.files.length} 项</small></h2>${fileTree(s)}</section>
    </div>
  </article>`
}
