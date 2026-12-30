import {execFileSync} from 'node:child_process'

function git(...args) {
  return execFileSync('git', ['--no-replace-objects', '--literal-pathspecs', ...args], {
    encoding: 'utf8', maxBuffer: 64 * 1024 ** 2, windowsHide: true,
    stdio: ['pipe','pipe','pipe']
  }).trimEnd()
}

export const repoName = 'ui-design-skills/ui-design-skills.github.io'
export const repo = 'https://github.com/'+repoName
const pathIndexes = new Map()
export function sourcePaths(sha) {
  if (!pathIndexes.has(sha)) {
    const paths = new Map([['.','tree']])
    for (const entry of git('ls-tree','-r','-t','-z',sha).split('\0').filter(Boolean)) {
      const tab = entry.indexOf('\t')
      const [mode,type] = entry.slice(0,tab).split(' ')
      if (type === 'tree' || ['100644','100755'].includes(mode)) paths.set(entry.slice(tab+1),type)
    }
    pathIndexes.set(sha,paths)
  }
  return pathIndexes.get(sha)
}
export const slugOK = /^(?!.*--)[a-z0-9]+(?:-[a-z0-9]+)*$/
export const loginOK = /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i
const noreply = /^(?:\d+\+)?([a-z\d-]+)@users\.noreply\.github\.com$/i

// The oldest change to this directory owns the credit, even after translations.
// Do not attribute an unknown creator's work to a later, recognizable maintainer.
function originalAuthor(history, known) {
  const [, , name, email] = history.at(-1)
  const login = known.get((noreply.exec(email)?.[1] ?? name).toLowerCase())
  return login ? [login] : []
}

function branches() {
  const raw = git('for-each-ref','--format=%(refname)%09%(objectname)%09%(symref)','refs/heads','refs/remotes')
  const refs = raw.split('\n').map(line => line.split('\t'))
  const head = refs.find(([ref]) => ref === 'refs/remotes/origin/HEAD')?.[2]
  const main = process.env.DEFAULT_BRANCH || head?.slice('refs/remotes/origin/'.length) ||
    git('symbolic-ref','--short','HEAD')
  const rows = []
  for (const [ref,sha,symbolic] of refs) {
    const [,remote,branch] = /^refs\/(?:remotes\/([^/]+)|heads)\/(.+)$/.exec(ref) || []
    if (!branch || symbolic || branch === 'gh-pages') continue
    rows.push({sha,branch,remote,primary:branch === main && (!remote || remote === 'origin')})
  }
  return {main,rows}
}

export function selectWinner(candidates) {
  const sorted = candidates.toSorted((a,b) =>
    b.time - a.time || Number(b.primary) - Number(a.primary) ||
    Number(b.remote === 'origin') - Number(a.remote === 'origin') ||
    Number(b.path.startsWith('skills/')) - Number(a.path.startsWith('skills/')) ||
    a.branch.localeCompare(b.branch,'en'))
  const winner = sorted[0]
  // A local branch can share all of a Skill's bytes with the published source.
  const origin = sorted.find(c => c.remote === 'origin' && c.tree === winner.tree)
  return {...winner, origin}
}

