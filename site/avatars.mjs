import {lstatSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import jpeg from 'jpeg-js'
import {PNG} from 'pngjs'
import {loginOK,safeFile} from './git.mjs'
import {localAvatar,githubAvatar} from './public/avatars.js'

const maxBytes = 4 * 1024 * 1024

function verifyPNG(bytes) {
  if (bytes.length > maxBytes || bytes.readUInt32BE(16) > 1024 || bytes.readUInt32BE(20) > 1024)
    throw Error('头像过大')
  const {width,height,data} = PNG.sync.read(bytes,{checkCRC:true})
  if (!width || !height || data.length !== width*height*4) throw Error('头像无效')
  return bytes
}

function cachedAvatar(previous,login) {
  try {
    const path = join(previous,localAvatar(login))
    for (const dir of ['assets','assets/avatars']) {
      if (!lstatSync(join(previous,dir)).isDirectory()) return
    }
    const file = lstatSync(path)
    if (file.isFile() && file.size <= maxBytes) return verifyPNG(readFileSync(path))
  } catch {
    // Missing or corrupt cached files are retried, never copied to the new site.
  }
}

async function downloadAvatar(login,request) {
  const response = await request(githubAvatar(login),{
    headers:{Accept:'image/png, image/jpeg'},signal:AbortSignal.timeout(12000)
  })
  if (!response.ok) throw Error('HTTP '+response.status)
  const chunks = []
  let size = 0
  for await (const chunk of response.body) {
    size += chunk.length
    if (size > maxBytes) throw Error('头像过大')
    chunks.push(chunk)
  }
  const bytes = Buffer.concat(chunks)
  // GitHub may serve a JPEG even when the requested path ends in .png.
  if (bytes.readUInt16BE(0) === 0xffd8) {
    const image = jpeg.decode(bytes,{maxResolutionInMP:1,maxMemoryUsageInMB:32,tolerantDecoding:false})
    return verifyPNG(PNG.sync.write(image))
  }
  return verifyPNG(bytes)
}

export async function buildAvatars(skills,previous,dist,warn,request=fetch) {
  const logins = [...new Set(skills.flatMap(skill=>skill.contributors))]
  mkdirSync(join(dist,'assets/avatars'),{recursive:true})
  async function save(login) {
    if (!loginOK.test(login) || !safeFile(login+'.png')) return warn('跳过不安全的头像文件名')
    let bytes = cachedAvatar(previous,login)
    const reused = Boolean(bytes)
    try {
      bytes ??= await downloadAvatar(login,request)
    } catch (error) {
      warn(`@${login} · 头像获取失败（${error.message}），页面将尝试 GitHub 原图`)
      return
    }
    writeFileSync(join(dist,localAvatar(login)),bytes)
    console.log(`@${login} · ${reused?'复用':'下载'}头像 ${bytes.length} B`)
  }
  for (let i=0;i<logins.length;i+=4) await Promise.all(logins.slice(i,i+4).map(save))
}
