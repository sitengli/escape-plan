/**
 * 从 Notion 数据库同步项目到 src/data/notion.generated.json
 * 需环境变量：NOTION_TOKEN、NOTION_DATABASE_ID（见 .env.example）
 *
 * 数据库属性（中英列名可混用，以下「或」为别名）：
 * - Slug / 路径：URL 段，如 lark-query
 * - 标题：type=title 的列 = 项目名（中文名）；Name EN = 英文标题
 * - Year / 时间 / 日期
 * - Role ZH、Role EN / 角色
 * - Summary ZH、Summary EN / 简介
 * - Preview meta ZH、Preview meta EN
 * - Tags、Stack / 特色描述标签、标签、技术栈
 * - External URL、Video URL / 在线地址、视频
 * - Detail embed URL：可填 notion.so / notion.site；仅用于输出 notionOpenUrl / notionPublicUrl（外链），不作为正文来源
 * - 详情页 / Detail page：若仍填写，仅作人工参考；正文不再从 Relation/该 URL 拉取
 * - Hero、Gallery / Hero 区图片
 * - Sort、Sync body
 *
 * 正文：始终从「当前数据库行」对应页面（record）拉取子块并写入 notionBlocks；网站用 API 块本地渲染（无 iframe）。
 */

import 'dotenv/config'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Client } from '@notionhq/client'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_JSON = path.join(ROOT, 'src/data/notion.generated.json')
const MEDIA_ROOT = path.join(ROOT, 'public/notion-media')

const token = process.env.NOTION_TOKEN?.trim()
const databaseId = process.env.NOTION_DATABASE_ID?.replace(/-/g, '')?.trim()

function fail(msg) {
  console.error(msg)
  process.exit(1)
}

if (!token) fail('缺少 NOTION_TOKEN')
if (!databaseId) fail('缺少 NOTION_DATABASE_ID')

const notion = new Client({ auth: token, notionVersion: '2022-06-28' })

function richTextToPlain(rich) {
  if (!rich?.length) return ''
  return rich.map((t) => t.plain_text).join('')
}

function getTitle(props) {
  const entry = Object.entries(props).find(([, v]) => v.type === 'title')
  if (!entry) return ''
  return richTextToPlain(entry[1].title)
}

function getRich(props, keys) {
  for (const key of keys) {
    const p = props[key]
    if (p?.type === 'rich_text') return richTextToPlain(p.rich_text)
  }
  return ''
}

function getUrl(props, keys) {
  for (const key of keys) {
    const p = props[key]
    if (p?.type === 'url' && p.url) return p.url.trim()
  }
  return ''
}

function getNumber(props, keys) {
  for (const key of keys) {
    const p = props[key]
    if (p?.type === 'number' && typeof p.number === 'number') return p.number
  }
  return null
}

function getCheckbox(props, keys, defaultValue = true) {
  for (const key of keys) {
    const p = props[key]
    if (p?.type === 'checkbox') return Boolean(p.checkbox)
  }
  return defaultValue
}

function getMultiSelectNames(props, keys) {
  for (const key of keys) {
    const p = props[key]
    if (p?.type === 'multi_select') return p.multi_select.map((x) => x.name)
  }
  return []
}

function getFiles(props, keys) {
  for (const key of keys) {
    const p = props[key]
    if (p?.type === 'files' && p.files?.length) return p.files
  }
  return []
}

function fileEntryUrl(file) {
  if (file.type === 'external') return file.external?.url ?? ''
  if (file.type === 'file') return file.file?.url ?? ''
  return ''
}

