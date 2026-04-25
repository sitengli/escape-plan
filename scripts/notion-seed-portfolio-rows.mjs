/**
 * 在数据库中新增 Portfolio 中的 5 个案例行（仅标题 + Slug，便于在 Notion 中查看）。
 * 与 config.js / Portfolio.md 中的前五个案例一致。
 * 需：.env 中 NOTION_TOKEN、NOTION_DATABASE_ID
 */
import 'dotenv/config'
import { Client } from '@notionhq/client'

const token = process.env.NOTION_TOKEN?.trim()
const databaseId = process.env.NOTION_DATABASE_ID?.replace(/-/g, '')?.trim()

const ROWS = [
  { zh: '新版飞书问卷', slug: 'lark-survey' },
  { zh: '查询界面', slug: 'lark-query' },
  { zh: '门户页面', slug: 'lark-portal' },
  { zh: '工作配方', slug: 'lark-automation' },
  { zh: 'AI 能力入口原生化改造', slug: 'docs-ai-native' },
]

function fail(m) {
  console.error(m)
  process.exit(1)
}
if (!token) fail('缺少 NOTION_TOKEN')
if (!databaseId) fail('缺少 NOTION_DATABASE_ID')

const notion = new Client({ auth: token, notionVersion: '2022-06-28' })

function findTitleKey(props) {
  for (const [k, v] of Object.entries(props)) {
    if (v.type === 'title') return k
  }
  return null
}

async function main() {
  const db = await notion.databases.retrieve({ database_id: databaseId })
  const titleKey = findTitleKey(db.properties)
  if (!titleKey) fail('数据库中未找到 type=title 的列，请在 Notion 中保留/添加标题列')

  function findSlugKey(props) {
    for (const k of ['Slug', '路径', 'slug']) {
      if (props[k]?.type === 'rich_text') return k
    }
    return null
  }
  let slugKey = findSlugKey(db.properties)
  if (!slugKey) {
    await notion.databases.update({
      database_id: databaseId,
      properties: { Slug: { rich_text: {} } },
    })
    slugKey = 'Slug'
  }

  const existing = new Set()
  let cur = undefined
  do {
    const q = await notion.databases.query({
      database_id: databaseId,
      page_size: 100,
      start_cursor: cur,
    })
    for (const p of q.results) {
      if (!('properties' in p)) continue
      const t = p.properties[titleKey]
      if (t?.type === 'title' && t.title?.[0]?.plain_text) {
        existing.add(t.title[0].plain_text.trim())
      }
    }
    cur = q.has_more ? q.next_cursor : undefined
  } while (cur)

  let created = 0
  for (const { zh, slug } of ROWS) {
    if (existing.has(zh)) {
      console.log('已存在，跳过：', zh)
      continue
    }
    const props = {
      [titleKey]: {
        title: [{ type: 'text', text: { content: zh } }],
      },
      [slugKey]: {
        rich_text: [{ type: 'text', text: { content: slug } }],
      },
    }
    await notion.pages.create({
      parent: { database_id: databaseId },
      properties: props,
    })
    created += 1
    console.log('已创建：', zh, '→', slug)
  }
  console.log('完成。新建', created, '行（已存在的标题未重复创建）')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
