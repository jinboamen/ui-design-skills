import {parseDocument} from 'yaml'
import {readFileSync} from 'node:fs'

const editorial = JSON.parse(readFileSync(new URL('editorial.json',import.meta.url),'utf8'))
export const order = Object.keys(editorial)
export const categories = ['全部','UI 与网页设计','运营活动页','图标与视觉资产','交付与走查验收','工具与文件处理']

export function classify(value) {
  if (categories.slice(1).includes(value)) return value
  if (/验收|走查|还原|delivery|review/i.test(value)) return categories[4]
  if (/活动页|activity|campaign/i.test(value)) return categories[2]
  if (/图标|头像|品牌|icon|mascot|avatar|视觉资产/i.test(value)) return categories[3]
  if (/网页|web|figma|界面|弹窗|\bui\b/i.test(value)) return categories[1]
  return categories[5]
}

function parseYaml(input,warn) {
  try {
    if (input.length > 65536) throw Error()
    const doc = parseDocument(input,{schema:'core',logLevel:'silent',merge:false})
    if (doc.errors.length || doc.warnings.length) throw Error()
    const data = doc.toJS({maxAliasCount:0})
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw Error()
    return data
  } catch {
    warn('YAML 格式异常，使用其他可用字段')
    return {}
  }
}

const clean = value => typeof value === 'string' &&
  !/设计组|内部|同事|分支|[A-Z]:[\\/]Users|\/(?:Users|home)\/|[\u202a-\u202e\u2066-\u2069]/i.test(value)
  ? value.replace(/[\x00-\x20]+/g,' ').trim().slice(0,1200) : ''
const first = (...values) => values.map(clean).find(Boolean) || ''

function section(body,names) {
  const pattern = new RegExp('^#{2,4}\\s+(?:'+names+')\\s*\\n([\\s\\S]*?)(?=\\n#|$)','im')
  // Match one paragraph (or a short fenced example) without interpreting Markdown as HTML.
  const index = body.search(pattern)
  if (index === -1) return ''
  return body.slice(index).split('\n').slice(1).join('\n').trim().split(/\n(?:#|\s*\n)/)[0]
    .replace(/^```[a-z]*\n|\n```$/gi,'').replace(/^\s*[-*] /gm,'')
}

export function skillDocument(files) {
  const text = files.get('SKILL.md').data.toString('utf8').replace(/^\uFEFF/,'')
  const match = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m.exec(text)
  return match?.index === 0
    ? {yaml:match[1],body:text.slice(match[0].length)}
    : {yaml:null,body:text}
}

export function metadata({slug,release},files,warn) {
  const note = message => warn(`${slug} · ${message}`)
  const document = skillDocument(files)
  const front = document.yaml === null ? {} : parseYaml(document.yaml,note)
  if (document.yaml === null) note('缺少有效 frontmatter')
  const body = document.body.replace(/\r\n/g,'\n')
  const agent = files.get('agents/openai.yaml')
  const ui = agent ? parseYaml(agent.data.toString('utf8'),note).interface || {} : {}
  const mapped = Object.hasOwn(editorial,slug) ? editorial[slug] : {}
  const heading = body.match(/^#\s+(.+)$/m)?.[1]
  const title = first(front.title,front.display_name,mapped.title,ui.display_name,heading,front.name,slug)
  const desc = first(mapped.desc,front.description,ui.short_description,section(body,'简介|概述|Overview|目标'),
    body.split(/\n\s*\n/).find(s => s.trim() && !s.trim().startsWith('#')),title)
  if (!clean(front.description)) note('缺少有效描述，使用正文或展示信息')
  if (!clean(front.name)) note('缺少名称，使用标题或目录名')
  const rawVersion = first(front.version,front.metadata?.version,release)
  const version = /^v?\d+(?:\.\d+){0,3}(?:[-+][\w.-]+)?$/.test(rawVersion) ? 'v'+rawVersion.replace(/^v/,'') : ''
  if (!version) note('未提供有效版本，隐藏版本号')
  const category = classify(first(front.category,mapped.category,section(body,'分类|Category'),title+' '+desc))
  const input = first(front.input,mapped.input,section(body,'输入|Inputs?'))
  const output = first(front.output,mapped.output,section(body,'输出|Outputs?'))
  const scenario = first(front.scenario,section(body,'适用场景|场景|Use cases?'),mapped.scenario,desc)
  const deps = first(Array.isArray(front.dependencies)?front.dependencies.map(clean).join('、'):front.dependencies,
    front.deps,section(body,'依赖(?:工具|环境)?|Dependencies|Requirements'),mapped.deps)
  const example = first(front.promptExample,front.example,section(body,'示例口令|调用口令示例|Example prompt'),
    mapped.promptExample,ui.default_prompt)
  if (!input || !output || !deps || !example) note('部分详情缺失，省略空字段或使用通用口令')
  return {title,category,desc,scenario,input,output,deps,
    promptExample:example || '请使用 $'+slug+'，先告诉我需要准备哪些资料。',
    tip:first(front.tip,section(body,'小贴士|Tips?'),mapped.tip),
    release:version,brief:first(mapped.brief,desc)}
}
