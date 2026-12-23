// kkeai 对外公开商品目录（售价已与 https://shop.dosthrk.com 结算页保持同步）
export const CATEGORIES = [
  {
    "id": "all",
    "label": "全部商品",
    "short": "全部"
  },
  {
    "id": "ai",
    "label": "AI 工具与订阅",
    "short": "AI 工具"
  },
  {
    "id": "edu",
    "label": "开发者与教育权益",
    "short": "效率/教育"
  },
  {
    "id": "office",
    "label": "Office 与 OneDrive",
    "short": "办公/云盘"
  },
  {
    "id": "apple",
    "label": "Apple ID 与 iCloud",
    "short": "Apple ID"
  },
  {
    "id": "gv",
    "label": "Google Voice",
    "short": "Google Voice"
  },
  {
    "id": "gmail",
    "label": "Gmail 账号",
    "short": "Gmail"
  },
  {
    "id": "telegram",
    "label": "Telegram",
    "short": "Telegram"
  },
  {
    "id": "social",
    "label": "海外社媒账号",
    "short": "社媒账号"
  }
];

export const SCENARIOS = [
  {
    "id": "all",
    "label": "全部场景"
  },
  {
    "id": "ai-work",
    "label": "AI 编程与办公"
  },
  {
    "id": "ios",
    "label": "美区/外区 iOS 必备"
  },
  {
    "id": "student",
    "label": "设计师与学生优惠"
  },
  {
    "id": "overseas",
    "label": "出海注册与接码"
  },
  {
    "id": "brand-ops",
    "label": "海外社媒运营"
  }
];

export const DELIVERY_LABELS = {
  "auto": {
    "label": "自动发货",
    "cls": "badge-auto"
  },
  "manual": {
    "label": "人工处理",
    "cls": "badge-manual"
  },
  "hybrid": {
    "label": "自动/人工",
    "cls": "badge-hybrid"
  }
};

