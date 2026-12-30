import {Marked} from 'marked'
import {posix} from 'node:path'
import {repo,repoName,sourcePaths} from './git.mjs'
import {skillDocument} from './metadata.mjs'
import {escape} from './public/views.js'

function destination(value,context,image=false) {
  const input = value.trim()
  if (!input || /[\\\x00-\x1f\x7f]/.test(input) || input.startsWith('//')) return null
  if (/^[a-z][\w+.-]*:/i.test(input)) {
    if (!/^https?:\/\//i.test(input)) return null
    let url
    try { url = new URL(input) } catch { return null }
    if (url.username || url.password) return null
    if (image && (url.protocol !== 'https:' || !['raw.githubusercontent.com','user-images.githubusercontent.com',
      'private-user-images.githubusercontent.com','github.com'].includes(url.hostname))) return null
    if (image && url.hostname==='github.com') {
      const blob = /^\/(\w[\w.-]*\/[\w.-]+)\/blob\/(.+)$/.exec(url.pathname)
      if (blob) return 'https://raw.githubusercontent.com/'+blob[1]+'/'+blob[2]
      if (!url.pathname.startsWith('/user-attachments/assets/')) return null
    }
    return url.href
  }
  const {origin,filename,paths} = context
  if (!origin) return null
  const [,pathname,tail] = /^([^?#]*)(.*)$/.exec(input)
  let name
  try { name = decodeURIComponent(pathname) } catch { return null }
  if (/[\\\x00-\x1f\x7f]/.test(name)) return null
  const path = posix.normalize(name.startsWith('/') ? name.slice(1) : posix.join(origin.path,name || filename)).replace(/\/$/,'')
  const type = paths.get(path)
  if (!type || (image && type !== 'blob')) return null
  const encoded = path==='.' ? '' : path.split('/').map(encodeURIComponent).join('/')
  const url = image
    ? `https://raw.githubusercontent.com/${repoName}/${origin.sha}/${encoded}`
    : `${repo}/${type}/${origin.sha}/${encoded}`
  return url + tail
}

export function renderMarkdown(markdown,context) {
  const parser = new Marked({gfm:true,renderer:{
    html({text}) { return escape(text) },
    listitem(item) {
      const check = item.task ? this.checkbox({checked:item.checked})+' ' : ''
      return '<li>'+check+this.parser.parse(item.tokens,!!item.loose)+'</li>\n'
    },
    text(token) {
      if (token.tokens) return this.parser.parseInline(token.tokens)
      // Marked may leave raw text inside HTML blocks. Never pass it through.
      return escape(token.text).replace(/&amp;((?:#\d+|#x[\da-f]+|[a-z][a-z\d]+);)/gi,'&$1')
    },
    link({tokens,href,title}) {
      const label = this.parser.parseInline(tokens)
      const url = destination(href,context)
      if (!url) return label
      return `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer"${title?' title="'+escape(title)+'"':''}>${label}</a>`
    },
    image({href,text,title}) {
      const url = destination(href,context,true)
      if (!url) {
        const link = destination(href,context)
        return link ? `<a href="${escape(link)}" target="_blank" rel="noopener noreferrer">${escape(text || href)}</a>` : escape(text)
      }
      return `<img src="${escape(url)}" alt="${escape(text)}" loading="lazy" decoding="async" referrerpolicy="no-referrer"${title?' title="'+escape(title)+'"':''}>`
    }
  }})
  return parser.parse(markdown)
}

export function documents(item,files) {
  const {origin} = item
  const paths = origin ? sourcePaths(origin.sha) : new Map()
  const make = (filename,markdown) => ({
    markdown,html:renderMarkdown(markdown,{filename,origin,paths})
  })
  const docs = {skill:make('SKILL.md',skillDocument(files).body)}
  if (files.has('README.md')) {
    // Update install examples and release links for the site only. ZIPs keep the Git blobs.
    const readme = files.get('README.md').data.toString('utf8')
    docs.readme = make('README.md',readme.replace(/\bjinboamen\/ui-design-skills(?![\w.-])/g,repoName))
  }
  return docs
}
