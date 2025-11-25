import { LocationNode, Region } from './types';

// Coordinate system: ViewBox 0 0 1200 600
// East (China) is on the Right, West (Europe) is on the Left.

// Simplified SVG Path representing Eurasia landmass roughly aligning with the nodes
// This is an artistic approximation for the visualization.
export const LAND_SVG_PATH = `
  M -50,0 L 1250,0 L 1250,650 L 1000,550 C 900,580 850,500 750,480 C 650,460 600,550 500,500 
  C 450,480 400,450 350,460 C 320,470 300,550 250,500 C 220,450 200,420 150,400 
  C 120,420 80,450 50,400 C 20,380 0,450 -50,450 Z
  M 180,200 C 220,180 250,220 230,240 C 200,260 160,220 180,200 Z 
  M 420,220 C 460,220 460,280 420,280 C 380,280 380,220 420,220 Z
`;
// Note: The M commands after Z are "holes" for Black Sea and Caspian Sea roughly. 
// Actually standard SVG fills rules (evenodd) handle holes better if drawn counter-clockwise, 
// but for simplicity we might just draw blue shapes on top for seas in the component.

// We will render seas as separate shapes for better control
export const SEA_SHAPES = [
  { name: "地中海", path: "M 0,450 C 50,400 150,380 200,320 L 150,300 C 100,320 50,350 0,350 Z" }, // Mediterranean (rough)
  { name: "黑海", path: "M 190,210 C 230,200 250,230 220,250 C 190,240 180,220 190,210 Z" }, // Black Sea
  { name: "里海", path: "M 410,240 C 440,230 450,290 410,300 C 390,280 390,250 410,240 Z" }, // Caspian Sea
  { name: "波斯湾", path: "M 320,480 C 350,440 380,460 400,500 L 320,500 Z" } // Persian Gulf
];

export const MAP_COUNTRY_LABELS = [
  { name: "中国 (大唐)", x: 950, y: 220, region: Region.CHINA, fontSize: 40 },
  { name: "突厥汗国", x: 650, y: 200, region: Region.CENTRAL_ASIA, fontSize: 30 },
  { name: "波斯 (萨珊)", x: 400, y: 420, region: Region.WEST_ASIA, fontSize: 32 },
  { name: "阿拉伯", x: 250, y: 500, region: Region.WEST_ASIA, fontSize: 32 },
  { name: "东罗马帝国", x: 100, y: 220, region: Region.EUROPE, fontSize: 30 },
  { name: "天竺 (印度)", x: 600, y: 550, region: Region.CENTRAL_ASIA, fontSize: 30 }, // Just a hint at bottom
];

