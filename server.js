import express from 'express'
import morgan from 'morgan'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const app = express()
app.use(morgan('dev'))
app.use(express.json())
app.use(express.static(join(__dirname, 'static')))

const countryMap = {
  China: [35.8617, 104.1954], ChinaTaiwan: [23.6978, 120.9605], Taiwan: [23.6978, 120.9605],
  ChinaHongKong: [22.3193, 114.1694], HongKong: [22.3193, 114.1694],
  ChinaMacau: [22.1987, 113.5439], Macau: [22.1987, 113.5439],
  India: [20.5937, 78.9629], Japan: [36.2048, 138.2529], SouthKorea: [35.9078, 127.7669],
  Thailand: [15.87, 100.9925], Vietnam: [14.0583, 108.2772], Indonesia: [-0.7893, 113.9213],
  Turkey: [38.9637, 35.2433], SaudiArabia: [23.8859, 45.0792], Iran: [32.4279, 53.688],
  France: [46.2276, 2.2137], Sweden: [60.1282, 18.6435], Italy: [41.8719, 12.5674],
  Spain: [40.4637, -3.7492], Germany: [51.1657, 10.4515], Greece: [39.0742, 21.8243],
  Portugal: [39.3999, -8.2245], Russia: [61.524, 105.3188], Poland: [51.9194, 19.1451],
  UnitedKingdom: [55.3781, -3.436], UnitedStates: [37.0902, -95.7129],
  Brazil: [-14.235, -51.9253], Mexico: [23.6345, -102.5528], Argentina: [-38.4161, -63.6167],
  Peru: [-9.19, -75.0152], Colombia: [4.5709, -74.2973], Canada: [56.1304, -106.3468],
  Chile: [-35.6751, -71.543], Morocco: [31.7917, -7.0926], Ethiopia: [9.145, 40.4897],
  Nigeria: [9.082, 8.6753], SouthAfrica: [-30.5595, 22.9375], Egypt: [26.8206, 30.8025],
  Australia: [-25.2744, 133.7751], NewZealand: [-40.9006, 174.886],
  Asia: [34.0479, 100.6197], Europe: [54.526, 15.2551], Africa: [8.7832, 34.5085],
  NorthAmerica: [54.526, -105.2551], SouthAmerica: [-8.7832, -55.4915],
  Oceania: [-22.7359, 140.0188], Antarctica: [-82.8628, 135.0],
}

app.post('/api/generate', async (req, res) => {
  const query = (req.body.query || '').trim()
  if (!query) return res.status(400).send('query is required')

  const prompt = `仅返回 JSON 数组，不要任何解释或 markdown。

主题：${query}

规则：
- 每个大洲返回 3-5 个与主题**严格相关**的事物（尽量覆盖全部 7 大洲，总数不少于 20 个）
- 每个条目必须真正属于主题类别，不能偏题。例如主题是"动物"就只返回动物，主题是"食物"就只返回食物
- "country" 必须是真实国家的英文名且不含空格（如 "UnitedStates"、"SouthKorea"），绝对不能用大洲名；台湾、香港、澳门分别用 "ChinaTaiwan"、"ChinaHongKong"、"ChinaMacau"
- "name" 用中文名称
- "emoji" 必须是一个 Unicode emoji 表情符号（如 🐊、🐍、🦁），不能用中文文字
- "desc" 恰好两行，用 \\n 分隔：第一行是所在地/来源，第二行是简短的类别或特征描述
- "roast" 是一句幽默吐槽（中文）
- "searchQuery" 是一个适合搜索该事物的中文短语，格式如"主题+名称"，例如"世界上最奇葩的厕所：美国波士顿监狱厕所"

示例格式：
[
  {
    "country": "Japan",
    "name": "新干线厕所",
    "emoji": "🚽",
    "desc": "所在地：日本新干线列车\\n特征：全自动智能马桶，带音乐遮音功能",
    "roast": "上个厕所需要先读说明书。",
    "searchQuery": "世界上最奇葩的厕所：日本新干线智能马桶"
  }
]`

  try {
    const llmRes = await fetch('https://api.minimax.chat/v1/text/chatcompletion_v2', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.MINIMAX_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'MiniMax-Text-01',
        max_tokens: 4096,
        messages: [{ role: 'user', content: prompt }],
      }),
      signal: AbortSignal.timeout(90000),
    })

    if (!llmRes.ok) {
      const body = await llmRes.text()
      console.error(`llm error ${llmRes.status}:`, body)
      return res.status(502).send(`llm request failed: ${llmRes.status}`)
    }

    const data = await llmRes.json()
    const text = data.choices?.[0]?.message?.content || ''
    const start = text.indexOf('['), end = text.lastIndexOf(']')
    if (start === -1 || end === -1) {
      console.error('invalid LLM response:', text)
      return res.status(502).send('invalid JSON from LLM')
    }

    const items = JSON.parse(text.slice(start, end + 1))
    const counts = {}
    for (const item of items) {
      const key = item.country.replace(/\s+/g, '')
      const coord = countryMap[key]
      if (!coord) continue
      const n = counts[key] || 0
      counts[key] = n + 1
      item.lat = coord[0] + 1.5 * Math.sin(n * 2.5)
      item.lng = coord[1] + 1.5 * Math.cos(n * 2.5)
    }
    res.json(items)
  } catch (e) {
    res.status(500).send(e.message)
  }
})

app.post('/api/publish', async (req, res) => {
  const name = (req.body.name || '').trim()
  const searchQuery = (req.body.searchQuery || '').trim()
  if (!name || !searchQuery) return res.status(400).send('name and searchQuery are required')

  const zhihuCookie = process.env.ZHIHU_COOKIE
  if (!zhihuCookie) return res.status(500).send('未配置知乎 Cookie')

  const title = searchQuery.endsWith('？') ? searchQuery : searchQuery + '？'
  const desc = `关于 ${name} 的疑问`

  try {
    const zhRes = await fetch('https://www.zhihu.com/api/v4/content/publish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Cookie': zhihuCookie },
      body: JSON.stringify({
        action: 'question',
        data: {
          publish: { traceId: `${Date.now()},603f9ae3-8db4-4f9a-9e1f-2fbfced5aadb` },
          title: { title },
          topic: { topics: [] },
          hybrid: { html: `<p>${desc}</p>`, textLength: desc.length },
          extra_info: { publisher: 'pc' },
          questionConfig: { brand_id: 'undefined', type: '0' },
        },
      }),
      signal: AbortSignal.timeout(30000),
    })
    const body = await zhRes.text()
    res.setHeader('Content-Type', 'application/json')
    res.send(body)
  } catch (e) {
    res.status(500).send(e.message)
  }
})

app.get('/api/config', (req, res) => {
  res.json({ siteUrl: process.env.SITE_URL || '' })
})

const port = process.env.PORT || 3000
app.listen(port, () => console.log(`Server running on :${port}`))
