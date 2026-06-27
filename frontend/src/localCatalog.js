const countryMap = {
  China: [35.8617, 104.1954],
  ChinaTaiwan: [23.6978, 120.9605],
  Taiwan: [23.6978, 120.9605],
  ChinaHongKong: [22.3193, 114.1694],
  HongKong: [22.3193, 114.1694],
  ChinaMacau: [22.1987, 113.5439],
  Macau: [22.1987, 113.5439],
  India: [20.5937, 78.9629],
  Japan: [36.2048, 138.2529],
  SouthKorea: [35.9078, 127.7669],
  Thailand: [15.87, 100.9925],
  Vietnam: [14.0583, 108.2772],
  Indonesia: [-0.7893, 113.9213],
  Turkey: [38.9637, 35.2433],
  SaudiArabia: [23.8859, 45.0792],
  Iran: [32.4279, 53.688],
  France: [46.2276, 2.2137],
  Sweden: [60.1282, 18.6435],
  Italy: [41.8719, 12.5674],
  Spain: [40.4637, -3.7492],
  Germany: [51.1657, 10.4515],
  Greece: [39.0742, 21.8243],
  Portugal: [39.3999, -8.2245],
  Russia: [61.524, 105.3188],
  Poland: [51.9194, 19.1451],
  UnitedKingdom: [55.3781, -3.436],
  UnitedStates: [37.0902, -95.7129],
  Brazil: [-14.235, -51.9253],
  Mexico: [23.6345, -102.5528],
  Argentina: [-38.4161, -63.6167],
  Peru: [-9.19, -75.0152],
  Colombia: [4.5709, -74.2973],
  Canada: [56.1304, -106.3468],
  Chile: [-35.6751, -71.543],
  Morocco: [31.7917, -7.0926],
  Ethiopia: [9.145, 40.4897],
  Nigeria: [9.082, 8.6753],
  SouthAfrica: [-30.5595, 22.9375],
  Egypt: [26.8206, 30.8025],
  Australia: [-25.2744, 133.7751],
  NewZealand: [-40.9006, 174.886],
}

const continentMap = {
  Asia: '亚洲',
  Europe: '欧洲',
  Africa: '非洲',
  NorthAmerica: '北美洲',
  SouthAmerica: '南美洲',
  Oceania: '大洋洲',
  Antarctica: '南极洲',
}

const countryContinent = {
  China: 'Asia',
  Japan: 'Asia',
  India: 'Asia',
  SouthKorea: 'Asia',
  Thailand: 'Asia',
  Vietnam: 'Asia',
  Indonesia: 'Asia',
  Turkey: 'Asia',
  SaudiArabia: 'Asia',
  Iran: 'Asia',
  France: 'Europe',
  Sweden: 'Europe',
  Italy: 'Europe',
  Spain: 'Europe',
  Germany: 'Europe',
  Greece: 'Europe',
  Portugal: 'Europe',
  Russia: 'Europe',
  Poland: 'Europe',
  UnitedKingdom: 'Europe',
  UnitedStates: 'NorthAmerica',
  Canada: 'NorthAmerica',
  Mexico: 'NorthAmerica',
  Brazil: 'SouthAmerica',
  Argentina: 'SouthAmerica',
  Peru: 'SouthAmerica',
  Colombia: 'SouthAmerica',
  Chile: 'SouthAmerica',
  Morocco: 'Africa',
  Ethiopia: 'Africa',
  Nigeria: 'Africa',
  SouthAfrica: 'Africa',
  Egypt: 'Africa',
  Australia: 'Oceania',
  NewZealand: 'Oceania',
}