export function discover(warn) {
  if (git('rev-parse','--is-shallow-repository') !== 'false') throw Error('需完整 Git 历史')
  const {main,rows} = branches()
  const known = new Map()
  for (const email of git('log','--all','--format=%ae').split('\n')) {
    const account = noreply.exec(email)?.[1]
    if (account && loginOK.test(account)) known.set(account.toLowerCase(),account)
  }
  const groups = new Map()
  const snapshots = new Map()
  for (const row of rows) {
    if (!snapshots.has(row.sha)) {
      const tree = new Map()
      const entries = git('ls-tree','-r','-t','-z',row.sha).split('\0').filter(Boolean)
      for (const entry of entries) {
        const [info,path] = entry.split('\t')
        tree.set(path,info.split(' ')[2])
      }
      const list = []
      for (const path of tree.keys()) {
        const match = /^(?:skills\/)?([^/]+)\/SKILL\.md$/.exec(path)
        if (!match) continue
        const slug = match[1]
        if (!slugOK.test(slug) || slug.length > 64 || !safeFile(slug)) {
          warn('已忽略不安全或非标准的目录名')
          continue
        }
        const dir = path.slice(0,-9)
        const history = git('log','--topo-order','--format=%ct%x09%cI%x09%an%x09%ae',row.sha,'--',dir)
          .split('\n').map(l => l.split('\t'))
        const [time,date] = history[0]
        if (!date || !Number.isSafeInteger(+time)) throw Error(`${slug} 缺少 Git 时间`)
        list.push({slug,path:dir,tree:tree.get(dir),time:+time,updatedAt:date.slice(0,10),
          contributors:originalAuthor(history,known)})
      }
      snapshots.set(row.sha,list)
    }
    for (const item of snapshots.get(row.sha)) {
      if (!groups.has(item.slug)) groups.set(item.slug,[])
      groups.get(item.slug).push({...item,...row})
    }
  }
  const tags = git('tag','--sort=-version:refname').split('\n')
  const skills = [...groups.values()].map(group => {
    const item = selectWinner(group)
    const {slug,origin} = item
    if (!item.contributors.length) warn(`${slug} 缺少可核实的 GitHub 用户名`)
    if (!origin) warn(`${slug} 仅本地可用，禁用远程安装与源码入口`)
    const tag = tags.find(t => t.startsWith(slug+'-v') && /^v\d+\.\d+\.\d+$/.test(t.slice(slug.length+1)))
    const ref = origin && /^[a-zA-Z0-9._/-]+$/.test(origin.branch) ? origin.branch : origin?.sha
    const source = origin ? `${repo}/tree/${ref}/${origin.path}` : null
    return {...item,source,release:tag?.slice(slug.length+1)}
  })
  return {skills,main,refs:rows.length,total:[...groups.values()].flat().length}
}

export function safeFile(file) {
  return file.split('/').every(part => part && !/[. ]$|[\x00-\x1f\x7f<>:"\\|?*\uFFFD\u202a-\u202e\u2066-\u2069]/.test(part) &&
    !/^(?:\.git|\.env(?:\..*)?|__proto__|constructor|prototype|(?:con|prn|aux|nul|com\d|lpt\d)(?:\..*)?)$/i.test(part))
}

export function readTree({slug,tree}) {
  const entries = git('ls-tree','-r','-z',tree).split('\0').filter(Boolean)
  const files = new Map()
  const names = new Set()
  const hashes = []
  for (const entry of entries) {
    const [info,...parts] = entry.split('\t')
    const [mode,type,hash] = info.split(' ')
    const name = parts.join('\t')
    const key = name.normalize('NFC').toLowerCase()
    if (!/^100(644|755)$/.test(mode) || type !== 'blob' || !safeFile(name) || names.has(key))
      throw Error(`${slug} 含不安全路径、链接或重复文件`)
    names.add(key)
    files.set(name,{mode})
    hashes.push(hash)
  }
  // Reading the Git objects avoids checkout filters, export-ignore and line ending conversion.
  const data = execFileSync('git',['--no-replace-objects','cat-file','--batch'],{
    input:hashes.join('\n')+'\n', maxBuffer:256*1024**2, windowsHide:true
  })
  let pos = 0
  for (const file of files.values()) {
    const end = data.indexOf(10,pos)
    const size = Number(data.toString('ascii',pos,end).split(' ')[2])
    if (!Number.isSafeInteger(size) || size < 0 || end + size + 2 > data.length) throw Error('Git 对象读取失败')
    file.data = data.subarray(end+1,end+1+size)
    pos = end+size+2
  }
  if (!files.get('SKILL.md')?.data.length) throw Error(`${slug} 缺少有效的 SKILL.md`)
  return files
}