export const SILK_ROAD_NODES: LocationNode[] = [
  {
    id: 'xian',
    name: "西安 (陕西)",
    x: 1050,
    y: 350,
    region: Region.CHINA,
    description: "丝绸之路的宏伟起点，汉唐古都，东西方文明交汇之处。",
    landmarks: ["秦始皇兵马俑", "大雁塔", "大明宫遗址"],
    products: [
      { name: "丝绸", icon: "🧣", description: "西方珍视的豪华织物。" },
      { name: "瓷器", icon: "⚱️", description: "精美的陶瓷工艺品。" },
      { name: "茶叶", icon: "🍵", description: "紧压茶砖，便于运输。" }
    ]
  },
  {
    id: 'lanzhou',
    name: "兰州 (甘肃)",
    x: 950,
    y: 320,
    region: Region.CHINA,
    description: "黄河穿越而过的“金城”，河西走廊的咽喉要道。",
    landmarks: ["白塔山", "黄河水车博览园"],
    products: [
      { name: "羊毛制品", icon: "🧶", description: "耐用的保暖毛织品。" },
      { name: "彩陶", icon: "🏺", description: "马家窑文化彩陶。" }
    ]
  },
  {
    id: 'dunhuang',
    name: "敦煌 (甘肃)",
    x: 850,
    y: 280,
    region: Region.CHINA,
    description: "沙漠中的璀璨明珠，佛教艺术的宝库。",
    landmarks: ["莫高窟", "鸣沙山月牙泉", "玉门关"],
    products: [
      { name: "瓜果", icon: "🍈", description: "沙漠中的甜蜜馈赠。" },
      { name: "佛经卷轴", icon: "📜", description: "珍贵的宗教文献。" }
    ]
  },
  {
    id: 'kashgar',
    name: "喀什 (新疆)",
    x: 720,
    y: 300,
    region: Region.CHINA,
    description: "帕米尔高原下的重镇，丝路南北道的交汇点。",
    landmarks: ["艾提尕尔清真寺", "喀什古城", "香妃园"],
    products: [
      { name: "香料", icon: "🌶️", description: "藏红花与胡椒。" },
      { name: "和田玉", icon: "📿", description: "温润的珍贵玉石。" },
      { name: "干果", icon: "🍇", description: "葡萄干与巴旦木。" }
    ]
  },
  {
    id: 'samarkand',
    name: "撒马尔罕 (乌兹别克斯坦)",
    x: 580,
    y: 320,
    region: Region.CENTRAL_ASIA,
    description: "丝绸之路的明珠，以其蓝色瓷砖建筑和天文学成就闻名。",
    landmarks: ["雷吉斯坦广场", "夏伊辛达陵墓群"],
    products: [
      { name: "撒马尔罕纸", icon: "📄", description: "源自中国的造纸术在此发扬。" },
      { name: "地毯", icon: "🕸️", description: "精美繁复的编织地毯。" }
    ]
  },
  {
    id: 'bukhara',
    name: "布哈拉 (乌兹别克斯坦)",
    x: 520,
    y: 340,
    region: Region.CENTRAL_ASIA,
    description: "神圣的城市，古代贸易、学术与宗教中心。",
    landmarks: ["卡扬宣礼塔", "雅克城堡"],
    products: [
      { name: "皮草", icon: "🧥", description: "用于贸易的保暖皮衣。" },
      { name: "棉花", icon: "☁️", description: "白色的黄金。" }
    ]
  },
  {
    id: 'tehran',
    name: "雷伊/德黑兰 (伊朗)",
    x: 400,
    y: 360,
    region: Region.WEST_ASIA,
    description: "达马万德山脚下的古城，历史上兵家必争之地。",
    landmarks: ["图格鲁尔塔", "切什梅阿里泉"],
    products: [
      { name: "金属工艺", icon: "⚔️", description: "精良的钢材与银器。" },
      { name: "藏红花", icon: "🌸", description: "被称为红金的珍贵香料。" }
    ]
  },
  {
    id: 'baghdad',
    name: "巴格达 (伊拉克)",
    x: 300,
    y: 380,
    region: Region.WEST_ASIA,
    description: "智慧之屋的所在地，古代世界的科学与学习中心。",
    landmarks: ["智慧宫遗址", "阿拔斯宫"],
    products: [
      { name: "玻璃制品", icon: "🍷", description: "精致的玻璃艺术。" },
      { name: "椰枣", icon: "🌴", description: "沙漠的主食。" }
    ]
  },
  {
    id: 'antioch',
    name: "安条克 (土耳其)",
    x: 220,
    y: 320,
    region: Region.WEST_ASIA,
    description: "奥龙特斯河畔的希腊古城，早期基督教的摇篮。",
    landmarks: ["圣彼得洞穴教堂", "奥龙特斯河"],
    products: [
      { name: "橄榄油", icon: "🫒", description: "地中海的液体黄金。" },
      { name: "月桂皂", icon: "🧼", description: "天然手工皂。" }
    ]
  },
  {
    id: 'constantinople',
    name: "君士坦丁堡 (土耳其)",
    x: 180,
    y: 260,
    region: Region.EUROPE,
    description: "连接欧亚的门户，拜占庭帝国的辉煌都城。",
    landmarks: ["圣索菲亚大教堂", "狄奥多西城墙"],
    products: [
      { name: "金币", icon: "💰", description: "拜占庭索利都斯金币。" },
      { name: "马赛克", icon: "🖼️", description: "精美的镶嵌艺术。" }
    ]
  },
  {
    id: 'rome',
    name: "罗马 (意大利)",
    x: 50,
    y: 280,
    region: Region.EUROPE,
    description: "丝绸之路的终极目的地，罗马帝国的中心。",
    landmarks: ["斗兽场", "古罗马广场"],
    products: [
      { name: "葡萄酒", icon: "🍇", description: "罗马佳酿。" },
      { name: "玻璃器皿", icon: "🏺", description: "精细的罗马玻璃。" }
    ]
  }
];

export const REGION_COLORS = {
  [Region.CHINA]: "#ef4444", // Red-500
  [Region.CENTRAL_ASIA]: "#f59e0b", // Amber-500
  [Region.WEST_ASIA]: "#10b981", // Emerald-500
  [Region.EUROPE]: "#3b82f6", // Blue-500
};