const catalog = {
  spicy: [
    {
      country: 'Mexico',
      name: '鬼椒玉米卷',
      emoji: '🌶️',
      desc: '所在地：墨西哥北部摊车\n特征：辣椒酱像在给味蕾写辞职信',
      roast: '第一口很快乐，第二口开始和人生谈判。',
      searchQuery: '世界上最辣的食物：墨西哥鬼椒玉米卷',
    },
    {
      country: 'India',
      name: '火山咖喱',
      emoji: '🍛',
      desc: '所在地：印度街头餐馆\n特征：香料层层叠叠，辣得非常有礼貌',
      roast: '看起来温和，进嘴后直接开工。',
      searchQuery: '世界上最辣的食物：印度火山咖喱',
    },
    {
      country: 'Thailand',
      name: '地狱冬阴功',
      emoji: '🍜',
      desc: '所在地：泰国海边餐厅\n特征：酸辣鲜齐飞，海鲜也跟着流汗',
      roast: '一口下去，眼泪和汗水开始合唱。',
      searchQuery: '世界上最辣的食物：泰国地狱冬阴功',
    },
    {
      country: 'SouthKorea',
      name: '爆辣年糕火锅',
      emoji: '🥘',
      desc: '所在地：韩国夜宵店\n特征：辣酱厚到能当防火涂层',
      roast: '吃完后，嘴巴会申请工伤。',
      searchQuery: '世界上最辣的食物：韩国爆辣年糕火锅',
    },
    {
      country: 'Morocco',
      name: '辣味塔吉锅',
      emoji: '🍲',
      desc: '所在地：摩洛哥集市\n特征：香料和辣度都很有存在感',
      roast: '香得很认真，辣得也很认真。',
      searchQuery: '世界上最辣的食物：摩洛哥辣味塔吉锅',
    },
  ],
  weird: [
    {
      country: 'Japan',
      name: '新干线智能厕所',
      emoji: '🚽',
      desc: '所在地：日本新干线列车\n特征：按钮多到像在操作飞船',
      roast: '上个厕所前，先做一轮入职培训。',
      searchQuery: '世界上最奇葩的厕所：日本新干线智能厕所',
    },
    {
      country: 'UnitedKingdom',
      name: '悬崖边旅馆',
      emoji: '🏨',
      desc: '所在地：英国海岸悬崖\n特征：房间景色绝佳，心跳也绝佳',
      roast: '入住前先确认自己不恐高。',
      searchQuery: '世界上最奇葩的酒店：英国悬崖边旅馆',
    },
    {
      country: 'ChinaHongKong',
      name: '楼中楼迷你馆',
      emoji: '🏢',
      desc: '所在地：香港密集街区\n特征：空间小得很精致，转身都要预约',
      roast: '走两步就到窗边，站着就能看世界。',
      searchQuery: '世界上最奇葩的酒店：香港楼中楼迷你馆',
    },
    {
      country: 'Australia',
      name: '会跳舞的路牌',
      emoji: '🪧',
      desc: '所在地：澳大利亚公路旁\n特征：风一吹就像在热情打招呼',
      roast: '它不是指路，是在给你表演。',
      searchQuery: '世界上最奇葩的路牌：澳大利亚会跳舞的路牌',
    },
    {
      country: 'UnitedStates',
      name: '会说话的自动售货机',
      emoji: '🗣️',
      desc: '所在地：美国城市角落\n特征：买东西像在和客服对话',
      roast: '买一瓶水，像完成了一次社交。',
      searchQuery: '世界上最奇葩的自动售货机：美国会说话的自动售货机',
    },
  ],
  cute: [
    {
      country: 'NewZealand',
      name: '草坡小羊群',
      emoji: '🐑',
      desc: '所在地：新西兰牧场\n特征：毛茸茸得很认真，像天然抱枕',
      roast: '可爱到让人怀疑自己为什么要上班。',
      searchQuery: '世界上最可爱的动物：新西兰草坡小羊群',
    },
    {
      country: 'Sweden',
      name: '极地小狐狸',
      emoji: '🦊',
      desc: '所在地：瑞典雪林\n特征：毛色像刚调好的奶油',
      roast: '看一眼就想给它办身份证。',
      searchQuery: '世界上最可爱的动物：瑞典极地小狐狸',
    },
    {
      country: 'Canada',
      name: '湖边水獭',
      emoji: '🦦',
      desc: '所在地：加拿大湖区\n特征：一脸无辜，擅长把人哄笑',
      roast: '看它躺平，感觉自己也可以躺平。',
      searchQuery: '世界上最可爱的动物：加拿大湖边水獭',
    },
    {
      country: 'France',
      name: '窗台小猫',
      emoji: '🐱',
      desc: '所在地：法国老城街巷\n特征：优雅得像在审视艺术展',
      roast: '它只是看着你，你就开始自我反省。',
      searchQuery: '世界上最可爱的宠物：法国窗台小猫',
    },
    {
      country: 'Japan',
      name: '便利店小柴犬',
      emoji: '🐶',
      desc: '所在地：日本街角便利店\n特征：圆脸短腿，像刚上线的表情包',
      roast: '可爱得太过分，像在合法卖萌。',
      searchQuery: '世界上最可爱的动物：日本便利店小柴犬',
    },
  ],
  badFood: [
    {
      country: 'Sweden',
      name: '腌鲱鱼风味午餐',
      emoji: '🐟',
      desc: '所在地：瑞典餐桌\n特征：气味很有记忆点，适合勇者',
      roast: '还没吃，鼻子已经先投降了。',
      searchQuery: '世界上最难吃的食物：瑞典腌鲱鱼',
    },
    {
      country: 'UnitedStates',
      name: '甜腻棉花糖披萨',
      emoji: '🍕',
      desc: '所在地：美国派对餐桌\n特征：把甜和咸拧成一场事故',
      roast: '每一口都在挑战味觉边界。',
      searchQuery: '世界上最难吃的食物：美国棉花糖披萨',
    },
    {
      country: 'Peru',
      name: '过熟土豆泥宴',
      emoji: '🥔',
      desc: '所在地：秘鲁乡村小馆\n特征：口感安静，存在感也安静',
      roast: '像在吃一团沉默。',
      searchQuery: '世界上最难吃的食物：秘鲁过熟土豆泥',
    },
    {
      country: 'Egypt',
      name: '泡久的面包汤',
      emoji: '🍞',
      desc: '所在地：埃及家常厨房\n特征：软到失去主张',
      roast: '它不是难吃，是已经放弃抵抗。',
      searchQuery: '世界上最难吃的食物：埃及泡久的面包汤',
    },
    {
      country: 'Italy',
      name: '冷掉的酱汁面',
      emoji: '🍝',
      desc: '所在地：意大利夜宵桌\n特征：本来应该浪漫，结果有点倔强',
      roast: '面条没错，只是状态不太对。',
      searchQuery: '世界上最难吃的食物：意大利冷掉的酱汁面',
    },
  ],
  scenic: [
    {
      country: 'Chile',
      name: '安第斯雪峰',
      emoji: '🏔️',
      desc: '所在地：智利边境高地\n特征：空气稀薄，视野特别干净',
      roast: '站久一点，连呼吸都像在排队。',
      searchQuery: '世界上最高的地方：智利安第斯雪峰',
    },
    {
      country: 'Canada',
      name: '冰湖天际线',
      emoji: '🌊',
      desc: '所在地：加拿大北部湖区\n特征：水面像把天空复制了一份',
      roast: '太安静了，连拍照都不敢太大声。',
      searchQuery: '世界上最高的地方：加拿大冰湖天际线',
    },
    {
      country: 'Australia',
      name: '红沙平原',
      emoji: '🏜️',
      desc: '所在地：澳大利亚内陆\n特征：辽阔到会让人短暂失语',
      roast: '风景大得离谱，人显得很认真。',
      searchQuery: '世界上最高的地方：澳大利亚红沙平原',
    },
    {
      country: 'Greece',
      name: '悬崖白屋群',
      emoji: '🏘️',
      desc: '所在地：希腊海岛悬崖\n特征：白墙蓝海，像把明信片搬出来了',
      roast: '美得太标准，像自然界的模板答案。',
      searchQuery: '世界上最高的地方：希腊悬崖白屋群',
    },
    {
      country: 'Turkey',
      name: '热气球谷地',
      emoji: '🎈',
      desc: '所在地：土耳其山谷\n特征：清晨一抬头，天空就很热闹',
      roast: '这是风景，不是滤镜开太大。',
      searchQuery: '世界上最高的地方：土耳其热气球谷地',
    },
  ],
}