function sanitizeSlug(s) {
  return String(s || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function isNotionWorkspaceAppUrl(url) {
  if (!url || typeof url !== 'string') return false
  try {
    const h = new URL(url.trim()).hostname
    return h === 'www.notion.so' || h === 'notion.so'
  } catch {
    return false
  }
}

function isNotionPublicSiteUrl(url) {
  if (!url || typeof url !== 'string') return false
  try {
    return new URL(url.trim()).hostname.endsWith('.notion.site')
  } catch {
    return false
  }
}

async function downloadToPublic(url, destRelFromPublic) {
  const destAbs = path.join(ROOT, 'public', destRelFromPublic)
  await mkdir(path.dirname(destAbs), { recursive: true })
  const res = await fetch(url, { redirect: 'follow' })
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  await writeFile(destAbs, buf)
  return `/${destRelFromPublic.replace(/\\/g, '/')}`
}

function isVideoName(name = '', url = '') {
  const n = `${name} ${url}`.toLowerCase()
  return /\.(mp4|webm|mov|m4v)(\?|$)/.test(n)
}

async function fetchBlockTree(blockId) {
  const out = []
  let cursor = undefined
  do {
    const res = await notion.blocks.children.list({
      block_id: blockId,
      start_cursor: cursor,
      page_size: 100,
    })
    for (const block of res.results) {
      let children = []
      if (block.has_children && block.type !== 'child_page' && block.type !== 'child_database') {
        children = await fetchBlockTree(block.id)
      }
      out.push({ ...block, children })
    }
    cursor = res.has_more ? res.next_cursor : undefined
  } while (cursor)
  return out
}

async function rewriteBlockFiles(blocks, slug, download) {
  const walk = async (arr) => {
    for (const b of arr) {
      if (b.type === 'image' && b.image) {
        const src = b.image.type === 'external' ? b.image.external?.url : b.image.file?.url
        if (src && download) {
          const ext = path.extname(new URL(src).pathname) || '.bin'
          const name = `img-${b.id.slice(0, 8)}${ext}`
          const rel = `notion-media/${slug}/${name}`
          try {
            const pub = await downloadToPublic(src, rel)
            if (b.image.type === 'file') {
              b.image.file = { ...b.image.file, url: pub }
            } else {
              b.image.external = { url: pub }
              b.image.type = 'external'
            }
          } catch (e) {
            console.warn('图片下载失败，保留远程 URL:', b.id, e.message)
          }
        }
      }
      if (b.children?.length) await walk(b.children)
    }
  }
  await walk(blocks)
}

async function main() {
  await mkdir(MEDIA_ROOT, { recursive: true })

  const rows = []
  let cursor = undefined
  do {
    const res = await notion.databases.query({
      database_id: databaseId,
      start_cursor: cursor,
      page_size: 100,
    })
    rows.push(...res.results)
    cursor = res.has_more ? res.next_cursor : undefined
  } while (cursor)

  const projects = []

  for (const page of rows) {
    if (!('properties' in page)) continue
    const props = page.properties
    const slugRaw = getRich(props, ['Slug', 'slug', '路径'])
    const slug = sanitizeSlug(slugRaw)
    if (!slug) {
      console.warn('跳过无 Slug 的行:', page.id)
      continue
    }

    const nameZh =
      getTitle(props) || getRich(props, ['项目名', '名称', 'Name ZH', 'Name_zh']) || slug
    const nameEn = getRich(props, ['Name EN', 'Name_EN', 'Name en', '项目名 EN']) || nameZh
    const year =
      getRich(props, ['Year', 'year', '时间', '日期', 'Date', 'date']) || ''
    const roleZh = getRich(props, ['Role ZH', 'Role_zh', 'Role Zh', '角色']) || ''
    const roleEn = getRich(props, ['Role EN', 'Role_en', 'Role En']) || roleZh
    const summaryZh = getRich(props, ['Summary ZH', 'Summary_zh', '简介']) || ''
    const summaryEn = getRich(props, ['Summary EN', 'Summary_en', '简介 EN']) || summaryZh
    const previewMetaZh = getRich(props, ['Preview meta ZH', 'Preview_meta_zh']) || ''
    const previewMetaEn = getRich(props, ['Preview meta EN', 'Preview_meta_en']) || ''
    const tags = getMultiSelectNames(props, [
      'Tags',
      'tags',
      '特色描述标签',
      '标签',
    ])
    const stack = getMultiSelectNames(props, ['Stack', 'stack', '技术栈'])
    const externalUrl = getUrl(props, [
      'External URL',
      'External_URL',
      'external_url',
      '在线地址',
      '线上地址',
    ])
    const videoUrl = getUrl(props, ['Video URL', 'Video_URL', 'video_url', '视频', '视频地址'])
    const detailEmbedUrl = getUrl(props, ['Detail embed URL', 'Detail_embed_URL', 'detail_embed_url'])
    const sort = getNumber(props, ['Sort', 'sort'])
    const syncBody = getCheckbox(props, ['Sync body', 'Sync_body', 'sync_body'], true)

    const heroFiles = getFiles(props, ['Hero', 'hero', 'Hero_file', 'Hero 区图片', '主视觉'])
    const galleryFiles = getFiles(props, ['Gallery', 'gallery', 'Gallery_files'])

    let heroCoverUrl = ''
    if (heroFiles[0]) {
      const u = fileEntryUrl(heroFiles[0])
      if (u) {
        try {
          const ext = path.extname(new URL(u).pathname) || '.bin'
          heroCoverUrl = await downloadToPublic(u, `notion-media/${slug}/hero${ext}`)
        } catch (e) {
          console.warn('Hero 下载失败，使用远程 URL:', slug, e.message)
          heroCoverUrl = u
        }
      }
    }

    const gallery = []
    if (videoUrl) {
      gallery.push({
        type: 'video',
        src: videoUrl,
        poster: heroCoverUrl || undefined,
        thumbSrc: heroCoverUrl || undefined,
        label: { zh: '视频', en: 'Video' },
      })
    }

    let gi = 0
    for (const f of galleryFiles) {
      const u = fileEntryUrl(f)
      if (!u) continue
      gi += 1
      const name = f.name || `media-${gi}`
      const video = isVideoName(name, u)
      try {
        const ext = path.extname(new URL(u).pathname) || (video ? '.mp4' : '.bin')
        const localName = `${video ? 'vid' : 'img'}-${gi}${ext}`
        const pub = await downloadToPublic(u, `notion-media/${slug}/${localName}`)
        gallery.push({
          type: video ? 'video' : 'image',
          src: pub,
          thumbSrc: pub,
          label: { zh: video ? `视频 ${gi}` : `图 ${gi}`, en: video ? `Video ${gi}` : `Image ${gi}` },
        })
      } catch (e) {
        console.warn('Gallery 项下载失败，使用远程 URL:', slug, name, e.message)
        gallery.push({
          type: video ? 'video' : 'image',
          src: u,
          thumbSrc: u,
          label: { zh: video ? `视频 ${gi}` : `图 ${gi}`, en: video ? `Video ${gi}` : `Image ${gi}` },
        })
      }
    }

    const notionOpenUrl =
      detailEmbedUrl && isNotionWorkspaceAppUrl(detailEmbedUrl) ? detailEmbedUrl : undefined
    const notionPublicUrl =
      detailEmbedUrl && isNotionPublicSiteUrl(detailEmbedUrl) ? detailEmbedUrl : undefined

    /** 正文仅同步数据库「本行」页面内容（record），与 Detail page / Detail embed 无关 */
    const bodySourceId = page.id

    let notionBlocks = []
    const shouldSyncBlocks = Boolean(syncBody)
    if (shouldSyncBlocks) {
      try {
        notionBlocks = await fetchBlockTree(bodySourceId)
        await rewriteBlockFiles(notionBlocks, slug, true)
      } catch (e) {
        console.warn('拉取详情正文失败，可检查「详情页」权限或 ID:', slug, e.message)
      }
    }

    if (!gallery.length && heroCoverUrl) {
      gallery.push({
        type: 'image',
        src: heroCoverUrl,
        thumbSrc: heroCoverUrl,
        label: { zh: '主视觉', en: 'Hero' },
      })
    }

    const previewMeta =
      previewMetaZh || previewMetaEn
        ? { zh: previewMetaZh || previewMetaEn, en: previewMetaEn || previewMetaZh }
        : null

    projects.push({
      id: slug,
      notionPageId: page.id,
      contentSource: 'notion',
      name: { zh: nameZh, en: nameEn },
      role: { zh: roleZh, en: roleEn },
      year: year || '—',
      summary: { zh: summaryZh, en: summaryEn },
      previewMeta,
      tags,
      stack: stack.length ? stack : [],
      results: [],
      background: { zh: '', en: '' },
      challenge: { zh: '', en: '' },
      process: { zh: '', en: '' },
      externalUrl: externalUrl || undefined,
      notionPublicUrl: notionPublicUrl || undefined,
      notionOpenUrl: notionOpenUrl || undefined,
      heroCoverUrl: heroCoverUrl || undefined,
      gallery: gallery.length > 0 ? gallery : undefined,
      notionBlocks,
      _sort: sort ?? 9999,
    })
  }

  projects.sort((a, b) => (a._sort ?? 9999) - (b._sort ?? 9999))
  for (const p of projects) delete p._sort

  const payload = {
    syncedAt: new Date().toISOString(),
    databaseId,
    projects,
  }

  await writeFile(OUT_JSON, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')
  console.log(`已写入 ${projects.length} 条项目 -> ${path.relative(ROOT, OUT_JSON)}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
