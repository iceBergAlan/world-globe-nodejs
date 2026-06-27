import { useState, useEffect, useRef, useCallback } from 'react'
import Globe from 'globe.gl'
import html2canvas from 'html2canvas'
import QRCodeLib from 'qrcode'

const NOUN_MAP = {
  '最好吃': [['🍎 水果','的水果'],['🍞 面包','的面包'],['🍜 食物','的食物'],['🍰 甜点','的甜点'],['🥩 肉类','的肉类']],
  '最难吃': [['🍜 食物','的食物'],['🐟 海鲜','的海鲜'],['🧀 奶酪','的奶酪'],['🥬 蔬菜','的蔬菜'],['🍵 饮料','的饮料']],
  '最辣':   [['🌶 辣椒','的辣椒'],['🍜 食物','的食物'],['🍛 咖喱','的咖喱'],['🥘 炖菜','的炖菜'],['🍕 小吃','的街头小吃']],
  '最高的': [['🏔 山','的山'],['🌊 湖','的湖'],['🏙 建筑','的建筑'],['🌲 树','的树'],['🧗 人','的人']],
  '最奇葩': [['🚽 厕所','的厕所'],['🏨 酒店','的酒店'],['🐾 动物','的动物'],['⚖️ 法律','的法律'],['🎭 节日','的节日']],
  '最可爱': [['🐾 动物','的动物'],['🌸 植物','的植物'],['🍰 工作','的工作'],['👶 婴儿','的婴儿用品'],['🐱 宠物','的宠物']],
  '最危险': [['🐾 动物','的动物'],['🌋 地方','的地方'],['🍄 植物','的植物'],['🏄 运动','的运动'],['🦠 生物','的生物']],
}
const DEFAULT_NOUNS = [['🍜 食物','的食物'],['🏨 酒店','的酒店'],['🌶 辣椒','的辣椒'],['🚽 厕所','的厕所'],['🐾 动物','的动物']]
const ADJS_ALL = ['最辣','最奇葩','最可爱','最难吃','最贵','最危险','最治愈','最恐怖','最浪漫','最古老','最臭','最神秘']
const NOUNS_ALL = ['的食物','的酒店','的厕所','的动物','的植物','的节日','的法律','的职业','的甜点','的街头小吃']
const ADJ_CHIPS = ['最辣','最奇葩','最可爱','最难吃','最高的']
const ADJ_LABELS = ['🌶 最辣','🤪 最奇葩','🥰 最可爱','🤢 最难吃','🏔 最高的']

const continentMap = { Asia:'亚洲', Europe:'欧洲', Africa:'非洲', NorthAmerica:'北美洲', SouthAmerica:'南美洲', Oceania:'大洋洲', Antarctica:'南极洲' }
const countryContinent = {
  China:'Asia', Japan:'Asia', India:'Asia', SouthKorea:'Asia', Thailand:'Asia', Vietnam:'Asia', Indonesia:'Asia', Turkey:'Asia', SaudiArabia:'Asia', Iran:'Asia',
  France:'Europe', Sweden:'Europe', Italy:'Europe', Spain:'Europe', Germany:'Europe', Greece:'Europe', Portugal:'Europe', Russia:'Europe', Poland:'Europe', UnitedKingdom:'Europe',
  UnitedStates:'NorthAmerica', Canada:'NorthAmerica', Mexico:'NorthAmerica',
  Brazil:'SouthAmerica', Argentina:'SouthAmerica', Peru:'SouthAmerica', Colombia:'SouthAmerica', Chile:'SouthAmerica',
  Morocco:'Africa', Ethiopia:'Africa', Nigeria:'Africa', SouthAfrica:'Africa', Egypt:'Africa',
  Australia:'Oceania', NewZealand:'Oceania',
}

const TIPS = ['🤪 AI 胡说八道中...','🌍 AI 可能比地球还会圆','🐧 企鹅肉不好吃，AI 编的','🤖 AI 的脑洞比宇宙还大','🍕 最难吃的厕所？AI 说有！','🎪 欢迎来到奇葩世界博览会']
const COLORS = ['rgba(255,200,100,0.7)','rgba(100,220,255,0.7)','rgba(255,120,180,0.7)','rgba(150,255,150,0.7)','rgba(255,255,255,0.6)']
const LOADING_TEXT = '⛏️ 别急啊，这个球太大了，在找…'
const FLOAT_ZONES = [[2,20,2,95],[2,20,2,95],[2,20,2,95],[78,96,2,95],[78,96,2,95],[78,96,2,95],[20,78,2,18],[20,78,82,96]]