const categoryRules = [
  { key: 'spicy', tests: [/辣/, /咖喱/, /辣椒/] },
  { key: 'weird', tests: [/奇葩/, /厕所/, /酒店/, /法律/, /臭/, /恐怖/] },
  { key: 'cute', tests: [/可爱/, /治愈/, /浪漫/] },
  { key: 'badFood', tests: [/难吃/, /食物/, /甜点/, /面包/, /海鲜/, /饮料/, /街头小吃/] },
  { key: 'scenic', tests: [/最高的/, /山/, /湖/, /建筑/, /古老/, /神秘/] },
]

function inferCategory(query) {
  const text = (query || '').replace(/\s+/g, '')
  const hit = categoryRules.find(rule => rule.tests.some(re => re.test(text)))
  return hit ? hit.key : 'scenic'
}

function addCoordinates(items) {
  const counts = {}
  return items.map(item => {
    const coord = countryMap[item.country]
    if (!coord) return item
    const key = item.country
    const n = counts[key] || 0
    counts[key] = n + 1
    const angle = n * 2.5
    const offset = 1.5
    return {
      ...item,
      lat: coord[0] + offset * Math.sin(angle),
      lng: coord[1] + offset * Math.cos(angle),
    }
  })
}

export function buildLocalItems(query) {
  const primary = inferCategory(query)
  const ordered = [
    ...catalog[primary],
    ...catalog.spicy,
    ...catalog.weird,
    ...catalog.cute,
    ...catalog.badFood,
    ...catalog.scenic,
  ]
  const seen = new Set()
  const deduped = []

  for (const item of ordered) {
    const key = `${item.country}-${item.name}`
    if (seen.has(key)) continue
    seen.add(key)
    deduped.push({
      ...item,
      searchQuery: item.searchQuery || query,
    })
    if (deduped.length >= 24) break
  }

  return addCoordinates(deduped)
}

export { continentMap, countryContinent }