export const PRODUCTS = [
  {
    "id": 4,
    "sort": 1,
    "cat": "gv",
    "categoryLabel": "Google Voice",
    "categoryShort": "Google Voice",
    "name": "Google Voice（GV）｜稳定成品号",
    "price": 42.68,
    "skus": 3,
    "delivery": "auto",
    "scenarios": [
      "overseas"
    ],
    "desc": "含随机/免税区号等规格，适合日常注册海外服务与长期通信使用。",
    "note": "交付格式通常含 GV 号、Gmail、密码与两步验证指引，首次登录后建议尽快核对安全信息。",
    "featured": 0
  },
  {
    "id": 10,
    "sort": 2,
    "cat": "gv",
    "categoryLabel": "Google Voice",
    "categoryShort": "Google Voice",
    "name": "Google Voice（GV）｜超老超靓成品号",
    "price": 50.05,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "overseas"
    ],
    "desc": "年份较久且号码规则美观（如连号/夹心号），适合长期持有与品牌对外展示。",
    "note": "",
    "featured": 0
  },
  {
    "id": 49,
    "sort": 3,
    "cat": "gv",
    "categoryLabel": "Google Voice",
    "categoryShort": "Google Voice",
    "name": "Google Voice（GV）｜立转靓号 · 客服直接转移",
    "price": 97.68,
    "skus": 1,
    "delivery": "manual",
    "scenarios": [
      "overseas"
    ],
    "desc": "人工协助转移至指定符合条件的 Gmail，省去自行过户风控步骤。",
    "note": "",
    "featured": 2
  },
  {
    "id": 3,
    "sort": 4,
    "cat": "gv",
    "categoryLabel": "Google Voice",
    "categoryShort": "Google Voice",
    "name": "Google Voice（GV）｜账号代注册",
    "price": 60.5,
    "skus": 1,
    "delivery": "manual",
    "scenarios": [
      "overseas"
    ],
    "desc": "按需求协助完成 GV 申请流程，适合需要绑定自有邮箱的用户。",
    "note": "",
    "featured": 2
  },
  {
    "id": 57,
    "sort": 6,
    "cat": "gv",
    "categoryLabel": "Google Voice",
    "categoryShort": "Google Voice",
    "name": "超老永久号 · 1带1永久GV",
    "price": 209,
    "skus": 2,
    "delivery": "manual",
    "scenarios": [
      "overseas"
    ],
    "desc": "单 Google 账号携带 1 个免定期保号的长期 GV 号码，适合主力号使用。",
    "note": "",
    "featured": 2
  },
  {
    "id": 171,
    "sort": 11,
    "cat": "gv",
    "categoryLabel": "Google Voice",
    "categoryShort": "Google Voice",
    "name": "帮保号服务",
    "price": 4.29,
    "skus": 2,
    "delivery": "manual",
    "scenarios": [
      "overseas"
    ],
    "desc": "低门槛 GV 保号辅助服务，适合作为加购配件与复购触点。",
    "note": "",
    "featured": 1
  },
  {
    "id": 6,
    "sort": 13,
    "cat": "gmail",
    "categoryLabel": "Gmail 账号",
    "categoryShort": "Gmail",
    "name": "Gmail｜纯7位数字 · 超级靓前缀",
    "price": 16.5,
    "skus": 3,
    "delivery": "auto",
    "scenarios": [
      "overseas"
    ],
    "desc": "简短好记的 7 位纯数字前缀邮箱，适合个人长期备用或注册服务。",
    "note": "",
    "featured": 0
  },
  {
    "id": 9,
    "sort": 14,
    "cat": "gmail",
    "categoryLabel": "Gmail 账号",
    "categoryShort": "Gmail",
    "name": "Gmail｜账号代注册 · 可选前缀及指定环境",
    "price": 15.4,
    "skus": 1,
    "delivery": "manual",
    "scenarios": [
      "overseas"
    ],
    "desc": "支持指定前缀偏好与注册环境要求，减少新号异地风控。",
    "note": "",
    "featured": 0
  },
  {
    "id": 61,
    "sort": 10,
    "cat": "gmail",
    "categoryLabel": "Gmail 账号",
    "categoryShort": "Gmail",
    "name": "Gmail｜Gemini / GCP 专用号",
    "price": 17.6,
    "skus": 6,
    "delivery": "auto",
    "scenarios": [
      "ai-work",
      "overseas"
    ],
    "desc": "面向 Gemini 与 Google Cloud 体验场景筛选的 Gmail 账号，多规格可选。",
    "note": "",
    "featured": 0
  },
  {
    "id": 50,
    "sort": 15,
    "cat": "gmail",
    "categoryLabel": "Gmail 账号",
    "categoryShort": "Gmail",
    "name": "Gmail｜Google Voice（GV）注册专用号",
    "price": 19.8,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "overseas"
    ],
    "desc": "针对 GV 申请/转移链路挑选的专用 Gmail。",
    "note": "",
    "featured": 0
  },
  {
    "id": 105,
    "sort": 19,
    "cat": "gmail",
    "categoryLabel": "Gmail 账号",
    "categoryShort": "Gmail",
    "name": "Gmail｜美国IP注册 · 稳定可长期使用",
    "price": 14.3,
    "skus": 4,
    "delivery": "auto",
    "scenarios": [
      "overseas",
      "ai-work"
    ],
    "desc": "美区 IP 注册的稳定型 Gmail，适合注册海外软件、开发者平台与 AI 工具。",
    "note": "",
    "featured": 1
  },
  {
    "id": 104,
    "sort": 18,
    "cat": "gmail",
    "categoryLabel": "Gmail 账号",
    "categoryShort": "Gmail",
    "name": "Gmail｜混合IP注册 · 稳定可长期使用",
    "price": 12.1,
    "skus": 5,
    "delivery": "auto",
    "scenarios": [
      "overseas"
    ],
    "desc": "高性价比长期可用 Gmail，满足日常海外平台账号绑定需求。",
    "note": "",
    "featured": 1
  },
  {
    "id": 2,
    "sort": 21,
    "cat": "office",
    "categoryLabel": "Office 与 OneDrive",
    "categoryShort": "办公/云盘",
    "name": "Microsoft 365（Office）｜桌面版全套件激活",
    "price": 11,
    "skus": 2,
    "delivery": "auto",
    "scenarios": [
      "student",
      "ai-work"
    ],
    "desc": "Word / Excel / PowerPoint 桌面全套件激活，低门槛引流爆款。",
    "note": "",
    "featured": 1
  },
  {
    "id": 16,
    "sort": 23,
    "cat": "office",
    "categoryLabel": "Office 与 OneDrive",
    "categoryShort": "办公/云盘",
    "name": "Microsoft 365｜E5老全局管理号 · OneDrive + 桌面版激活",
    "price": 165,
    "skus": 1,
    "delivery": "manual",
    "scenarios": [
      "student",
      "ai-work"
    ],
    "desc": "老全局管理号，含 OneDrive 与桌面 Office 激活权益，当前库存偏紧。",
    "note": "",
    "featured": 2
  },
  {
    "id": 12,
    "sort": 24,
    "cat": "office",
    "categoryLabel": "Office 与 OneDrive",
    "categoryShort": "办公/云盘",
    "name": "Microsoft 365｜美国学校学生/校友权益 · OneDrive 100GB + Loop",
    "price": 12.1,
    "skus": 3,
    "delivery": "auto",
    "scenarios": [
      "student"
    ],
    "desc": "含 100GB OneDrive 云空间与 Loop 协作工具，适合日常轻办公与学习。",
    "note": "",
    "featured": 0
  },
  {
    "id": 14,
    "sort": 25,
    "cat": "office",
    "categoryLabel": "Office 与 OneDrive",
    "categoryShort": "办公/云盘",
    "name": "Microsoft 365｜美国大学教师权益 · OneDrive 100GB + Copilot + Loop",
    "price": 24.2,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "student",
      "ai-work"
    ],
    "desc": "含 Copilot 权益与 100GB OneDrive，比普通学生版更具卖点。",
    "note": "",
    "featured": 0
  },
  {
    "id": 17,
    "sort": 26,
    "cat": "telegram",
    "categoryLabel": "Telegram",
    "categoryShort": "Telegram",
    "name": "Telegram（TG）｜稳定新号 · 含短期会员",
    "price": 7.33,
    "skus": 3,
    "delivery": "auto",
    "scenarios": [
      "overseas"
    ],
    "desc": "即开即用的 TG 稳定新号，适合订阅资讯频道与日常出海沟通。",
    "note": "",
    "featured": 1
  },
  {
    "id": 18,
    "sort": 27,
    "cat": "telegram",
    "categoryLabel": "Telegram",
    "categoryShort": "Telegram",
    "name": "Telegram（TG）｜1–10年老号 · 稳定型",
    "price": 17.05,
    "skus": 3,
    "delivery": "auto",
    "scenarios": [
      "overseas",
      "brand-ops"
    ],
    "desc": "权重更高的年份老号，日常私聊与建群更不易受限。",
    "note": "",
    "featured": 0
  },
  {
    "id": 20,
    "sort": 29,
    "cat": "social",
    "categoryLabel": "海外社媒账号",
    "categoryShort": "社媒账号",
    "name": "Twitter / X｜过月老号",
    "price": 8.47,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "brand-ops",
      "overseas"
    ],
    "desc": "注册满一个月的 X 账号，适合关注 AI 与海外行业动态。",
    "note": "",
    "featured": 1
  },
  {
    "id": 114,
    "sort": 30,
    "cat": "social",
    "categoryLabel": "海外社媒账号",
    "categoryShort": "社媒账号",
    "name": "Twitter / X｜满年老号",
    "price": 13.42,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "brand-ops"
    ],
    "desc": "满年沉淀账号，适合个人品牌运营或内容互动。",
    "note": "",
    "featured": 0
  },
  {
    "id": 115,
    "sort": 31,
    "cat": "social",
    "categoryLabel": "海外社媒账号",
    "categoryShort": "社媒账号",
    "name": "Twitter / X｜2006–2015年老号",
    "price": 20.9,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "brand-ops"
    ],
    "desc": "早期年份 X 账号，适合对账号年限有要求的运营团队。",
    "note": "",
    "featured": 0
  },
  {
    "id": 176,
    "sort": 83,
    "cat": "social",
    "categoryLabel": "海外社媒账号",
    "categoryShort": "社媒账号",
    "name": "WhatsApp｜优质白号 · 含接码链接（可复接）",
    "price": 41.8,
    "skus": 3,
    "delivery": "auto",
    "scenarios": [
      "overseas",
      "brand-ops"
    ],
    "desc": "附带可复接验证链接，换机登录更省心，适合外贸沟通。",
    "note": "",
    "featured": 0
  },
  {
    "id": 240,
    "sort": 84,
    "cat": "social",
    "categoryLabel": "海外社媒账号",
    "categoryShort": "社媒账号",
    "name": "Discord（DC）｜半年老号",
    "price": 8.25,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "ai-work",
      "overseas"
    ],
    "desc": "适合加入 Midjourney、开源项目与海外 AI 社区。",
    "note": "",
    "featured": 1
  },
  {
    "id": 178,
    "sort": 85,
    "cat": "social",
    "categoryLabel": "海外社媒账号",
    "categoryShort": "社媒账号",
    "name": "Discord（DC）｜1–6年老号",
    "price": 28.6,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "ai-work",
      "brand-ops"
    ],
    "desc": "年份较长的 Discord 账号，社区发言与活动准入更稳。",
    "note": "",
    "featured": 0
  },
  {
    "id": 23,
    "sort": 86,
    "cat": "social",
    "categoryLabel": "海外社媒账号",
    "categoryShort": "社媒账号",
    "name": "LinkedIn（领英）｜美国IP老号",
    "price": 31.9,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "brand-ops",
      "overseas"
    ],
    "desc": "适合 B2B 外贸拓客与海外职场信息检索。",
    "note": "",
    "featured": 0
  },
  {
    "id": 32,
    "sort": 55,
    "cat": "apple",
    "categoryLabel": "Apple ID 与 iCloud",
    "categoryShort": "Apple ID",
    "name": "Apple ID｜美区账号 · 可下载APP · 未开通iCloud",
    "price": 8.47,
    "skus": 2,
    "delivery": "auto",
    "scenarios": [
      "ios",
      "ai-work"
    ],
    "desc": "用于 App Store 下载海外应用，未开 iCloud 更干净安全。",
    "note": "",
    "featured": 1
  },
  {
    "id": 33,
    "sort": 56,
    "cat": "apple",
    "categoryLabel": "Apple ID 与 iCloud",
    "categoryShort": "Apple ID",
    "name": "Apple ID｜日区账号 · 可下载APP · 未开通iCloud",
    "price": 8.47,
    "skus": 2,
    "delivery": "auto",
    "scenarios": [
      "ios"
    ],
    "desc": "适合下载日区游戏、应用与订阅日区服务。",
    "note": "",
    "featured": 1
  },
  {
    "id": 34,
    "sort": 57,
    "cat": "apple",
    "categoryLabel": "Apple ID 与 iCloud",
    "categoryShort": "Apple ID",
    "name": "Apple ID｜港区账号 · 可下载APP · 未开通iCloud",
    "price": 8.47,
    "skus": 2,
    "delivery": "auto",
    "scenarios": [
      "ios"
    ],
    "desc": "适合下载港台及国际版常用效率与金融工具。",
    "note": "",
    "featured": 1
  },
  {
    "id": 36,
    "sort": 60,
    "cat": "apple",
    "categoryLabel": "Apple ID 与 iCloud",
    "categoryShort": "Apple ID",
    "name": "Apple ID｜美区账号 · 含Shadowrocket（小火箭）",
    "price": 40.26,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "ios"
    ],
    "desc": "已购 Shadowrocket 正版应用的独立美区账号，高频刚需单品。",
    "note": "",
    "featured": 0
  },
  {
    "id": 147,
    "sort": 61,
    "cat": "apple",
    "categoryLabel": "Apple ID 与 iCloud",
    "categoryShort": "Apple ID",
    "name": "Apple ID｜美区账号 · 含Loon",
    "price": 43.45,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "ios"
    ],
    "desc": "含正版 Loon 的独立美区账号，规则与脚本生态丰富。",
    "note": "",
    "featured": 0
  },
  {
    "id": 149,
    "sort": 63,
    "cat": "apple",
    "categoryLabel": "Apple ID 与 iCloud",
    "categoryShort": "Apple ID",
    "name": "Apple ID｜美区账号 · 含Quantumult X（圈X）",
    "price": 60.5,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "ios"
    ],
    "desc": "含 Quantumult X 的独立美区账号，客单与口碑均较稳定。",
    "note": "",
    "featured": 0
  },
  {
    "id": 150,
    "sort": 64,
    "cat": "apple",
    "categoryLabel": "Apple ID 与 iCloud",
    "categoryShort": "Apple ID",
    "name": "iCloud｜200GB高级账户",
    "price": 30.8,
    "skus": 3,
    "delivery": "hybrid",
    "scenarios": [
      "ios"
    ],
    "desc": "大容量 iCloud 云空间订阅，多规格可选，适合照片与设备备份。",
    "note": "",
    "featured": 0
  },
  {
    "id": 43,
    "sort": 88,
    "cat": "edu",
    "categoryLabel": "开发者与教育权益",
    "categoryShort": "效率/教育",
    "name": "EDU教育邮箱｜随机大学",
    "price": 72.6,
    "skus": 8,
    "delivery": "auto",
    "scenarios": [
      "student"
    ],
    "desc": "8 档规格可选的教育邮箱，可用于合规申请各类高校软件权益。",
    "note": "",
    "featured": 2
  },
  {
    "id": 27,
    "sort": 89,
    "cat": "edu",
    "categoryLabel": "开发者与教育权益",
    "categoryShort": "效率/教育",
    "name": "Canva 可画｜团队高级版激活",
    "price": 11,
    "skus": 4,
    "delivery": "auto",
    "scenarios": [
      "student",
      "brand-ops"
    ],
    "desc": "高频刚需设计工具，成本低、理解门槛低，极适合作为引流爆款。",
    "note": "",
    "featured": 1
  },
  {
    "id": 29,
    "sort": 48,
    "cat": "edu",
    "categoryLabel": "开发者与教育权益",
    "categoryShort": "效率/教育",
    "name": "JetBrains｜全套件激活 · 1年",
    "price": 28.05,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "student",
      "ai-work"
    ],
    "desc": "覆盖 IDEA / PyCharm / WebStorm / GoLand 等全套 IDE，程序员复购率高。",
    "note": "",
    "featured": 0
  },
  {
    "id": 141,
    "sort": 49,
    "cat": "edu",
    "categoryLabel": "开发者与教育权益",
    "categoryShort": "效率/教育",
    "name": "Shapr3D Pro｜1年",
    "price": 41.47,
    "skus": 1,
    "delivery": "hybrid",
    "scenarios": [
      "student"
    ],
    "desc": "iPad 与桌面端 3D 建模专业版，库存实时波动，下单前可先确认可用情况。",
    "note": "",
    "featured": 0
  },
  {
    "id": 142,
    "sort": 50,
    "cat": "edu",
    "categoryLabel": "开发者与教育权益",
    "categoryShort": "效率/教育",
    "name": "Wispr Flow｜EDU学生版 · 1年官方激活",
    "price": 60.5,
    "skus": 1,
    "delivery": "manual",
    "scenarios": [
      "ai-work",
      "student"
    ],
    "desc": "热门 AI 语音输入工具年度权益，差异化强、容易做内容种草。",
    "note": "",
    "featured": 0
  },
  {
    "id": 143,
    "sort": 51,
    "cat": "edu",
    "categoryLabel": "开发者与教育权益",
    "categoryShort": "效率/教育",
    "name": "Miro EDU｜教育版 · 使用期限见详情",
    "price": 22,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "student",
      "ai-work"
    ],
    "desc": "团队白板与流程图协作工具教育版，适合产品经理与设计师。",
    "note": "",
    "featured": 0
  },
  {
    "id": 144,
    "sort": 53,
    "cat": "edu",
    "categoryLabel": "开发者与教育权益",
    "categoryShort": "效率/教育",
    "name": ".ME / .TECH｜域名注册 · 1年",
    "price": 13.2,
    "skus": 2,
    "delivery": "manual",
    "scenarios": [
      "student",
      "ai-work"
    ],
    "desc": "适合个人作品集、开源项目展示页或独立开发者 Demo 域名。",
    "note": "",
    "featured": 1
  },
  {
    "id": 151,
    "sort": 91,
    "cat": "ai",
    "categoryLabel": "AI 工具与订阅",
    "categoryShort": "AI 工具",
    "name": "接码｜Codex / Claude / Cursor / Gemini / Muse / PayPal",
    "price": 2.75,
    "skus": 6,
    "delivery": "hybrid",
    "scenarios": [
      "ai-work",
      "overseas"
    ],
    "desc": "AI 工具注册验证接码，客单低、搜索流量大，能带动主订阅转化。",
    "note": "支持多种常用平台注册验证，请先确认对应规格后再下单。",
    "featured": 1
  },
  {
    "id": 42,
    "sort": 65,
    "cat": "ai",
    "categoryLabel": "AI 工具与订阅",
    "categoryShort": "AI 工具",
    "name": "Codex｜Plus & Pro体验/稳定成品号",
    "price": 16.5,
    "skus": 5,
    "delivery": "auto",
    "scenarios": [
      "ai-work"
    ],
    "desc": "含多档体验与稳定规格，满足不同预算的代码与对话需求。",
    "note": "多档规格可选，建议优先选择稳定版本获得更佳体验。",
    "featured": 0
  },
  {
    "id": 154,
    "sort": 66,
    "cat": "ai",
    "categoryLabel": "AI 工具与订阅",
    "categoryShort": "AI 工具",
    "name": "Codex｜Plus / Pro正价个人代充",
    "price": 134.2,
    "skus": 4,
    "delivery": "manual",
    "scenarios": [
      "ai-work"
    ],
    "desc": "使用自有账号正价代充，稳定性与口碑远高于共享/日抛号。",
    "note": "",
    "featured": 2
  },
  {
    "id": 155,
    "sort": 67,
    "cat": "ai",
    "categoryLabel": "AI 工具与订阅",
    "categoryShort": "AI 工具",
    "name": "Codex｜使用额度充值",
    "price": 86.9,
    "skus": 6,
    "delivery": "manual",
    "scenarios": [
      "ai-work"
    ],
    "desc": "按额度补充调用能力，适合高频开发者与团队按需续费。",
    "note": "",
    "featured": 0
  },
  {
    "id": 156,
    "sort": 68,
    "cat": "ai",
    "categoryLabel": "AI 工具与订阅",
    "categoryShort": "AI 工具",
    "name": "Claude｜个人普通成品号",
    "price": 3.19,
    "skus": 1,
    "delivery": "auto",
    "scenarios": [
      "ai-work"
    ],
    "desc": "低门槛体验 Claude 的独立普通号，适合引导试用与私域沉淀。",
    "note": "",
    "featured": 1
  },
  {
    "id": 157,
    "sort": 69,
    "cat": "ai",
    "categoryLabel": "AI 工具与订阅",
    "categoryShort": "AI 工具",
    "name": "Claude Pro / Max / Ultra｜个人成品号",
    "price": 304.7,
    "skus": 3,
    "delivery": "manual",
    "scenarios": [
      "ai-work"
    ],
    "desc": "高阶独立订阅成品号，适合重度使用与专业协作场景。",
    "note": "",
    "featured": 2
  },
  {
    "id": 158,
    "sort": 70,
    "cat": "ai",
    "categoryLabel": "AI 工具与订阅",
    "categoryShort": "AI 工具",
    "name": "Claude Pro / Max / Ultra｜正价个人代充",
    "price": 176,
    "skus": 3,
    "delivery": "manual",
    "scenarios": [
      "ai-work"
    ],
    "desc": "面向自有账号的正价代充方案，复购黏性与信任度最高。",
    "note": "",
    "featured": 2
  },
  {
    "id": 161,
    "sort": 72,
    "cat": "ai",
    "categoryLabel": "AI 工具与订阅",
    "categoryShort": "AI 工具",
    "name": "Gemini Pro｜成品号 / 代开",
    "price": 64.9,
    "skus": 2,
    "delivery": "hybrid",
    "scenarios": [
      "ai-work"
    ],
    "desc": "热门多模态 AI 订阅，支持成品号或按需代开。",
    "note": "",
    "featured": 0
  },
  {
    "id": 163,
    "sort": 74,
    "cat": "ai",
    "categoryLabel": "AI 工具与订阅",
    "categoryShort": "AI 工具",
    "name": "Grok｜稳定月抛成品号",
    "price": 53.9,
    "skus": 4,
    "delivery": "auto",
    "scenarios": [
      "ai-work"
    ],
    "desc": "按月使用的 Grok 订阅成品号，适合关注实时资讯与多模型对比的用户。",
    "note": "",
    "featured": 0
  },
  {
    "id": 164,
    "sort": 75,
    "cat": "ai",
    "categoryLabel": "AI 工具与订阅",
    "categoryShort": "AI 工具",
    "name": "Muse AI｜独享成品号",
    "price": 2.2,
    "skus": 2,
    "delivery": "auto",
    "scenarios": [
      "ai-work"
    ],
    "desc": "低价尝鲜 AI 工具，适合配合内容引流与满赠活动。",
    "note": "",
    "featured": 1
  }
];