const floatItems = TIPS.map((text, i) => {
  const z = FLOAT_ZONES[Math.floor(Math.random() * FLOAT_ZONES.length)]
  return {
    text, i,
    x: z[0] + Math.random() * (z[1] - z[0]),
    y: z[2] + Math.random() * (z[3] - z[2]),
    r: (Math.random() - 0.5) * 20,
    dx: (Math.random() - 0.5) * 40,
    dur: 5 + Math.random() * 4,
    delay: Math.random() * 5,
    size: 14 + Math.floor(Math.random() * 14),
    color: COLORS[i % COLORS.length],
  }
})

export default function App() {
  const [query, setQuery] = useState('')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [currentItem, setCurrentItem] = useState(null)
  const [cardPos, setCardPos] = useState({ left: 0, top: 0 })
  const [cardVisible, setCardVisible] = useState(false)
  const [rankVisible, setRankVisible] = useState(false)
  const [selAdj, setSelAdj] = useState('')
  const [selNoun, setSelNoun] = useState('')
  const [panelCollapsed, setPanelCollapsed] = useState(false)
  const [siteUrl, setSiteUrl] = useState('https://your-domain.com')
  const [askMenuOpen, setAskMenuOpen] = useState(false)
  const [qrData, setQrData] = useState({ zhida: '', site: '' })
  const [qrBoxVisible, setQrBoxVisible] = useState(false)

  const globeContainerRef = useRef(null)
  const globeRef = useRef(null)
  const cardRef = useRef(null)
  const panelTimerRef = useRef(null)
  const showCardFnRef = useRef(null)

  const nouns = selAdj ? (NOUN_MAP[selAdj] || DEFAULT_NOUNS) : DEFAULT_NOUNS

  const scheduleCollapse = useCallback(() => {
    clearTimeout(panelTimerRef.current)
    panelTimerRef.current = setTimeout(() => setPanelCollapsed(true), 2000)
  }, [])

  useEffect(() => {
    fetch('/api/config').then(r => r.json()).then(d => { if (d.siteUrl) setSiteUrl(d.siteUrl) }).catch(() => {})
    scheduleCollapse()
    return () => clearTimeout(panelTimerRef.current)
  }, [scheduleCollapse])

  // init globe
  useEffect(() => {
    const g = Globe()
      .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-night.jpg')
      .backgroundImageUrl('https://unpkg.com/three-globe/example/img/night-sky.png')
      .htmlElementsData([])
      .htmlElement(d => {
        const el = document.createElement('div')
        if (d.name === '') {
          el.innerHTML = `<div class="digger">${d.emoji}</div>`
          el.style.pointerEvents = 'none'
          return el
        }
        el.className = 'label'
        el.innerHTML = `<div class="icon">${d.emoji}</div><div class="food-name">${d.name}</div>`
        el.onclick = e => showCardFnRef.current?.(d, e)
        return el
      })
      .htmlLat(d => d.lat)
      .htmlLng(d => d.lng)
      (globeContainerRef.current)
    g.controls().autoRotate = true
    g.controls().autoRotateSpeed = 0.4
    const htmlLayer = g.renderer().domElement.parentElement?.querySelector('div')
    if (htmlLayer) htmlLayer.style.pointerEvents = 'auto'
    globeRef.current = g
  }, [])

  useEffect(() => {
    if (globeRef.current) globeRef.current.htmlElementsData(items)
  }, [items])

  const closeCard = useCallback(() => {
    setCardVisible(false)
    setAskMenuOpen(false)
    globeRef.current?.controls && (globeRef.current.controls().autoRotate = true)
  }, [])

  const showCard = useCallback((d, e) => {
    setCurrentItem(d)
    setCardVisible(true)
    setAskMenuOpen(false)
    globeRef.current?.controls && (globeRef.current.controls().autoRotate = false)
    if (e) {
      const cw = 280, ch = 200
      let x = e.clientX + 12, y = e.clientY + 12
      if (x + cw > window.innerWidth) x = e.clientX - cw - 12
      if (y + ch > window.innerHeight) y = e.clientY - ch - 12
      setCardPos({ left: x, top: y })
    } else {
      const cw = cardRef.current?.offsetWidth || 280
      const ch = cardRef.current?.offsetHeight || 200
      setCardPos({ left: window.innerWidth - cw - 40, top: (window.innerHeight - ch) / 2 })
    }
  }, [])

  useEffect(() => { showCardFnRef.current = showCard }, [showCard])

  const search = useCallback(async (q) => {
    const text = (q || query).trim()
    if (!text) return
    setLoading(true)
    closeCard()
    setItems([{ lat: (Math.random() - 0.5) * 160, lng: (Math.random() - 0.5) * 360, emoji: '⛏️', name: '' }])
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query: text }) })
      if (!res.ok) {
        const message = await res.text()
        throw new Error(message || `请求失败：${res.status}`)
      }
      setItems(await res.json())
    } catch(e) {
      alert('请求失败：' + e.message)
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [query, closeCard])

  const syncQuery = useCallback((adj, noun) => {
    if (adj || noun) setQuery('世界上' + adj + noun)
  }, [])

  const handleToggleAdj = (val) => {
    const next = selAdj === val ? '' : val
    setSelAdj(next)
    setSelNoun('')
    syncQuery(next, '')
    if (!next) return
    const panel = document.getElementById('panel-content')
    const nounGroup = panel?.querySelectorAll('.chip-group')[1]
    nounGroup?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
    scheduleCollapse()
  }

  const handleToggleNoun = (val) => {
    const next = selNoun === val ? '' : val
    setSelNoun(next)
    syncQuery(selAdj, next)
    if (selAdj && next) {
      setQuery('世界上' + selAdj + next)
      search('世界上' + selAdj + next)
    }
  }

  const randomSearch = () => {
    const adj = ADJS_ALL[Math.floor(Math.random() * ADJS_ALL.length)]
    const noun = NOUNS_ALL[Math.floor(Math.random() * NOUNS_ALL.length)]
    const q = '世界上' + adj + noun
    setQuery(q)
    search(q)
  }

  const shareCard = async () => {
    if (!currentItem) return
    const q = encodeURIComponent(currentItem.searchQuery || currentItem.name)
    const zhidaUrl = `https://zhida.zhihu.com/search?q=${q}&quiz=QT_CHAT&messageSourceType=text&chatMode=FAST`
    const opts = { color: { dark: '#ffffff', light: '#0a0a1a' }, width: 100 }
    const [zhida, site] = await Promise.all([QRCodeLib.toDataURL(zhidaUrl, opts), QRCodeLib.toDataURL(siteUrl, opts)])
    setQrData({ zhida, site })
    setQrBoxVisible(true)
    await new Promise(r => setTimeout(r, 100))
    try {
      const canvas = await html2canvas(cardRef.current, { backgroundColor: '#0a0a1a', useCORS: true })
      canvas.toBlob(blob => {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url; a.download = 'world-explorer-card.png'; a.click()
        URL.revokeObjectURL(url)
      })
    } catch(e) { alert('截图失败：' + e.message) }
    finally { setQrBoxVisible(false) }
  }

  const showRank = () => {
    if (!items.length) { alert('请先搜索一个主题'); return }
    setRankVisible(true)
  }

  // click outside to close card
  useEffect(() => {
    const handler = e => {
      if (cardVisible && cardRef.current && !cardRef.current.contains(e.target) && !e.target.closest('.label')) closeCard()
      if (askMenuOpen && !e.target.closest('#ask-wrap')) setAskMenuOpen(false)
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [cardVisible, askMenuOpen, closeCard])

  const rankGroups = items.reduce((acc, d) => {
    const c = countryContinent[d.country] || 'Other'
    ;(acc[c] = acc[c] || []).push(d)
    return acc
  }, {})

  const zhidaHref = currentItem
    ? `https://zhida.zhihu.com/search?q=${encodeURIComponent(currentItem.searchQuery || currentItem.name)}&quiz=QT_CHAT&messageSourceType=text&chatMode=FAST`
    : '#'

  return (
    <>
      {/* 顶部搜索栏 */}
      <div id="topbar">
        <input id="query" type="text" placeholder="输入任意主题探索世界…" value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && search()} />
        <button id="go" disabled={loading} onClick={() => search()}>探索 🌍</button>
      </div>

      {/* 右侧拼接面板 */}
      <div id="panel" className={panelCollapsed ? 'collapsed' : ''}
        onMouseEnter={() => clearTimeout(panelTimerRef.current)}
        onMouseLeave={() => !panelCollapsed && scheduleCollapse()}>
        <div id="panel-toggle" onClick={() => {
          if (panelCollapsed) { setPanelCollapsed(false); scheduleCollapse() }
          else { setPanelCollapsed(true); clearTimeout(panelTimerRef.current) }
        }}>{panelCollapsed ? '›' : '‹'}</div>
        <div id="panel-content">
          <div className="chip-group">
            <div className="chip-label">🌏</div>
            {ADJ_CHIPS.map((val, i) => (
              <div key={val} className={`chip${selAdj === val ? ' active' : ''}`}
                onClick={() => handleToggleAdj(val)}>{ADJ_LABELS[i]}</div>
            ))}
          </div>
          <div className="chip-group">
            <div className="chip-label">👀</div>
            {nouns.map(([label, val]) => (
              <div key={val} className={`chip${selNoun === val ? ' active' : ''}${!selAdj ? ' disabled' : ''}`}
                onClick={() => selAdj && handleToggleNoun(val)}>{label}</div>
            ))}
          </div>
        </div>
      </div>

      {/* 地球 */}
      <div id="globe-container" ref={globeContainerRef} />

      {/* 加载提示 */}
      {loading && (
        <div id="loading">
          {[...LOADING_TEXT].map((ch, i) => <span key={i} style={{ animationDelay: `${i * 0.1}s` }}>{ch}</span>)}
        </div>
      )}

      {/* 漂浮免责声明 */}
      {floatItems.map(({ text, i, x, y, r, dx, dur, delay, size, color }) => (
        <div key={i} className="float-tip" style={{
          left: `${x}%`, top: `${y}%`, '--r': `${r}deg`, '--dx': `${dx}px`,
          animationDuration: `${dur}s`, animationDelay: `-${delay}s`, fontSize: size, color
        }}>{text}</div>
      ))}

      {/* 底部工具栏 */}
      <div id="toolbar">
        <button className="tool-btn" onClick={randomSearch}>🎲 随机探索</button>
        <button className="tool-btn" onClick={showRank}>🏆 排行榜</button>
      </div>

      {/* 排行榜弹窗 */}
      {rankVisible && (
        <div id="rank-modal">
          <button className="modal-close" onClick={() => setRankVisible(false)}>✕</button>
          <h3>🏆 {query}</h3>
          <div>
            {Object.entries(rankGroups).map(([cont, group]) => (
              <div key={cont} className="rank-continent">
                <h4>{continentMap[cont] || cont}</h4>
                {group.map((d, i) => (
                  <div key={d.name + i} className="rank-item" onClick={() => {
                    globeRef.current?.pointOfView({ lat: d.lat, lng: d.lng, altitude: 1.5 }, 800)
                    setRankVisible(false)
                    setTimeout(() => {
                      const sc = globeRef.current?.getScreenCoords(d.lat, d.lng)
                      showCard(d, sc ? { clientX: sc.x, clientY: sc.y } : null)
                    }, 900)
                  }}>
                    <span className="rank-num">{i + 1}</span>
                    <span>{d.emoji}</span>
                    <span>{d.name}</span>
                    <span style={{ color: '#555', marginLeft: 'auto', fontSize: 11 }}>{d.country}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 详情卡片 */}
      {cardVisible && currentItem && (
        <div id="card" ref={cardRef} style={{ left: cardPos.left, top: cardPos.top }}>
          <button className="modal-close" onClick={closeCard}>✕</button>
          <h2>{currentItem.emoji} {currentItem.name}</h2>
          <div className="country">{currentItem.country}</div>
          <div className="desc">{currentItem.desc}</div>
          <div className="roast">💬 {currentItem.roast}</div>
          <div id="ask-wrap">
            <button id="ask-btn" onClick={() => setAskMenuOpen(o => !o)}>💬 去问一问</button>
            <div id="ask-menu" className={askMenuOpen ? 'open' : ''}>
              <a className="ask-menu-btn" href={zhidaHref} target="_blank" rel="noreferrer"
                onClick={() => setAskMenuOpen(false)}>🤖 问问硅基生命</a>
              <button className="ask-menu-btn" onClick={() => { setAskMenuOpen(false); window.open('https://www.zhihu.com/creator', '_blank') }}>
                🧠 问问碳基智慧
              </button>
            </div>
          </div>
          <button id="share-btn" onClick={shareCard}>📸 分享卡片</button>
          {qrBoxVisible && (
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 10 }}>
              <div style={{ textAlign: 'center' }}>
                <img src={qrData.zhida} alt="zhida qr" width={100} height={100} />
                <div style={{ fontSize: 11, color: '#888', marginTop: 4 }}>扫码直达知乎直答</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <img src={qrData.site} alt="site qr" width={100} height={100} />
                <div style={{ fontSize: 11, color: '#888', marginTop: 4 }}>访问本站</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 吉祥物 */}
      <div style={{ position: 'fixed', top: 70, left: 16, width: 110, height: 130, zIndex: 15 }}
        dangerouslySetInnerHTML={{ __html: `<model-viewer src="/Meshy_AI_Grooming_Day_0426140008_texture.glb" auto-rotate camera-controls shadow-intensity="1" style="width:110px;height:130px;background:transparent;--poster-color:transparent;"></model-viewer>` }}
      />
    </>
  )
}
