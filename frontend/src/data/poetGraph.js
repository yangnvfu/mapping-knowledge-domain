/**
 * 诗人知识图谱数据（由 tools/build_poet_graph.py 生成，请勿手改）
 *
 * 节点 id 直接复用诗人库 poets-index.json 的真实 id（如 P0002），
 * 这样从诗人卡片点「知识图谱」时聚焦才能命中对应节点。
 * 维护几十位著名唐代诗人的关系：好友 / 兄弟 / 同流派 / 祖籍 / 擅长体裁 / 涉题材等。
 * 体裁、标签、代表作均来自诗人小卡同源的详情分片（genres / poemTags / majorWorks），
 * 全为唐代诗人故不设朝代实体。标签不再按数量裁剪，卡片上有就进图谱。
 * 体裁为格律形式（五/七言律绝）与乐府体（相和歌辞等曲调名已归一为「乐府」）；
 * 标签节点按诗人小卡的语义分层（poem_tag_taxonomy）分别归入
 * 题材 / 地名名胜 / 时令天象 / 节日民俗 / 植物花卉 / 动物 / 情感主题 / 表达方式 等类别，
 * 不再把节气、地名混在「题材」里。
 */

export const POET_CATEGORIES = [
  {
    "name": "诗人",
    "key": "Poet",
    "color": "#e8834a"
  },
  {
    "name": "流派",
    "key": "School",
    "color": "#7b6fb0"
  },
  {
    "name": "祖籍",
    "key": "Origin",
    "color": "#4a8f6b"
  },
  {
    "name": "体裁",
    "key": "Genre",
    "color": "#b07aa1"
  },
  {
    "name": "代表作",
    "key": "Work",
    "color": "#d08a4a"
  },
  {
    "name": "题材",
    "key": "Theme",
    "color": "#4d9fb5"
  },
  {
    "name": "载体",
    "key": "Carrier",
    "color": "#9c8a6b"
  },
  {
    "name": "表达方式",
    "key": "Expression",
    "color": "#7f9e7a"
  },
  {
    "name": "风格",
    "key": "Style",
    "color": "#b07aa1"
  },
  {
    "name": "体式",
    "key": "Form",
    "color": "#8f8fbf"
  },
  {
    "name": "时令天象",
    "key": "Season",
    "color": "#6ba3c7"
  },
  {
    "name": "节日民俗",
    "key": "Festival",
    "color": "#c78f6b"
  },
  {
    "name": "植物花卉",
    "key": "Plant",
    "color": "#7aa86b"
  },
  {
    "name": "动物",
    "key": "Animal",
    "color": "#b58f5a"
  },
  {
    "name": "地名名胜",
    "key": "Place",
    "color": "#6b8f9c"
  },
  {
    "name": "情感主题",
    "key": "Emotion",
    "color": "#c07b8f"
  },
  {
    "name": "人物",
    "key": "Role",
    "color": "#a8805a"
  },
  {
    "name": "生活场景",
    "key": "Life",
    "color": "#8f9e6b"
  },
  {
    "name": "其他",
    "key": "Tag",
    "color": "#8a8a8a"
  }
]

export const poetNodes = [
  {
    "id": "P0002",
    "name": "李白",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0002.jpg"
  },
  {
    "id": "P0001",
    "name": "杜甫",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0001.jpg"
  },
  {
    "id": "P0025",
    "name": "王维",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0025.jpg"
  },
  {
    "id": "P0045",
    "name": "孟浩然",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0045.jpg"
  },
  {
    "id": "P0000",
    "name": "白居易",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0000.jpg"
  },
  {
    "id": "P0005",
    "name": "元稹",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0005.jpg"
  },
  {
    "id": "P0003",
    "name": "刘禹锡",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0003.jpg"
  },
  {
    "id": "P0065",
    "name": "柳宗元",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0065.jpg"
  },
  {
    "id": "P0019",
    "name": "韩愈",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0019.jpg"
  },
  {
    "id": "P0020",
    "name": "孟郊",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0020.jpg"
  },
  {
    "id": "P0023",
    "name": "贾岛",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0023.jpg"
  },
  {
    "id": "P0042",
    "name": "李贺",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0042.jpg"
  },
  {
    "id": "P0049",
    "name": "高适",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0049.jpg"
  },
  {
    "id": "P0021",
    "name": "岑参",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0021.jpg"
  },
  {
    "id": "P0060",
    "name": "王昌龄",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0060.jpg"
  },
  {
    "id": "P0418",
    "name": "王之涣",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0418.jpg"
  },
  {
    "id": "P0092",
    "name": "李颀",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0092.jpg"
  },
  {
    "id": "P0140",
    "name": "常建",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0140.jpg"
  },
  {
    "id": "P0009",
    "name": "韦应物",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0009.jpg"
  },
  {
    "id": "P0216",
    "name": "裴迪",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0216.jpg"
  },
  {
    "id": "P0052",
    "name": "张九龄",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0052.jpg"
  },
  {
    "id": "P0091",
    "name": "陈子昂",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0091.jpg"
  },
  {
    "id": "P0245",
    "name": "贺知章",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0245.jpg"
  },
  {
    "id": "P0145",
    "name": "崔颢",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0145.jpg"
  },
  {
    "id": "P0103",
    "name": "王勃",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0103.jpg"
  },
  {
    "id": "P0193",
    "name": "杨炯",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0193.jpg"
  },
  {
    "id": "P0095",
    "name": "卢照邻",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0095.jpg"
  },
  {
    "id": "P0085",
    "name": "骆宾王",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0085.jpg"
  },
  {
    "id": "P0008",
    "name": "李商隐",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0008.jpg"
  },
  {
    "id": "P0011",
    "name": "杜牧",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0011.jpg"
  },
  {
    "id": "P0028",
    "name": "温庭筠",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0028.jpg"
  },
  {
    "id": "P0033",
    "name": "韦庄",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0033.jpg"
  },
  {
    "id": "P0164",
    "name": "冯延巳",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0164.jpg"
  },
  {
    "id": "P0017",
    "name": "张籍",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0017.jpg"
  },
  {
    "id": "P0010",
    "name": "王建",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0010.jpg"
  },
  {
    "id": "P0088",
    "name": "李绅",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0088.jpg"
  },
  {
    "id": "P0376",
    "name": "王缙",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0376.jpg"
  },
  {
    "id": "P0440",
    "name": "白行简",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0440.jpg"
  },
  {
    "id": "P0014",
    "name": "刘长卿",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0014.jpg"
  },
  {
    "id": "P0691",
    "name": "张若虚",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0691.jpg"
  },
  {
    "id": "P0157",
    "name": "张继",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0157.jpg"
  },
  {
    "id": "P0036",
    "name": "杜荀鹤",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0036.jpg"
  },
  {
    "id": "P0015",
    "name": "皎然",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0015.jpg"
  },
  {
    "id": "P0096",
    "name": "元结",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0096.jpg"
  },
  {
    "id": "P0064",
    "name": "李益",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0064.jpg"
  },
  {
    "id": "P0012",
    "name": "钱起",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0012.jpg"
  },
  {
    "id": "P0032",
    "name": "卢纶",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0032.jpg"
  },
  {
    "id": "P0074",
    "name": "韩翃",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0074.jpg"
  },
  {
    "id": "P0070",
    "name": "司空曙",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": "/avatars/P0070.jpg"
  },
  {
    "id": "s1",
    "name": "浪漫主义",
    "label": "School",
    "category": 1
  },
  {
    "id": "s2",
    "name": "现实主义",
    "label": "School",
    "category": 1
  },
  {
    "id": "s3",
    "name": "山水田园",
    "label": "School",
    "category": 1
  },
  {
    "id": "s4",
    "name": "边塞诗派",
    "label": "School",
    "category": 1
  },
  {
    "id": "s5",
    "name": "新乐府",
    "label": "School",
    "category": 1
  },
  {
    "id": "s6",
    "name": "韩孟诗派",
    "label": "School",
    "category": 1
  },
  {
    "id": "s7",
    "name": "花间词派",
    "label": "School",
    "category": 1
  },
  {
    "id": "s8",
    "name": "初唐四杰",
    "label": "School",
    "category": 1
  },
  {
    "id": "s9",
    "name": "大历十才子",
    "label": "School",
    "category": 1
  },
  {
    "id": "o1",
    "name": "陇西",
    "label": "Origin",
    "category": 2
  },
  {
    "id": "o2",
    "name": "河南巩县",
    "label": "Origin",
    "category": 2
  },
  {
    "id": "o3",
    "name": "太原",
    "label": "Origin",
    "category": 2
  },
  {
    "id": "o4",
    "name": "襄阳",
    "label": "Origin",
    "category": 2
  },
  {
    "id": "o5",
    "name": "昌黎",
    "label": "Origin",
    "category": 2
  },
  {
    "id": "o6",
    "name": "河东",
    "label": "Origin",
    "category": 2
  },
  {
    "id": "o7",
    "name": "洛阳",
    "label": "Origin",
    "category": 2
  },
  {
    "id": "o8",
    "name": "京兆",
    "label": "Origin",
    "category": 2
  },
  {
    "id": "o9",
    "name": "怀州",
    "label": "Origin",
    "category": 2
  },
  {
    "id": "g1",
    "name": "七言绝句",
    "label": "Genre",
    "category": 3
  },
  {
    "id": "g2",
    "name": "五言律诗",
    "label": "Genre",
    "category": 3
  },
  {
    "id": "g3",
    "name": "五言绝句",
    "label": "Genre",
    "category": 3
  },
  {
    "id": "g4",
    "name": "七言律诗",
    "label": "Genre",
    "category": 3
  },
  {
    "id": "g5",
    "name": "乐府",
    "label": "Genre",
    "category": 3
  },
  {
    "id": "w1",
    "name": "将进酒",
    "label": "Work",
    "category": 4,
    "poet": "李白",
    "work": true
  },
  {
    "id": "w2",
    "name": "关山月",
    "label": "Work",
    "category": 4,
    "poet": "李白",
    "work": true
  },
  {
    "id": "w3",
    "name": "蜀道难",
    "label": "Work",
    "category": 4,
    "poet": "李白",
    "work": true
  },
  {
    "id": "w4",
    "name": "清平调",
    "label": "Work",
    "category": 4,
    "poet": "李白",
    "work": true
  },
  {
    "id": "w5",
    "name": "行路难",
    "label": "Work",
    "category": 4,
    "poet": "李白",
    "work": true
  },
  {
    "id": "w6",
    "name": "长相思",
    "label": "Work",
    "category": 4,
    "poet": "李白",
    "work": true
  },
  {
    "id": "w7",
    "name": "玉阶怨",
    "label": "Work",
    "category": 4,
    "poet": "李白",
    "work": true
  },
  {
    "id": "w8",
    "name": "静夜思",
    "label": "Work",
    "category": 4,
    "poet": "李白",
    "work": true
  },
  {
    "id": "w9",
    "name": "月夜",
    "label": "Work",
    "category": 4,
    "poet": "杜甫",
    "work": true
  },
  {
    "id": "w10",
    "name": "春望",
    "label": "Work",
    "category": 4,
    "poet": "杜甫",
    "work": true
  },
  {
    "id": "w11",
    "name": "春宿左省",
    "label": "Work",
    "category": 4,
    "poet": "杜甫",
    "work": true
  },
  {
    "id": "w12",
    "name": "月夜忆舍弟",
    "label": "Work",
    "category": 4,
    "poet": "杜甫",
    "work": true
  },
  {
    "id": "w13",
    "name": "天末忆李白",
    "label": "Work",
    "category": 4,
    "poet": "杜甫",
    "work": true
  },
  {
    "id": "w14",
    "name": "蜀相",
    "label": "Work",
    "category": 4,
    "poet": "杜甫",
    "work": true
  },
  {
    "id": "w15",
    "name": "客至",
    "label": "Work",
    "category": 4,
    "poet": "杜甫",
    "work": true
  },
  {
    "id": "w16",
    "name": "野望",
    "label": "Work",
    "category": 4,
    "poet": "杜甫",
    "work": true
  },
  {
    "id": "w17",
    "name": "送别",
    "label": "Work",
    "category": 4,
    "poet": "王维",
    "work": true
  },
  {
    "id": "w18",
    "name": "送綦毋潜落第还乡",
    "label": "Work",
    "category": 4,
    "poet": "王维",
    "work": true
  },
  {
    "id": "w19",
    "name": "青溪",
    "label": "Work",
    "category": 4,
    "poet": "王维",
    "work": true
  },
  {
    "id": "w20",
    "name": "渭川田家",
    "label": "Work",
    "category": 4,
    "poet": "王维",
    "work": true
  },
  {
    "id": "w21",
    "name": "西施咏",
    "label": "Work",
    "category": 4,
    "poet": "王维",
    "work": true
  },
  {
    "id": "w22",
    "name": "老将行",
    "label": "Work",
    "category": 4,
    "poet": "王维",
    "work": true
  },
  {
    "id": "w23",
    "name": "桃源行",
    "label": "Work",
    "category": 4,
    "poet": "王维",
    "work": true
  },
  {
    "id": "w24",
    "name": "洛阳女儿行",
    "label": "Work",
    "category": 4,
    "poet": "王维",
    "work": true
  },
  {
    "id": "w25",
    "name": "秋登兰山寄张五",
    "label": "Work",
    "category": 4,
    "poet": "孟浩然",
    "work": true
  },
  {
    "id": "w26",
    "name": "夏日南亭怀辛大",
    "label": "Work",
    "category": 4,
    "poet": "孟浩然",
    "work": true
  },
  {
    "id": "w27",
    "name": "宿业师山房期丁大不至",
    "label": "Work",
    "category": 4,
    "poet": "孟浩然",
    "work": true
  },
  {
    "id": "w28",
    "name": "夜归鹿门山歌",
    "label": "Work",
    "category": 4,
    "poet": "孟浩然",
    "work": true
  },
  {
    "id": "w29",
    "name": "望洞庭湖赠张丞相",
    "label": "Work",
    "category": 4,
    "poet": "孟浩然",
    "work": true
  },
  {
    "id": "w30",
    "name": "秦中感秋寄远上人",
    "label": "Work",
    "category": 4,
    "poet": "孟浩然",
    "work": true
  },
  {
    "id": "w31",
    "name": "宿桐庐江寄广陵旧游",
    "label": "Work",
    "category": 4,
    "poet": "孟浩然",
    "work": true
  },
  {
    "id": "w32",
    "name": "早寒江上有怀",
    "label": "Work",
    "category": 4,
    "poet": "孟浩然",
    "work": true
  },
  {
    "id": "w33",
    "name": "后宫词",
    "label": "Work",
    "category": 4,
    "poet": "白居易",
    "work": true
  },
  {
    "id": "w34",
    "name": "长恨歌",
    "label": "Work",
    "category": 4,
    "poet": "白居易",
    "work": true
  },
  {
    "id": "w35",
    "name": "琵琶引",
    "label": "Work",
    "category": 4,
    "poet": "白居易",
    "work": true
  },
  {
    "id": "w36",
    "name": "赋得古原草送别",
    "label": "Work",
    "category": 4,
    "poet": "白居易",
    "work": true
  },
  {
    "id": "w37",
    "name": "问刘十九",
    "label": "Work",
    "category": 4,
    "poet": "白居易",
    "work": true
  },
  {
    "id": "w38",
    "name": "遣悲怀",
    "label": "Work",
    "category": 4,
    "poet": "元稹",
    "work": true
  },
  {
    "id": "w39",
    "name": "行宫",
    "label": "Work",
    "category": 4,
    "poet": "元稹",
    "work": true
  },
  {
    "id": "w40",
    "name": "将进酒",
    "label": "Work",
    "category": 4,
    "poet": "元稹",
    "work": true
  },
  {
    "id": "w41",
    "name": "芳树",
    "label": "Work",
    "category": 4,
    "poet": "元稹",
    "work": true
  },
  {
    "id": "w42",
    "name": "·董逃行",
    "label": "Work",
    "category": 4,
    "poet": "元稹",
    "work": true
  },
  {
    "id": "w43",
    "name": "·当来日大难",
    "label": "Work",
    "category": 4,
    "poet": "元稹",
    "work": true
  },
  {
    "id": "w44",
    "name": "·决绝词三首 其",
    "label": "Work",
    "category": 4,
    "poet": "元稹",
    "work": true
  },
  {
    "id": "w45",
    "name": "·估客乐",
    "label": "Work",
    "category": 4,
    "poet": "元稹",
    "work": true
  },
  {
    "id": "w46",
    "name": "蜀先主庙",
    "label": "Work",
    "category": 4,
    "poet": "刘禹锡",
    "work": true
  },
  {
    "id": "w47",
    "name": "西塞山怀古",
    "label": "Work",
    "category": 4,
    "poet": "刘禹锡",
    "work": true
  },
  {
    "id": "w48",
    "name": "金陵五题 乌衣巷",
    "label": "Work",
    "category": 4,
    "poet": "刘禹锡",
    "work": true
  },
  {
    "id": "w49",
    "name": "和乐天春词",
    "label": "Work",
    "category": 4,
    "poet": "刘禹锡",
    "work": true
  },
  {
    "id": "w50",
    "name": "晨诣超师院读禅经",
    "label": "Work",
    "category": 4,
    "poet": "柳宗元",
    "work": true
  },
  {
    "id": "w51",
    "name": "登柳州城楼寄漳汀封连四州",
    "label": "Work",
    "category": 4,
    "poet": "柳宗元",
    "work": true
  },
  {
    "id": "w52",
    "name": "溪居",
    "label": "Work",
    "category": 4,
    "poet": "柳宗元",
    "work": true
  },
  {
    "id": "w53",
    "name": "江雪",
    "label": "Work",
    "category": 4,
    "poet": "柳宗元",
    "work": true
  },
  {
    "id": "w54",
    "name": "渔翁",
    "label": "Work",
    "category": 4,
    "poet": "柳宗元",
    "work": true
  },
  {
    "id": "w55",
    "name": "山石",
    "label": "Work",
    "category": 4,
    "poet": "韩愈",
    "work": true
  },
  {
    "id": "w56",
    "name": "八月十五夜赠张功曹",
    "label": "Work",
    "category": 4,
    "poet": "韩愈",
    "work": true
  },
  {
    "id": "w57",
    "name": "谒衡岳庙遂宿岳寺题门楼",
    "label": "Work",
    "category": 4,
    "poet": "韩愈",
    "work": true
  },
  {
    "id": "w58",
    "name": "石鼓歌",
    "label": "Work",
    "category": 4,
    "poet": "韩愈",
    "work": true
  },
  {
    "id": "w59",
    "name": "列女操",
    "label": "Work",
    "category": 4,
    "poet": "孟郊",
    "work": true
  },
  {
    "id": "w60",
    "name": "游子吟",
    "label": "Work",
    "category": 4,
    "poet": "孟郊",
    "work": true
  },
  {
    "id": "w61",
    "name": "巫山高二首 其",
    "label": "Work",
    "category": 4,
    "poet": "孟郊",
    "work": true
  },
  {
    "id": "w62",
    "name": "有所思",
    "label": "Work",
    "category": 4,
    "poet": "孟郊",
    "work": true
  },
  {
    "id": "w63",
    "name": "·折杨柳",
    "label": "Work",
    "category": 4,
    "poet": "孟郊",
    "work": true
  },
  {
    "id": "w64",
    "name": "·长安道",
    "label": "Work",
    "category": 4,
    "poet": "孟郊",
    "work": true
  },
  {
    "id": "w65",
    "name": "·怨诗",
    "label": "Work",
    "category": 4,
    "poet": "孟郊",
    "work": true
  },
  {
    "id": "w66",
    "name": "·杂怨三首 其",
    "label": "Work",
    "category": 4,
    "poet": "孟郊",
    "work": true
  },
  {
    "id": "w67",
    "name": "寻隐者不遇",
    "label": "Work",
    "category": 4,
    "poet": "贾岛",
    "work": true
  },
  {
    "id": "w68",
    "name": "·壮士吟",
    "label": "Work",
    "category": 4,
    "poet": "贾岛",
    "work": true
  },
  {
    "id": "w69",
    "name": "古意",
    "label": "Work",
    "category": 4,
    "poet": "贾岛",
    "work": true
  },
  {
    "id": "w70",
    "name": "望山",
    "label": "Work",
    "category": 4,
    "poet": "贾岛",
    "work": true
  },
  {
    "id": "w71",
    "name": "北岳庙",
    "label": "Work",
    "category": 4,
    "poet": "贾岛",
    "work": true
  },
  {
    "id": "w72",
    "name": "朝饥",
    "label": "Work",
    "category": 4,
    "poet": "贾岛",
    "work": true
  },
  {
    "id": "w73",
    "name": "哭卢仝",
    "label": "Work",
    "category": 4,
    "poet": "贾岛",
    "work": true
  },
  {
    "id": "w74",
    "name": "剑客",
    "label": "Work",
    "category": 4,
    "poet": "贾岛",
    "work": true
  },
  {
    "id": "w75",
    "name": "艾如张",
    "label": "Work",
    "category": 4,
    "poet": "李贺",
    "work": true
  },
  {
    "id": "w76",
    "name": "上之回",
    "label": "Work",
    "category": 4,
    "poet": "李贺",
    "work": true
  },
  {
    "id": "w77",
    "name": "巫山高",
    "label": "Work",
    "category": 4,
    "poet": "李贺",
    "work": true
  },
  {
    "id": "w78",
    "name": "将进酒",
    "label": "Work",
    "category": 4,
    "poet": "李贺",
    "work": true
  },
  {
    "id": "w79",
    "name": "·箜篌引",
    "label": "Work",
    "category": 4,
    "poet": "李贺",
    "work": true
  },
  {
    "id": "w80",
    "name": "·江南曲",
    "label": "Work",
    "category": 4,
    "poet": "李贺",
    "work": true
  },
  {
    "id": "w81",
    "name": "·日出行",
    "label": "Work",
    "category": 4,
    "poet": "李贺",
    "work": true
  },
  {
    "id": "w82",
    "name": "·蜀国弦",
    "label": "Work",
    "category": 4,
    "poet": "李贺",
    "work": true
  },
  {
    "id": "w83",
    "name": "送李少府贬峡中王少府贬长沙",
    "label": "Work",
    "category": 4,
    "poet": "高适",
    "work": true
  },
  {
    "id": "w84",
    "name": "燕歌行",
    "label": "Work",
    "category": 4,
    "poet": "高适",
    "work": true
  },
  {
    "id": "w85",
    "name": "·燕歌行",
    "label": "Work",
    "category": 4,
    "poet": "高适",
    "work": true
  },
  {
    "id": "w86",
    "name": "·秋胡行",
    "label": "Work",
    "category": 4,
    "poet": "高适",
    "work": true
  },
  {
    "id": "w87",
    "name": "·蓟门行五首 其",
    "label": "Work",
    "category": 4,
    "poet": "高适",
    "work": true
  },
  {
    "id": "w88",
    "name": "铜雀妓",
    "label": "Work",
    "category": 4,
    "poet": "高适",
    "work": true
  },
  {
    "id": "w89",
    "name": "塞下曲",
    "label": "Work",
    "category": 4,
    "poet": "高适",
    "work": true
  },
  {
    "id": "w90",
    "name": "塞上",
    "label": "Work",
    "category": 4,
    "poet": "高适",
    "work": true
  },
  {
    "id": "w91",
    "name": "与高适薛据慈恩寺浮图",
    "label": "Work",
    "category": 4,
    "poet": "岑参",
    "work": true
  },
  {
    "id": "w92",
    "name": "白雪歌送武判官归京",
    "label": "Work",
    "category": 4,
    "poet": "岑参",
    "work": true
  },
  {
    "id": "w93",
    "name": "轮台歌奉送封大夫出师西征",
    "label": "Work",
    "category": 4,
    "poet": "岑参",
    "work": true
  },
  {
    "id": "w94",
    "name": "走马川行奉送出师西征",
    "label": "Work",
    "category": 4,
    "poet": "岑参",
    "work": true
  },
  {
    "id": "w95",
    "name": "寄左省杜拾遗",
    "label": "Work",
    "category": 4,
    "poet": "岑参",
    "work": true
  },
  {
    "id": "w96",
    "name": "奉和中书舍人贾至早朝大明宫",
    "label": "Work",
    "category": 4,
    "poet": "岑参",
    "work": true
  },
  {
    "id": "w97",
    "name": "逢入京使",
    "label": "Work",
    "category": 4,
    "poet": "岑参",
    "work": true
  },
  {
    "id": "w98",
    "name": "出塞",
    "label": "Work",
    "category": 4,
    "poet": "王昌龄",
    "work": true
  },
  {
    "id": "w99",
    "name": "塞下",
    "label": "Work",
    "category": 4,
    "poet": "王昌龄",
    "work": true
  },
  {
    "id": "w100",
    "name": "同从弟销南斋玩月忆山阴崔少府",
    "label": "Work",
    "category": 4,
    "poet": "王昌龄",
    "work": true
  },
  {
    "id": "w101",
    "name": "春宫曲",
    "label": "Work",
    "category": 4,
    "poet": "王昌龄",
    "work": true
  },
  {
    "id": "w102",
    "name": "闺怨",
    "label": "Work",
    "category": 4,
    "poet": "王昌龄",
    "work": true
  },
  {
    "id": "w103",
    "name": "芙蓉楼送辛渐",
    "label": "Work",
    "category": 4,
    "poet": "王昌龄",
    "work": true
  },
  {
    "id": "w104",
    "name": "长信怨",
    "label": "Work",
    "category": 4,
    "poet": "王昌龄",
    "work": true
  },
  {
    "id": "w105",
    "name": "出塞",
    "label": "Work",
    "category": 4,
    "poet": "王之涣",
    "work": true
  },
  {
    "id": "w106",
    "name": "登鹳雀楼",
    "label": "Work",
    "category": 4,
    "poet": "王之涣",
    "work": true
  },
  {
    "id": "w107",
    "name": "凉州",
    "label": "Work",
    "category": 4,
    "poet": "王之涣",
    "work": true
  },
  {
    "id": "w108",
    "name": "古从军行",
    "label": "Work",
    "category": 4,
    "poet": "李颀",
    "work": true
  },
  {
    "id": "w109",
    "name": "琴歌",
    "label": "Work",
    "category": 4,
    "poet": "李颀",
    "work": true
  },
  {
    "id": "w110",
    "name": "送陈章甫",
    "label": "Work",
    "category": 4,
    "poet": "李颀",
    "work": true
  },
  {
    "id": "w111",
    "name": "听安万善吹觱篥歌",
    "label": "Work",
    "category": 4,
    "poet": "李颀",
    "work": true
  },
  {
    "id": "w112",
    "name": "古意",
    "label": "Work",
    "category": 4,
    "poet": "李颀",
    "work": true
  },
  {
    "id": "w113",
    "name": "听董大弹胡笳声兼寄语弄房给事",
    "label": "Work",
    "category": 4,
    "poet": "李颀",
    "work": true
  },
  {
    "id": "w114",
    "name": "送魏万之京",
    "label": "Work",
    "category": 4,
    "poet": "李颀",
    "work": true
  },
  {
    "id": "w115",
    "name": "从军行",
    "label": "Work",
    "category": 4,
    "poet": "李颀",
    "work": true
  },
  {
    "id": "w116",
    "name": "宿王昌龄隐居",
    "label": "Work",
    "category": 4,
    "poet": "常建",
    "work": true
  },
  {
    "id": "w117",
    "name": "吊王将军墓",
    "label": "Work",
    "category": 4,
    "poet": "常建",
    "work": true
  },
  {
    "id": "w118",
    "name": "·陌上桑",
    "label": "Work",
    "category": 4,
    "poet": "常建",
    "work": true
  },
  {
    "id": "w119",
    "name": "送陆擢",
    "label": "Work",
    "category": 4,
    "poet": "常建",
    "work": true
  },
  {
    "id": "w120",
    "name": "送李十一尉临溪",
    "label": "Work",
    "category": 4,
    "poet": "常建",
    "work": true
  },
  {
    "id": "w121",
    "name": "江上琴兴",
    "label": "Work",
    "category": 4,
    "poet": "常建",
    "work": true
  },
  {
    "id": "w122",
    "name": "湖中晚霁",
    "label": "Work",
    "category": 4,
    "poet": "常建",
    "work": true
  },
  {
    "id": "w123",
    "name": "送楚十少府",
    "label": "Work",
    "category": 4,
    "poet": "常建",
    "work": true
  },
  {
    "id": "w124",
    "name": "寄李儋元锡",
    "label": "Work",
    "category": 4,
    "poet": "韦应物",
    "work": true
  },
  {
    "id": "w125",
    "name": "寄全椒山中道士",
    "label": "Work",
    "category": 4,
    "poet": "韦应物",
    "work": true
  },
  {
    "id": "w126",
    "name": "秋夜寄丘二十二员外",
    "label": "Work",
    "category": 4,
    "poet": "韦应物",
    "work": true
  },
  {
    "id": "w127",
    "name": "赋得暮雨送李胄",
    "label": "Work",
    "category": 4,
    "poet": "韦应物",
    "work": true
  },
  {
    "id": "w128",
    "name": "送杨氏女",
    "label": "Work",
    "category": 4,
    "poet": "韦应物",
    "work": true
  },
  {
    "id": "w129",
    "name": "长安遇冯著",
    "label": "Work",
    "category": 4,
    "poet": "韦应物",
    "work": true
  },
  {
    "id": "w130",
    "name": "夕次盱眙县",
    "label": "Work",
    "category": 4,
    "poet": "韦应物",
    "work": true
  },
  {
    "id": "w131",
    "name": "东郊",
    "label": "Work",
    "category": 4,
    "poet": "韦应物",
    "work": true
  },
  {
    "id": "w132",
    "name": "崔九欲往南山马上口号与别",
    "label": "Work",
    "category": 4,
    "poet": "裴迪",
    "work": true
  },
  {
    "id": "w133",
    "name": "青龙寺昙壁上人院集",
    "label": "Work",
    "category": 4,
    "poet": "裴迪",
    "work": true
  },
  {
    "id": "w134",
    "name": "青雀歌",
    "label": "Work",
    "category": 4,
    "poet": "裴迪",
    "work": true
  },
  {
    "id": "w135",
    "name": "游感化寺昙兴上人山院",
    "label": "Work",
    "category": 4,
    "poet": "裴迪",
    "work": true
  },
  {
    "id": "w136",
    "name": "夏日过青龙寺谒操禅师",
    "label": "Work",
    "category": 4,
    "poet": "裴迪",
    "work": true
  },
  {
    "id": "w137",
    "name": "春日与王右丞过新昌里访吕逸人不遇",
    "label": "Work",
    "category": 4,
    "poet": "裴迪",
    "work": true
  },
  {
    "id": "w138",
    "name": "辋川集二十首 孟城坳",
    "label": "Work",
    "category": 4,
    "poet": "裴迪",
    "work": true
  },
  {
    "id": "w139",
    "name": "辋川集二十首 华子冈",
    "label": "Work",
    "category": 4,
    "poet": "裴迪",
    "work": true
  },
  {
    "id": "w140",
    "name": "望月怀远",
    "label": "Work",
    "category": 4,
    "poet": "张九龄",
    "work": true
  },
  {
    "id": "w141",
    "name": "感遇",
    "label": "Work",
    "category": 4,
    "poet": "张九龄",
    "work": true
  },
  {
    "id": "w142",
    "name": "·折杨柳",
    "label": "Work",
    "category": 4,
    "poet": "张九龄",
    "work": true
  },
  {
    "id": "w143",
    "name": "奉和圣制烛龙斋祭",
    "label": "Work",
    "category": 4,
    "poet": "张九龄",
    "work": true
  },
  {
    "id": "w144",
    "name": "奉和圣制喜雨",
    "label": "Work",
    "category": 4,
    "poet": "张九龄",
    "work": true
  },
  {
    "id": "w145",
    "name": "南郊文武出入舒和之乐",
    "label": "Work",
    "category": 4,
    "poet": "张九龄",
    "work": true
  },
  {
    "id": "w146",
    "name": "奉和圣制幸晋阳宫",
    "label": "Work",
    "category": 4,
    "poet": "张九龄",
    "work": true
  },
  {
    "id": "w147",
    "name": "奉和圣制次成皐先圣擒建德之所",
    "label": "Work",
    "category": 4,
    "poet": "张九龄",
    "work": true
  },
  {
    "id": "w148",
    "name": "登幽州台歌",
    "label": "Work",
    "category": 4,
    "poet": "陈子昂",
    "work": true
  },
  {
    "id": "w149",
    "name": "·出塞",
    "label": "Work",
    "category": 4,
    "poet": "陈子昂",
    "work": true
  },
  {
    "id": "w150",
    "name": "庆云章",
    "label": "Work",
    "category": 4,
    "poet": "陈子昂",
    "work": true
  },
  {
    "id": "w151",
    "name": "感遇诗",
    "label": "Work",
    "category": 4,
    "poet": "陈子昂",
    "work": true
  },
  {
    "id": "w152",
    "name": "观荆玉篇",
    "label": "Work",
    "category": 4,
    "poet": "陈子昂",
    "work": true
  },
  {
    "id": "w153",
    "name": "鸳鸯篇",
    "label": "Work",
    "category": 4,
    "poet": "陈子昂",
    "work": true
  },
  {
    "id": "w154",
    "name": "与东方左史虬修竹篇",
    "label": "Work",
    "category": 4,
    "poet": "陈子昂",
    "work": true
  },
  {
    "id": "w155",
    "name": "蓟丘览古赠卢居士藏用七首 轩辕台",
    "label": "Work",
    "category": 4,
    "poet": "陈子昂",
    "work": true
  },
  {
    "id": "w156",
    "name": "·采莲曲",
    "label": "Work",
    "category": 4,
    "poet": "贺知章",
    "work": true
  },
  {
    "id": "w157",
    "name": "唐禅社首乐章顺和",
    "label": "Work",
    "category": 4,
    "poet": "贺知章",
    "work": true
  },
  {
    "id": "w158",
    "name": "太和",
    "label": "Work",
    "category": 4,
    "poet": "贺知章",
    "work": true
  },
  {
    "id": "w159",
    "name": "太和肃和",
    "label": "Work",
    "category": 4,
    "poet": "贺知章",
    "work": true
  },
  {
    "id": "w160",
    "name": "太和雍和",
    "label": "Work",
    "category": 4,
    "poet": "贺知章",
    "work": true
  },
  {
    "id": "w161",
    "name": "太和寿和",
    "label": "Work",
    "category": 4,
    "poet": "贺知章",
    "work": true
  },
  {
    "id": "w162",
    "name": "太和福和",
    "label": "Work",
    "category": 4,
    "poet": "贺知章",
    "work": true
  },
  {
    "id": "w163",
    "name": "太和太和",
    "label": "Work",
    "category": 4,
    "poet": "贺知章",
    "work": true
  },
  {
    "id": "w164",
    "name": "黄鹤楼",
    "label": "Work",
    "category": 4,
    "poet": "崔颢",
    "work": true
  },
  {
    "id": "w165",
    "name": "行经华阴",
    "label": "Work",
    "category": 4,
    "poet": "崔颢",
    "work": true
  },
  {
    "id": "w166",
    "name": "长干",
    "label": "Work",
    "category": 4,
    "poet": "崔颢",
    "work": true
  },
  {
    "id": "w167",
    "name": "杜少府之任蜀州",
    "label": "Work",
    "category": 4,
    "poet": "王勃",
    "work": true
  },
  {
    "id": "w168",
    "name": "临高台",
    "label": "Work",
    "category": 4,
    "poet": "王勃",
    "work": true
  },
  {
    "id": "w169",
    "name": "·铜雀妓",
    "label": "Work",
    "category": 4,
    "poet": "王勃",
    "work": true
  },
  {
    "id": "w170",
    "name": "·江南弄",
    "label": "Work",
    "category": 4,
    "poet": "王勃",
    "work": true
  },
  {
    "id": "w171",
    "name": "·采莲归",
    "label": "Work",
    "category": 4,
    "poet": "王勃",
    "work": true
  },
  {
    "id": "w172",
    "name": "·秋夜长",
    "label": "Work",
    "category": 4,
    "poet": "王勃",
    "work": true
  },
  {
    "id": "w173",
    "name": "·杂曲",
    "label": "Work",
    "category": 4,
    "poet": "王勃",
    "work": true
  },
  {
    "id": "w174",
    "name": "倬彼我系",
    "label": "Work",
    "category": 4,
    "poet": "王勃",
    "work": true
  },
  {
    "id": "w175",
    "name": "奉和上元酺宴应诏",
    "label": "Work",
    "category": 4,
    "poet": "杨炯",
    "work": true
  },
  {
    "id": "w176",
    "name": "广溪峡",
    "label": "Work",
    "category": 4,
    "poet": "杨炯",
    "work": true
  },
  {
    "id": "w177",
    "name": "巫峡",
    "label": "Work",
    "category": 4,
    "poet": "杨炯",
    "work": true
  },
  {
    "id": "w178",
    "name": "西陵峡",
    "label": "Work",
    "category": 4,
    "poet": "杨炯",
    "work": true
  },
  {
    "id": "w179",
    "name": "从军行",
    "label": "Work",
    "category": 4,
    "poet": "杨炯",
    "work": true
  },
  {
    "id": "w180",
    "name": "刘生",
    "label": "Work",
    "category": 4,
    "poet": "杨炯",
    "work": true
  },
  {
    "id": "w181",
    "name": "骢马",
    "label": "Work",
    "category": 4,
    "poet": "杨炯",
    "work": true
  },
  {
    "id": "w182",
    "name": "出塞",
    "label": "Work",
    "category": 4,
    "poet": "杨炯",
    "work": true
  },
  {
    "id": "w183",
    "name": "上之回",
    "label": "Work",
    "category": 4,
    "poet": "卢照邻",
    "work": true
  },
  {
    "id": "w184",
    "name": "战城南",
    "label": "Work",
    "category": 4,
    "poet": "卢照邻",
    "work": true
  },
  {
    "id": "w185",
    "name": "巫山高",
    "label": "Work",
    "category": 4,
    "poet": "卢照邻",
    "work": true
  },
  {
    "id": "w186",
    "name": "芳树",
    "label": "Work",
    "category": 4,
    "poet": "卢照邻",
    "work": true
  },
  {
    "id": "w187",
    "name": "·陇头水",
    "label": "Work",
    "category": 4,
    "poet": "卢照邻",
    "work": true
  },
  {
    "id": "w188",
    "name": "·折杨柳",
    "label": "Work",
    "category": 4,
    "poet": "卢照邻",
    "work": true
  },
  {
    "id": "w189",
    "name": "·关山月",
    "label": "Work",
    "category": 4,
    "poet": "卢照邻",
    "work": true
  },
  {
    "id": "w190",
    "name": "·梅花落",
    "label": "Work",
    "category": 4,
    "poet": "卢照邻",
    "work": true
  },
  {
    "id": "w191",
    "name": "在岳咏蝉",
    "label": "Work",
    "category": 4,
    "poet": "骆宾王",
    "work": true
  },
  {
    "id": "w192",
    "name": "·王昭君",
    "label": "Work",
    "category": 4,
    "poet": "骆宾王",
    "work": true
  },
  {
    "id": "w193",
    "name": "·从军行",
    "label": "Work",
    "category": 4,
    "poet": "骆宾王",
    "work": true
  },
  {
    "id": "w194",
    "name": "·棹歌行",
    "label": "Work",
    "category": 4,
    "poet": "骆宾王",
    "work": true
  },
  {
    "id": "w195",
    "name": "·从军中行路难二首 其",
    "label": "Work",
    "category": 4,
    "poet": "骆宾王",
    "work": true
  },
  {
    "id": "w196",
    "name": "夏日游德州赠高",
    "label": "Work",
    "category": 4,
    "poet": "骆宾王",
    "work": true
  },
  {
    "id": "w197",
    "name": "在江南赠宋五之问",
    "label": "Work",
    "category": 4,
    "poet": "骆宾王",
    "work": true
  },
  {
    "id": "w198",
    "name": "晚憩田家",
    "label": "Work",
    "category": 4,
    "poet": "骆宾王",
    "work": true
  },
  {
    "id": "w199",
    "name": "锦瑟",
    "label": "Work",
    "category": 4,
    "poet": "李商隐",
    "work": true
  },
  {
    "id": "w200",
    "name": "蝉",
    "label": "Work",
    "category": 4,
    "poet": "李商隐",
    "work": true
  },
  {
    "id": "w201",
    "name": "乐游原",
    "label": "Work",
    "category": 4,
    "poet": "李商隐",
    "work": true
  },
  {
    "id": "w202",
    "name": "夜雨寄北",
    "label": "Work",
    "category": 4,
    "poet": "李商隐",
    "work": true
  },
  {
    "id": "w203",
    "name": "韩碑",
    "label": "Work",
    "category": 4,
    "poet": "李商隐",
    "work": true
  },
  {
    "id": "w204",
    "name": "风雨",
    "label": "Work",
    "category": 4,
    "poet": "李商隐",
    "work": true
  },
  {
    "id": "w205",
    "name": "寄令狐郎中",
    "label": "Work",
    "category": 4,
    "poet": "李商隐",
    "work": true
  },
  {
    "id": "w206",
    "name": "隋宫",
    "label": "Work",
    "category": 4,
    "poet": "李商隐",
    "work": true
  },
  {
    "id": "w207",
    "name": "将赴吴兴登乐游原一绝",
    "label": "Work",
    "category": 4,
    "poet": "杜牧",
    "work": true
  },
  {
    "id": "w208",
    "name": "赤壁",
    "label": "Work",
    "category": 4,
    "poet": "杜牧",
    "work": true
  },
  {
    "id": "w209",
    "name": "泊秦淮",
    "label": "Work",
    "category": 4,
    "poet": "杜牧",
    "work": true
  },
  {
    "id": "w210",
    "name": "赠别",
    "label": "Work",
    "category": 4,
    "poet": "杜牧",
    "work": true
  },
  {
    "id": "w211",
    "name": "遣怀",
    "label": "Work",
    "category": 4,
    "poet": "杜牧",
    "work": true
  },
  {
    "id": "w212",
    "name": "秋夕",
    "label": "Work",
    "category": 4,
    "poet": "杜牧",
    "work": true
  },
  {
    "id": "w213",
    "name": "金谷园",
    "label": "Work",
    "category": 4,
    "poet": "杜牧",
    "work": true
  },
  {
    "id": "w214",
    "name": "旅宿",
    "label": "Work",
    "category": 4,
    "poet": "杜牧",
    "work": true
  },
  {
    "id": "w215",
    "name": "利州南渡",
    "label": "Work",
    "category": 4,
    "poet": "温庭筠",
    "work": true
  },
  {
    "id": "w216",
    "name": "瑶瑟怨",
    "label": "Work",
    "category": 4,
    "poet": "温庭筠",
    "work": true
  },
  {
    "id": "w217",
    "name": "送人东游",
    "label": "Work",
    "category": 4,
    "poet": "温庭筠",
    "work": true
  },
  {
    "id": "w218",
    "name": "苏武庙",
    "label": "Work",
    "category": 4,
    "poet": "温庭筠",
    "work": true
  },
  {
    "id": "w219",
    "name": "章台夜思",
    "label": "Work",
    "category": 4,
    "poet": "韦庄",
    "work": true
  },
  {
    "id": "w220",
    "name": "金陵图",
    "label": "Work",
    "category": 4,
    "poet": "韦庄",
    "work": true
  },
  {
    "id": "w221",
    "name": "台城",
    "label": "Work",
    "category": 4,
    "poet": "韦庄",
    "work": true
  },
  {
    "id": "w222",
    "name": "早朝",
    "label": "Work",
    "category": 4,
    "poet": "冯延巳",
    "work": true
  },
  {
    "id": "w223",
    "name": "句",
    "label": "Work",
    "category": 4,
    "poet": "冯延巳",
    "work": true
  },
  {
    "id": "w224",
    "name": "如梦令",
    "label": "Work",
    "category": 4,
    "poet": "冯延巳",
    "work": true
  },
  {
    "id": "w225",
    "name": "三台令",
    "label": "Work",
    "category": 4,
    "poet": "冯延巳",
    "work": true
  },
  {
    "id": "w226",
    "name": "归国谣",
    "label": "Work",
    "category": 4,
    "poet": "冯延巳",
    "work": true
  },
  {
    "id": "w227",
    "name": "长相思",
    "label": "Work",
    "category": 4,
    "poet": "冯延巳",
    "work": true
  },
  {
    "id": "w228",
    "name": "相见欢",
    "label": "Work",
    "category": 4,
    "poet": "冯延巳",
    "work": true
  },
  {
    "id": "w229",
    "name": "抛球乐",
    "label": "Work",
    "category": 4,
    "poet": "冯延巳",
    "work": true
  },
  {
    "id": "w230",
    "name": "没蕃故人",
    "label": "Work",
    "category": 4,
    "poet": "张籍",
    "work": true
  },
  {
    "id": "w231",
    "name": "朱鹭",
    "label": "Work",
    "category": 4,
    "poet": "张籍",
    "work": true
  },
  {
    "id": "w232",
    "name": "·陇头",
    "label": "Work",
    "category": 4,
    "poet": "张籍",
    "work": true
  },
  {
    "id": "w233",
    "name": "·出塞",
    "label": "Work",
    "category": 4,
    "poet": "张籍",
    "work": true
  },
  {
    "id": "w234",
    "name": "·望行人",
    "label": "Work",
    "category": 4,
    "poet": "张籍",
    "work": true
  },
  {
    "id": "w235",
    "name": "·关山月",
    "label": "Work",
    "category": 4,
    "poet": "张籍",
    "work": true
  },
  {
    "id": "w236",
    "name": "·江南曲",
    "label": "Work",
    "category": 4,
    "poet": "张籍",
    "work": true
  },
  {
    "id": "w237",
    "name": "·楚妃叹",
    "label": "Work",
    "category": 4,
    "poet": "张籍",
    "work": true
  },
  {
    "id": "w238",
    "name": "新嫁娘",
    "label": "Work",
    "category": 4,
    "poet": "王建",
    "work": true
  },
  {
    "id": "w239",
    "name": "故行宫",
    "label": "Work",
    "category": 4,
    "poet": "王建",
    "work": true
  },
  {
    "id": "w240",
    "name": "·陇头水",
    "label": "Work",
    "category": 4,
    "poet": "王建",
    "work": true
  },
  {
    "id": "w241",
    "name": "·望行人",
    "label": "Work",
    "category": 4,
    "poet": "王建",
    "work": true
  },
  {
    "id": "w242",
    "name": "·关山月",
    "label": "Work",
    "category": 4,
    "poet": "王建",
    "work": true
  },
  {
    "id": "w243",
    "name": "·公无渡河",
    "label": "Work",
    "category": 4,
    "poet": "王建",
    "work": true
  },
  {
    "id": "w244",
    "name": "·采桑",
    "label": "Work",
    "category": 4,
    "poet": "王建",
    "work": true
  },
  {
    "id": "w245",
    "name": "·短歌行",
    "label": "Work",
    "category": 4,
    "poet": "王建",
    "work": true
  },
  {
    "id": "w246",
    "name": "南梁行",
    "label": "Work",
    "category": 4,
    "poet": "李绅",
    "work": true
  },
  {
    "id": "w247",
    "name": "趋翰苑遭诬构四十六韵",
    "label": "Work",
    "category": 4,
    "poet": "李绅",
    "work": true
  },
  {
    "id": "w248",
    "name": "忆春日太液池亭候对",
    "label": "Work",
    "category": 4,
    "poet": "李绅",
    "work": true
  },
  {
    "id": "w249",
    "name": "忆夜直金銮殿承㫖",
    "label": "Work",
    "category": 4,
    "poet": "李绅",
    "work": true
  },
  {
    "id": "w250",
    "name": "忆春日曲江宴后许至芙蓉园",
    "label": "Work",
    "category": 4,
    "poet": "李绅",
    "work": true
  },
  {
    "id": "w251",
    "name": "新昌宅书堂前有药树一株，今已盈拱。前",
    "label": "Work",
    "category": 4,
    "poet": "李绅",
    "work": true
  },
  {
    "id": "w252",
    "name": "过荆门",
    "label": "Work",
    "category": 4,
    "poet": "李绅",
    "work": true
  },
  {
    "id": "w253",
    "name": "涉沅潇",
    "label": "Work",
    "category": 4,
    "poet": "李绅",
    "work": true
  },
  {
    "id": "w254",
    "name": "·古别离",
    "label": "Work",
    "category": 4,
    "poet": "王缙",
    "work": true
  },
  {
    "id": "w255",
    "name": "古离别",
    "label": "Work",
    "category": 4,
    "poet": "王缙",
    "work": true
  },
  {
    "id": "w256",
    "name": "青雀歌",
    "label": "Work",
    "category": 4,
    "poet": "王缙",
    "work": true
  },
  {
    "id": "w257",
    "name": "别辋川别业",
    "label": "Work",
    "category": 4,
    "poet": "王缙",
    "work": true
  },
  {
    "id": "w258",
    "name": "与卢员外象过崔处士兴宗林亭",
    "label": "Work",
    "category": 4,
    "poet": "王缙",
    "work": true
  },
  {
    "id": "w259",
    "name": "九日作",
    "label": "Work",
    "category": 4,
    "poet": "王缙",
    "work": true
  },
  {
    "id": "w260",
    "name": "送孙秀才",
    "label": "Work",
    "category": 4,
    "poet": "王缙",
    "work": true
  },
  {
    "id": "w261",
    "name": "春从何处来",
    "label": "Work",
    "category": 4,
    "poet": "白行简",
    "work": true
  },
  {
    "id": "w262",
    "name": "贡院楼北新栽小松",
    "label": "Work",
    "category": 4,
    "poet": "白行简",
    "work": true
  },
  {
    "id": "w263",
    "name": "金在镕",
    "label": "Work",
    "category": 4,
    "poet": "白行简",
    "work": true
  },
  {
    "id": "w264",
    "name": "归马华山",
    "label": "Work",
    "category": 4,
    "poet": "白行简",
    "work": true
  },
  {
    "id": "w265",
    "name": "夫子鼓琴得其人",
    "label": "Work",
    "category": 4,
    "poet": "白行简",
    "work": true
  },
  {
    "id": "w266",
    "name": "李都尉重阳日得苏属国书",
    "label": "Work",
    "category": 4,
    "poet": "白行简",
    "work": true
  },
  {
    "id": "w267",
    "name": "在巴南望郡南山呈乐天",
    "label": "Work",
    "category": 4,
    "poet": "白行简",
    "work": true
  },
  {
    "id": "w268",
    "name": "听弹琴",
    "label": "Work",
    "category": 4,
    "poet": "刘长卿",
    "work": true
  },
  {
    "id": "w269",
    "name": "送方外上人",
    "label": "Work",
    "category": 4,
    "poet": "刘长卿",
    "work": true
  },
  {
    "id": "w270",
    "name": "送灵澈上人",
    "label": "Work",
    "category": 4,
    "poet": "刘长卿",
    "work": true
  },
  {
    "id": "w271",
    "name": "新年作",
    "label": "Work",
    "category": 4,
    "poet": "刘长卿",
    "work": true
  },
  {
    "id": "w272",
    "name": "寻南溪常山道人隐居",
    "label": "Work",
    "category": 4,
    "poet": "刘长卿",
    "work": true
  },
  {
    "id": "w273",
    "name": "饯别王十一南游",
    "label": "Work",
    "category": 4,
    "poet": "刘长卿",
    "work": true
  },
  {
    "id": "w274",
    "name": "江州重别薛六柳八二员外",
    "label": "Work",
    "category": 4,
    "poet": "刘长卿",
    "work": true
  },
  {
    "id": "w275",
    "name": "长沙过贾谊宅",
    "label": "Work",
    "category": 4,
    "poet": "刘长卿",
    "work": true
  },
  {
    "id": "w276",
    "name": "·春江花月夜",
    "label": "Work",
    "category": 4,
    "poet": "张若虚",
    "work": true
  },
  {
    "id": "w277",
    "name": "春江花月夜",
    "label": "Work",
    "category": 4,
    "poet": "张若虚",
    "work": true
  },
  {
    "id": "w278",
    "name": "代答闺梦还",
    "label": "Work",
    "category": 4,
    "poet": "张若虚",
    "work": true
  },
  {
    "id": "w279",
    "name": "枫桥夜泊",
    "label": "Work",
    "category": 4,
    "poet": "张继",
    "work": true
  },
  {
    "id": "w280",
    "name": "·长相思",
    "label": "Work",
    "category": 4,
    "poet": "张继",
    "work": true
  },
  {
    "id": "w281",
    "name": "郢城西楼吟",
    "label": "Work",
    "category": 4,
    "poet": "张继",
    "work": true
  },
  {
    "id": "w282",
    "name": "登丹阳楼",
    "label": "Work",
    "category": 4,
    "poet": "张继",
    "work": true
  },
  {
    "id": "w283",
    "name": "春夜皇甫冉宅欢宴",
    "label": "Work",
    "category": 4,
    "poet": "张继",
    "work": true
  },
  {
    "id": "w284",
    "name": "会稽秋晚奉呈于太守",
    "label": "Work",
    "category": 4,
    "poet": "张继",
    "work": true
  },
  {
    "id": "w285",
    "name": "题严陵钓台",
    "label": "Work",
    "category": 4,
    "poet": "张继",
    "work": true
  },
  {
    "id": "w286",
    "name": "清明日自西午桥至瓜岩村有怀",
    "label": "Work",
    "category": 4,
    "poet": "张继",
    "work": true
  },
  {
    "id": "w287",
    "name": "春宫怨",
    "label": "Work",
    "category": 4,
    "poet": "杜荀鹤",
    "work": true
  },
  {
    "id": "w288",
    "name": "访道者不遇",
    "label": "Work",
    "category": 4,
    "poet": "杜荀鹤",
    "work": true
  },
  {
    "id": "w289",
    "name": "送人游吴",
    "label": "Work",
    "category": 4,
    "poet": "杜荀鹤",
    "work": true
  },
  {
    "id": "w290",
    "name": "送陈昈归麻川",
    "label": "Work",
    "category": 4,
    "poet": "杜荀鹤",
    "work": true
  },
  {
    "id": "w291",
    "name": "出山",
    "label": "Work",
    "category": 4,
    "poet": "杜荀鹤",
    "work": true
  },
  {
    "id": "w292",
    "name": "浙中逢诗友",
    "label": "Work",
    "category": 4,
    "poet": "杜荀鹤",
    "work": true
  },
  {
    "id": "w293",
    "name": "送友游吴越",
    "label": "Work",
    "category": 4,
    "poet": "杜荀鹤",
    "work": true
  },
  {
    "id": "w294",
    "name": "出常山界使回有寄",
    "label": "Work",
    "category": 4,
    "poet": "杜荀鹤",
    "work": true
  },
  {
    "id": "w295",
    "name": "寻陆鸿渐不遇",
    "label": "Work",
    "category": 4,
    "poet": "皎然",
    "work": true
  },
  {
    "id": "w296",
    "name": "·陇头水",
    "label": "Work",
    "category": 4,
    "poet": "皎然",
    "work": true
  },
  {
    "id": "w297",
    "name": "·王昭君",
    "label": "Work",
    "category": 4,
    "poet": "皎然",
    "work": true
  },
  {
    "id": "w298",
    "name": "·短歌行",
    "label": "Work",
    "category": 4,
    "poet": "皎然",
    "work": true
  },
  {
    "id": "w299",
    "name": "·铜雀妓",
    "label": "Work",
    "category": 4,
    "poet": "皎然",
    "work": true
  },
  {
    "id": "w300",
    "name": "·从军行",
    "label": "Work",
    "category": 4,
    "poet": "皎然",
    "work": true
  },
  {
    "id": "w301",
    "name": "·长门怨",
    "label": "Work",
    "category": 4,
    "poet": "皎然",
    "work": true
  },
  {
    "id": "w302",
    "name": "·风入松歌",
    "label": "Work",
    "category": 4,
    "poet": "皎然",
    "work": true
  },
  {
    "id": "w303",
    "name": "贼退示官吏",
    "label": "Work",
    "category": 4,
    "poet": "元结",
    "work": true
  },
  {
    "id": "w304",
    "name": "石鱼湖上醉歌",
    "label": "Work",
    "category": 4,
    "poet": "元结",
    "work": true
  },
  {
    "id": "w305",
    "name": "·欵乃曲",
    "label": "Work",
    "category": 4,
    "poet": "元结",
    "work": true
  },
  {
    "id": "w306",
    "name": "二风诗 二风诗：治风诗五篇之一，至仁",
    "label": "Work",
    "category": 4,
    "poet": "元结",
    "work": true
  },
  {
    "id": "w307",
    "name": "二风诗 二风诗：治风诗五篇之二，至慈",
    "label": "Work",
    "category": 4,
    "poet": "元结",
    "work": true
  },
  {
    "id": "w308",
    "name": "二风诗 二风诗：治风诗五篇之三，至劳",
    "label": "Work",
    "category": 4,
    "poet": "元结",
    "work": true
  },
  {
    "id": "w309",
    "name": "二风诗 二风诗：治风诗五篇之四，至正",
    "label": "Work",
    "category": 4,
    "poet": "元结",
    "work": true
  },
  {
    "id": "w310",
    "name": "二风诗 二风诗：治风诗五篇之五，至理",
    "label": "Work",
    "category": 4,
    "poet": "元结",
    "work": true
  },
  {
    "id": "w311",
    "name": "喜见外弟又言别",
    "label": "Work",
    "category": 4,
    "poet": "李益",
    "work": true
  },
  {
    "id": "w312",
    "name": "江南词",
    "label": "Work",
    "category": 4,
    "poet": "李益",
    "work": true
  },
  {
    "id": "w313",
    "name": "夜上受降城闻笛",
    "label": "Work",
    "category": 4,
    "poet": "李益",
    "work": true
  },
  {
    "id": "w314",
    "name": "江南曲",
    "label": "Work",
    "category": 4,
    "poet": "李益",
    "work": true
  },
  {
    "id": "w315",
    "name": "谷口书斋寄杨补阙",
    "label": "Work",
    "category": 4,
    "poet": "钱起",
    "work": true
  },
  {
    "id": "w316",
    "name": "送僧归日本",
    "label": "Work",
    "category": 4,
    "poet": "钱起",
    "work": true
  },
  {
    "id": "w317",
    "name": "赠阙下裴舍人",
    "label": "Work",
    "category": 4,
    "poet": "钱起",
    "work": true
  },
  {
    "id": "w318",
    "name": "和张仆射塞下曲",
    "label": "Work",
    "category": 4,
    "poet": "钱起",
    "work": true
  },
  {
    "id": "w319",
    "name": "和张仆射塞下曲",
    "label": "Work",
    "category": 4,
    "poet": "卢纶",
    "work": true
  },
  {
    "id": "w320",
    "name": "晚次鄂州",
    "label": "Work",
    "category": 4,
    "poet": "卢纶",
    "work": true
  },
  {
    "id": "w321",
    "name": "李端公",
    "label": "Work",
    "category": 4,
    "poet": "卢纶",
    "work": true
  },
  {
    "id": "w322",
    "name": "酬程延秋夜即事见赠",
    "label": "Work",
    "category": 4,
    "poet": "韩翃",
    "work": true
  },
  {
    "id": "w323",
    "name": "同题仙游观",
    "label": "Work",
    "category": 4,
    "poet": "韩翃",
    "work": true
  },
  {
    "id": "w324",
    "name": "寒食",
    "label": "Work",
    "category": 4,
    "poet": "韩翃",
    "work": true
  },
  {
    "id": "w325",
    "name": "贼平后送人北归",
    "label": "Work",
    "category": 4,
    "poet": "司空曙",
    "work": true
  },
  {
    "id": "w326",
    "name": "云阳馆与韩绅宿别",
    "label": "Work",
    "category": 4,
    "poet": "司空曙",
    "work": true
  },
  {
    "id": "w327",
    "name": "喜外弟卢纶见宿",
    "label": "Work",
    "category": 4,
    "poet": "司空曙",
    "work": true
  },
  {
    "id": "t1",
    "name": "送别诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t2",
    "name": "咏物诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t3",
    "name": "赠别诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t4",
    "name": "思乡诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t5",
    "name": "山水诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t6",
    "name": "边塞诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t7",
    "name": "讽喻诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t8",
    "name": "哲理诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t9",
    "name": "田园诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t10",
    "name": "山水田园诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t11",
    "name": "闺怨诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t12",
    "name": "禅诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t13",
    "name": "羁旅诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t14",
    "name": "悼亡诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t15",
    "name": "爱情诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t16",
    "name": "励志诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t17",
    "name": "咏史诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t18",
    "name": "酬赠诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t19",
    "name": "讽刺诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t20",
    "name": "爱国诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t21",
    "name": "写景",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t22",
    "name": "政治抒情诗",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t23",
    "name": "闺怨",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t24",
    "name": "思乡",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t25",
    "name": "田园",
    "label": "Theme",
    "category": 5,
    "tag": true
  },
  {
    "id": "t26",
    "name": "题壁诗",
    "label": "Carrier",
    "category": 6,
    "tag": true
  },
  {
    "id": "t27",
    "name": "题画诗",
    "label": "Carrier",
    "category": 6,
    "tag": true
  },
  {
    "id": "t28",
    "name": "借景抒情",
    "label": "Expression",
    "category": 7,
    "tag": true
  },
  {
    "id": "t29",
    "name": "抒情诗",
    "label": "Expression",
    "category": 7,
    "tag": true
  },
  {
    "id": "t30",
    "name": "托物言志",
    "label": "Expression",
    "category": 7,
    "tag": true
  },
  {
    "id": "t31",
    "name": "叙事诗",
    "label": "Expression",
    "category": 7,
    "tag": true
  },
  {
    "id": "t32",
    "name": "抒情",
    "label": "Expression",
    "category": 7,
    "tag": true
  },
  {
    "id": "t33",
    "name": "婉约词",
    "label": "Style",
    "category": 8,
    "tag": true
  },
  {
    "id": "t34",
    "name": "婉约",
    "label": "Style",
    "category": 8,
    "tag": true
  },
  {
    "id": "t35",
    "name": "寓言诗",
    "label": "Form",
    "category": 9,
    "tag": true
  },
  {
    "id": "t36",
    "name": "民歌",
    "label": "Form",
    "category": 9,
    "tag": true
  },
  {
    "id": "t37",
    "name": "组诗",
    "label": "Form",
    "category": 9,
    "tag": true
  },
  {
    "id": "t38",
    "name": "春天",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t39",
    "name": "秋天",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t40",
    "name": "冬天",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t41",
    "name": "雨后",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t42",
    "name": "早秋",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t43",
    "name": "月亮",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t44",
    "name": "雨",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t45",
    "name": "霜降",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t46",
    "name": "雪",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t47",
    "name": "夏天",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t48",
    "name": "暮春",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t49",
    "name": "立春",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t50",
    "name": "风",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t51",
    "name": "立秋",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t52",
    "name": "春分",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t53",
    "name": "秋雨",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t54",
    "name": "时间",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t55",
    "name": "立夏",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t56",
    "name": "星星",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t57",
    "name": "云",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t58",
    "name": "春雨",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t59",
    "name": "小寒",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t60",
    "name": "冬至",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t61",
    "name": "小暑",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t62",
    "name": "雷",
    "label": "Season",
    "category": 10,
    "tag": true
  },
  {
    "id": "t63",
    "name": "重阳节",
    "label": "Festival",
    "category": 11,
    "tag": true
  },
  {
    "id": "t64",
    "name": "寒食节",
    "label": "Festival",
    "category": 11,
    "tag": true
  },
  {
    "id": "t65",
    "name": "春节",
    "label": "Festival",
    "category": 11,
    "tag": true
  },
  {
    "id": "t66",
    "name": "清明节",
    "label": "Festival",
    "category": 11,
    "tag": true
  },
  {
    "id": "t67",
    "name": "上巳",
    "label": "Festival",
    "category": 11,
    "tag": true
  },
  {
    "id": "t68",
    "name": "七夕节",
    "label": "Festival",
    "category": 11,
    "tag": true
  },
  {
    "id": "t69",
    "name": "除夕",
    "label": "Festival",
    "category": 11,
    "tag": true
  },
  {
    "id": "t70",
    "name": "祭祀",
    "label": "Festival",
    "category": 11,
    "tag": true
  },
  {
    "id": "t71",
    "name": "中秋节",
    "label": "Festival",
    "category": 11,
    "tag": true
  },
  {
    "id": "t72",
    "name": "元宵节",
    "label": "Festival",
    "category": 11,
    "tag": true
  },
  {
    "id": "t73",
    "name": "竹子",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t74",
    "name": "牡丹",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t75",
    "name": "桃花",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t76",
    "name": "樱桃",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t77",
    "name": "咏柳",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t78",
    "name": "荷花",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t79",
    "name": "石榴",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t80",
    "name": "芙蓉花",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t81",
    "name": "松树",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t82",
    "name": "菊花",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t83",
    "name": "芍药",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t84",
    "name": "杏花",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t85",
    "name": "蔷薇",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t86",
    "name": "梅花",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t87",
    "name": "槿花",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t88",
    "name": "玫瑰",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t89",
    "name": "桐花",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t90",
    "name": "梨花",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t91",
    "name": "紫薇",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t92",
    "name": "萱草",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t93",
    "name": "海棠",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t94",
    "name": "落叶",
    "label": "Plant",
    "category": 12,
    "tag": true
  },
  {
    "id": "t95",
    "name": "鹤",
    "label": "Animal",
    "category": 13,
    "tag": true
  },
  {
    "id": "t96",
    "name": "马",
    "label": "Animal",
    "category": 13,
    "tag": true
  },
  {
    "id": "t97",
    "name": "杜鹃鸟",
    "label": "Animal",
    "category": 13,
    "tag": true
  },
  {
    "id": "t98",
    "name": "蚕",
    "label": "Animal",
    "category": 13,
    "tag": true
  },
  {
    "id": "t99",
    "name": "鹦鹉",
    "label": "Animal",
    "category": 13,
    "tag": true
  },
  {
    "id": "t100",
    "name": "斗鸡",
    "label": "Animal",
    "category": 13,
    "tag": true
  },
  {
    "id": "t101",
    "name": "黄雀",
    "label": "Animal",
    "category": 13,
    "tag": true
  },
  {
    "id": "t102",
    "name": "鹭鸶",
    "label": "Animal",
    "category": 13,
    "tag": true
  },
  {
    "id": "t103",
    "name": "杜鹃",
    "label": "Animal",
    "category": 13,
    "tag": true
  },
  {
    "id": "t104",
    "name": "长安",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t105",
    "name": "金陵",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t106",
    "name": "庐山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t107",
    "name": "华山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t108",
    "name": "黄河",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t109",
    "name": "幽州",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t110",
    "name": "终南山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t111",
    "name": "长江",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t112",
    "name": "潼关",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t113",
    "name": "华清宫",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t114",
    "name": "日本",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t115",
    "name": "龙门",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t116",
    "name": "长城",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t117",
    "name": "天坛",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t118",
    "name": "潮汕",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t119",
    "name": "潮州",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t120",
    "name": "白马寺",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t121",
    "name": "鹳雀楼",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t122",
    "name": "温泉",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t123",
    "name": "天津",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t124",
    "name": "天台山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t125",
    "name": "岳阳楼",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t126",
    "name": "盘山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t127",
    "name": "华严寺",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t128",
    "name": "武侯祠",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t129",
    "name": "冀州",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t130",
    "name": "嵩山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t131",
    "name": "香山寺",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t132",
    "name": "骊山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t133",
    "name": "鄱阳湖",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t134",
    "name": "太行山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t135",
    "name": "黄鹤楼",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t136",
    "name": "滕王阁",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t137",
    "name": "咸阳",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t138",
    "name": "惠山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t139",
    "name": "西湖",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t140",
    "name": "惠山寺",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t141",
    "name": "少林寺",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t142",
    "name": "七里滩",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t143",
    "name": "铜雀台",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t144",
    "name": "寒山寺",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t145",
    "name": "金谷园",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t146",
    "name": "茅山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t147",
    "name": "黄山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t148",
    "name": "湘江",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t149",
    "name": "太湖",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t150",
    "name": "白云亭",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t151",
    "name": "青城山",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t152",
    "name": "宝鸡",
    "label": "Place",
    "category": 14,
    "tag": true
  },
  {
    "id": "t153",
    "name": "离别",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t154",
    "name": "友情",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t155",
    "name": "忧国忧民",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t156",
    "name": "悲愤",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t157",
    "name": "壮志难酬",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t158",
    "name": "亡国",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t159",
    "name": "知音",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t160",
    "name": "孤独",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t161",
    "name": "感叹",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t162",
    "name": "人生",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t163",
    "name": "思念",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t164",
    "name": "伤怀",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t165",
    "name": "坚贞",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t166",
    "name": "表达喜悦",
    "label": "Emotion",
    "category": 15,
    "tag": true
  },
  {
    "id": "t167",
    "name": "农民",
    "label": "Role",
    "category": 16,
    "tag": true
  },
  {
    "id": "t168",
    "name": "王昭君",
    "label": "Role",
    "category": 16,
    "tag": true
  },
  {
    "id": "t169",
    "name": "神仙",
    "label": "Role",
    "category": 16,
    "tag": true
  },
  {
    "id": "t170",
    "name": "诸葛亮",
    "label": "Role",
    "category": 16,
    "tag": true
  },
  {
    "id": "t171",
    "name": "孝子",
    "label": "Role",
    "category": 16,
    "tag": true
  },
  {
    "id": "t172",
    "name": "杨贵妃",
    "label": "Role",
    "category": 16,
    "tag": true
  },
  {
    "id": "t173",
    "name": "儿童",
    "label": "Role",
    "category": 16,
    "tag": true
  },
  {
    "id": "t174",
    "name": "妇女",
    "label": "Role",
    "category": 16,
    "tag": true
  },
  {
    "id": "t175",
    "name": "女子",
    "label": "Role",
    "category": 16,
    "tag": true
  },
  {
    "id": "t176",
    "name": "生病",
    "label": "Life",
    "category": 17,
    "tag": true
  },
  {
    "id": "t177",
    "name": "战争",
    "label": "Life",
    "category": 17,
    "tag": true
  },
  {
    "id": "t178",
    "name": "春游",
    "label": "Life",
    "category": 17,
    "tag": true
  },
  {
    "id": "t179",
    "name": "下棋",
    "label": "Life",
    "category": 17,
    "tag": true
  },
  {
    "id": "t180",
    "name": "祈雨",
    "label": "Life",
    "category": 17,
    "tag": true
  },
  {
    "id": "t181",
    "name": "科举",
    "label": "Life",
    "category": 17,
    "tag": true
  },
  {
    "id": "t182",
    "name": "饮酒",
    "label": "Life",
    "category": 17,
    "tag": true
  },
  {
    "id": "t183",
    "name": "回忆",
    "label": "Life",
    "category": 17,
    "tag": true
  },
  {
    "id": "t184",
    "name": "生活",
    "label": "Life",
    "category": 17,
    "tag": true
  },
  {
    "id": "t185",
    "name": "劳动",
    "label": "Life",
    "category": 17,
    "tag": true
  },
  {
    "id": "t186",
    "name": "登山",
    "label": "Life",
    "category": 17,
    "tag": true
  },
  {
    "id": "t187",
    "name": "柳宗元三戒",
    "label": "Tag",
    "category": 18,
    "tag": true
  },
  {
    "id": "t188",
    "name": "南园十三首",
    "label": "Tag",
    "category": 18,
    "tag": true
  },
  {
    "id": "t189",
    "name": "经典咏流传",
    "label": "Tag",
    "category": 18,
    "tag": true
  },
  {
    "id": "t190",
    "name": "复仇",
    "label": "Tag",
    "category": 18,
    "tag": true
  }
]

export const poetLinks = [
  {
    "source": "P0002",
    "target": "s1",
    "value": "同流派"
  },
  {
    "source": "P0001",
    "target": "s2",
    "value": "同流派"
  },
  {
    "source": "P0025",
    "target": "s3",
    "value": "同流派"
  },
  {
    "source": "P0045",
    "target": "s3",
    "value": "同流派"
  },
  {
    "source": "P0140",
    "target": "s3",
    "value": "同流派"
  },
  {
    "source": "P0009",
    "target": "s3",
    "value": "同流派"
  },
  {
    "source": "P0216",
    "target": "s3",
    "value": "同流派"
  },
  {
    "source": "P0049",
    "target": "s4",
    "value": "同流派"
  },
  {
    "source": "P0021",
    "target": "s4",
    "value": "同流派"
  },
  {
    "source": "P0060",
    "target": "s4",
    "value": "同流派"
  },
  {
    "source": "P0418",
    "target": "s4",
    "value": "同流派"
  },
  {
    "source": "P0092",
    "target": "s4",
    "value": "同流派"
  },
  {
    "source": "P0064",
    "target": "s4",
    "value": "同流派"
  },
  {
    "source": "P0000",
    "target": "s5",
    "value": "同流派"
  },
  {
    "source": "P0005",
    "target": "s5",
    "value": "同流派"
  },
  {
    "source": "P0017",
    "target": "s5",
    "value": "同流派"
  },
  {
    "source": "P0010",
    "target": "s5",
    "value": "同流派"
  },
  {
    "source": "P0088",
    "target": "s5",
    "value": "同流派"
  },
  {
    "source": "P0019",
    "target": "s6",
    "value": "同流派"
  },
  {
    "source": "P0020",
    "target": "s6",
    "value": "同流派"
  },
  {
    "source": "P0023",
    "target": "s6",
    "value": "同流派"
  },
  {
    "source": "P0042",
    "target": "s6",
    "value": "同流派"
  },
  {
    "source": "P0028",
    "target": "s7",
    "value": "同流派"
  },
  {
    "source": "P0033",
    "target": "s7",
    "value": "同流派"
  },
  {
    "source": "P0164",
    "target": "s7",
    "value": "同流派"
  },
  {
    "source": "P0103",
    "target": "s8",
    "value": "同流派"
  },
  {
    "source": "P0193",
    "target": "s8",
    "value": "同流派"
  },
  {
    "source": "P0095",
    "target": "s8",
    "value": "同流派"
  },
  {
    "source": "P0085",
    "target": "s8",
    "value": "同流派"
  },
  {
    "source": "P0012",
    "target": "s9",
    "value": "同流派"
  },
  {
    "source": "P0032",
    "target": "s9",
    "value": "同流派"
  },
  {
    "source": "P0074",
    "target": "s9",
    "value": "同流派"
  },
  {
    "source": "P0070",
    "target": "s9",
    "value": "同流派"
  },
  {
    "source": "P0002",
    "target": "o1",
    "value": "祖籍"
  },
  {
    "source": "P0001",
    "target": "o2",
    "value": "祖籍"
  },
  {
    "source": "P0025",
    "target": "o3",
    "value": "祖籍"
  },
  {
    "source": "P0000",
    "target": "o3",
    "value": "祖籍"
  },
  {
    "source": "P0045",
    "target": "o4",
    "value": "祖籍"
  },
  {
    "source": "P0019",
    "target": "o5",
    "value": "祖籍"
  },
  {
    "source": "P0065",
    "target": "o6",
    "value": "祖籍"
  },
  {
    "source": "P0003",
    "target": "o7",
    "value": "祖籍"
  },
  {
    "source": "P0005",
    "target": "o7",
    "value": "祖籍"
  },
  {
    "source": "P0011",
    "target": "o8",
    "value": "祖籍"
  },
  {
    "source": "P0008",
    "target": "o9",
    "value": "祖籍"
  },
  {
    "source": "P0002",
    "target": "P0001",
    "value": "好友"
  },
  {
    "source": "P0002",
    "target": "P0045",
    "value": "好友"
  },
  {
    "source": "P0002",
    "target": "P0245",
    "value": "好友"
  },
  {
    "source": "P0025",
    "target": "P0045",
    "value": "好友"
  },
  {
    "source": "P0025",
    "target": "P0216",
    "value": "好友"
  },
  {
    "source": "P0052",
    "target": "P0025",
    "value": "好友"
  },
  {
    "source": "P0000",
    "target": "P0005",
    "value": "好友"
  },
  {
    "source": "P0000",
    "target": "P0003",
    "value": "好友"
  },
  {
    "source": "P0065",
    "target": "P0003",
    "value": "好友"
  },
  {
    "source": "P0019",
    "target": "P0065",
    "value": "好友"
  },
  {
    "source": "P0019",
    "target": "P0020",
    "value": "好友"
  },
  {
    "source": "P0019",
    "target": "P0023",
    "value": "好友"
  },
  {
    "source": "P0049",
    "target": "P0021",
    "value": "好友"
  },
  {
    "source": "P0049",
    "target": "P0060",
    "value": "好友"
  },
  {
    "source": "P0021",
    "target": "P0060",
    "value": "好友"
  },
  {
    "source": "P0020",
    "target": "P0023",
    "value": "好友"
  },
  {
    "source": "P0005",
    "target": "P0017",
    "value": "好友"
  },
  {
    "source": "P0000",
    "target": "P0017",
    "value": "好友"
  },
  {
    "source": "P0025",
    "target": "P0376",
    "value": "兄弟"
  },
  {
    "source": "P0000",
    "target": "P0440",
    "value": "兄弟"
  },
  {
    "source": "P0002",
    "target": "g1",
    "value": "擅长",
    "count": 25
  },
  {
    "source": "P0001",
    "target": "g1",
    "value": "擅长",
    "count": 17
  },
  {
    "source": "P0025",
    "target": "g1",
    "value": "擅长",
    "count": 5
  },
  {
    "source": "P0000",
    "target": "g1",
    "value": "擅长",
    "count": 14
  },
  {
    "source": "P0005",
    "target": "g1",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0003",
    "target": "g1",
    "value": "擅长",
    "count": 4
  },
  {
    "source": "P0065",
    "target": "g1",
    "value": "擅长",
    "count": 4
  },
  {
    "source": "P0019",
    "target": "g1",
    "value": "擅长",
    "count": 4
  },
  {
    "source": "P0020",
    "target": "g1",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0023",
    "target": "g1",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0042",
    "target": "g1",
    "value": "擅长",
    "count": 13
  },
  {
    "source": "P0049",
    "target": "g1",
    "value": "擅长",
    "count": 5
  },
  {
    "source": "P0021",
    "target": "g1",
    "value": "擅长",
    "count": 6
  },
  {
    "source": "P0060",
    "target": "g1",
    "value": "擅长",
    "count": 9
  },
  {
    "source": "P0418",
    "target": "g1",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0140",
    "target": "g1",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0009",
    "target": "g1",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0245",
    "target": "g1",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0095",
    "target": "g1",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0008",
    "target": "g1",
    "value": "擅长",
    "count": 34
  },
  {
    "source": "P0011",
    "target": "g1",
    "value": "擅长",
    "count": 15
  },
  {
    "source": "P0028",
    "target": "g1",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0033",
    "target": "g1",
    "value": "擅长",
    "count": 3
  },
  {
    "source": "P0010",
    "target": "g1",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0014",
    "target": "g1",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0157",
    "target": "g1",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0064",
    "target": "g1",
    "value": "擅长",
    "count": 5
  },
  {
    "source": "P0074",
    "target": "g1",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0002",
    "target": "g2",
    "value": "擅长",
    "count": 43
  },
  {
    "source": "P0001",
    "target": "g2",
    "value": "擅长",
    "count": 66
  },
  {
    "source": "P0025",
    "target": "g2",
    "value": "擅长",
    "count": 17
  },
  {
    "source": "P0045",
    "target": "g2",
    "value": "擅长",
    "count": 11
  },
  {
    "source": "P0000",
    "target": "g2",
    "value": "擅长",
    "count": 4
  },
  {
    "source": "P0003",
    "target": "g2",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0065",
    "target": "g2",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0042",
    "target": "g2",
    "value": "擅长",
    "count": 10
  },
  {
    "source": "P0049",
    "target": "g2",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0021",
    "target": "g2",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0140",
    "target": "g2",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0009",
    "target": "g2",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0052",
    "target": "g2",
    "value": "擅长",
    "count": 3
  },
  {
    "source": "P0245",
    "target": "g2",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0103",
    "target": "g2",
    "value": "擅长",
    "count": 3
  },
  {
    "source": "P0193",
    "target": "g2",
    "value": "擅长",
    "count": 3
  },
  {
    "source": "P0095",
    "target": "g2",
    "value": "擅长",
    "count": 4
  },
  {
    "source": "P0085",
    "target": "g2",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0008",
    "target": "g2",
    "value": "擅长",
    "count": 13
  },
  {
    "source": "P0028",
    "target": "g2",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0033",
    "target": "g2",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0014",
    "target": "g2",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0036",
    "target": "g2",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0012",
    "target": "g2",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0002",
    "target": "g3",
    "value": "擅长",
    "count": 20
  },
  {
    "source": "P0001",
    "target": "g3",
    "value": "擅长",
    "count": 7
  },
  {
    "source": "P0025",
    "target": "g3",
    "value": "擅长",
    "count": 17
  },
  {
    "source": "P0045",
    "target": "g3",
    "value": "擅长",
    "count": 3
  },
  {
    "source": "P0000",
    "target": "g3",
    "value": "擅长",
    "count": 7
  },
  {
    "source": "P0003",
    "target": "g3",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0065",
    "target": "g3",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0023",
    "target": "g3",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0042",
    "target": "g3",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0021",
    "target": "g3",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0060",
    "target": "g3",
    "value": "擅长",
    "count": 3
  },
  {
    "source": "P0418",
    "target": "g3",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0009",
    "target": "g3",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0103",
    "target": "g3",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0095",
    "target": "g3",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0085",
    "target": "g3",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0008",
    "target": "g3",
    "value": "擅长",
    "count": 5
  },
  {
    "source": "P0010",
    "target": "g3",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0088",
    "target": "g3",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0064",
    "target": "g3",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0032",
    "target": "g3",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0070",
    "target": "g3",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0002",
    "target": "g4",
    "value": "擅长",
    "count": 8
  },
  {
    "source": "P0001",
    "target": "g4",
    "value": "擅长",
    "count": 50
  },
  {
    "source": "P0025",
    "target": "g4",
    "value": "擅长",
    "count": 9
  },
  {
    "source": "P0000",
    "target": "g4",
    "value": "擅长",
    "count": 16
  },
  {
    "source": "P0003",
    "target": "g4",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0065",
    "target": "g4",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0042",
    "target": "g4",
    "value": "擅长",
    "count": 5
  },
  {
    "source": "P0049",
    "target": "g4",
    "value": "擅长",
    "count": 3
  },
  {
    "source": "P0021",
    "target": "g4",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0060",
    "target": "g4",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0092",
    "target": "g4",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0009",
    "target": "g4",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0145",
    "target": "g4",
    "value": "擅长",
    "count": 3
  },
  {
    "source": "P0008",
    "target": "g4",
    "value": "擅长",
    "count": 28
  },
  {
    "source": "P0011",
    "target": "g4",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0028",
    "target": "g4",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0033",
    "target": "g4",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0010",
    "target": "g4",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0088",
    "target": "g4",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0014",
    "target": "g4",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0036",
    "target": "g4",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0002",
    "target": "g5",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0001",
    "target": "g5",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0025",
    "target": "g5",
    "value": "擅长",
    "count": 3
  },
  {
    "source": "P0045",
    "target": "g5",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0000",
    "target": "g5",
    "value": "擅长",
    "count": 4
  },
  {
    "source": "P0003",
    "target": "g5",
    "value": "擅长",
    "count": 4
  },
  {
    "source": "P0019",
    "target": "g5",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0020",
    "target": "g5",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0042",
    "target": "g5",
    "value": "擅长",
    "count": 15
  },
  {
    "source": "P0049",
    "target": "g5",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0021",
    "target": "g5",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0060",
    "target": "g5",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0103",
    "target": "g5",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0095",
    "target": "g5",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0085",
    "target": "g5",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0008",
    "target": "g5",
    "value": "擅长",
    "count": 2
  },
  {
    "source": "P0028",
    "target": "g5",
    "value": "擅长",
    "count": 7
  },
  {
    "source": "P0033",
    "target": "g5",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0017",
    "target": "g5",
    "value": "擅长",
    "count": 3
  },
  {
    "source": "P0074",
    "target": "g5",
    "value": "擅长",
    "count": 1
  },
  {
    "source": "P0002",
    "target": "w1",
    "value": "代表作"
  },
  {
    "source": "P0002",
    "target": "w2",
    "value": "代表作"
  },
  {
    "source": "P0002",
    "target": "w3",
    "value": "代表作"
  },
  {
    "source": "P0002",
    "target": "w4",
    "value": "代表作"
  },
  {
    "source": "P0002",
    "target": "w5",
    "value": "代表作"
  },
  {
    "source": "P0002",
    "target": "w6",
    "value": "代表作"
  },
  {
    "source": "P0002",
    "target": "w7",
    "value": "代表作"
  },
  {
    "source": "P0002",
    "target": "w8",
    "value": "代表作"
  },
  {
    "source": "P0001",
    "target": "w9",
    "value": "代表作"
  },
  {
    "source": "P0001",
    "target": "w10",
    "value": "代表作"
  },
  {
    "source": "P0001",
    "target": "w11",
    "value": "代表作"
  },
  {
    "source": "P0001",
    "target": "w12",
    "value": "代表作"
  },
  {
    "source": "P0001",
    "target": "w13",
    "value": "代表作"
  },
  {
    "source": "P0001",
    "target": "w14",
    "value": "代表作"
  },
  {
    "source": "P0001",
    "target": "w15",
    "value": "代表作"
  },
  {
    "source": "P0001",
    "target": "w16",
    "value": "代表作"
  },
  {
    "source": "P0025",
    "target": "w17",
    "value": "代表作"
  },
  {
    "source": "P0025",
    "target": "w18",
    "value": "代表作"
  },
  {
    "source": "P0025",
    "target": "w19",
    "value": "代表作"
  },
  {
    "source": "P0025",
    "target": "w20",
    "value": "代表作"
  },
  {
    "source": "P0025",
    "target": "w21",
    "value": "代表作"
  },
  {
    "source": "P0025",
    "target": "w22",
    "value": "代表作"
  },
  {
    "source": "P0025",
    "target": "w23",
    "value": "代表作"
  },
  {
    "source": "P0025",
    "target": "w24",
    "value": "代表作"
  },
  {
    "source": "P0045",
    "target": "w25",
    "value": "代表作"
  },
  {
    "source": "P0045",
    "target": "w26",
    "value": "代表作"
  },
  {
    "source": "P0045",
    "target": "w27",
    "value": "代表作"
  },
  {
    "source": "P0045",
    "target": "w28",
    "value": "代表作"
  },
  {
    "source": "P0045",
    "target": "w29",
    "value": "代表作"
  },
  {
    "source": "P0045",
    "target": "w30",
    "value": "代表作"
  },
  {
    "source": "P0045",
    "target": "w31",
    "value": "代表作"
  },
  {
    "source": "P0045",
    "target": "w32",
    "value": "代表作"
  },
  {
    "source": "P0000",
    "target": "w33",
    "value": "代表作"
  },
  {
    "source": "P0000",
    "target": "w34",
    "value": "代表作"
  },
  {
    "source": "P0000",
    "target": "w35",
    "value": "代表作"
  },
  {
    "source": "P0000",
    "target": "w36",
    "value": "代表作"
  },
  {
    "source": "P0000",
    "target": "w37",
    "value": "代表作"
  },
  {
    "source": "P0005",
    "target": "w38",
    "value": "代表作"
  },
  {
    "source": "P0005",
    "target": "w39",
    "value": "代表作"
  },
  {
    "source": "P0005",
    "target": "w40",
    "value": "代表作"
  },
  {
    "source": "P0005",
    "target": "w41",
    "value": "代表作"
  },
  {
    "source": "P0005",
    "target": "w42",
    "value": "代表作"
  },
  {
    "source": "P0005",
    "target": "w43",
    "value": "代表作"
  },
  {
    "source": "P0005",
    "target": "w44",
    "value": "代表作"
  },
  {
    "source": "P0005",
    "target": "w45",
    "value": "代表作"
  },
  {
    "source": "P0003",
    "target": "w46",
    "value": "代表作"
  },
  {
    "source": "P0003",
    "target": "w47",
    "value": "代表作"
  },
  {
    "source": "P0003",
    "target": "w48",
    "value": "代表作"
  },
  {
    "source": "P0003",
    "target": "w49",
    "value": "代表作"
  },
  {
    "source": "P0065",
    "target": "w50",
    "value": "代表作"
  },
  {
    "source": "P0065",
    "target": "w51",
    "value": "代表作"
  },
  {
    "source": "P0065",
    "target": "w52",
    "value": "代表作"
  },
  {
    "source": "P0065",
    "target": "w53",
    "value": "代表作"
  },
  {
    "source": "P0065",
    "target": "w54",
    "value": "代表作"
  },
  {
    "source": "P0019",
    "target": "w55",
    "value": "代表作"
  },
  {
    "source": "P0019",
    "target": "w56",
    "value": "代表作"
  },
  {
    "source": "P0019",
    "target": "w57",
    "value": "代表作"
  },
  {
    "source": "P0019",
    "target": "w58",
    "value": "代表作"
  },
  {
    "source": "P0020",
    "target": "w59",
    "value": "代表作"
  },
  {
    "source": "P0020",
    "target": "w60",
    "value": "代表作"
  },
  {
    "source": "P0020",
    "target": "w61",
    "value": "代表作"
  },
  {
    "source": "P0020",
    "target": "w62",
    "value": "代表作"
  },
  {
    "source": "P0020",
    "target": "w63",
    "value": "代表作"
  },
  {
    "source": "P0020",
    "target": "w64",
    "value": "代表作"
  },
  {
    "source": "P0020",
    "target": "w65",
    "value": "代表作"
  },
  {
    "source": "P0020",
    "target": "w66",
    "value": "代表作"
  },
  {
    "source": "P0023",
    "target": "w67",
    "value": "代表作"
  },
  {
    "source": "P0023",
    "target": "w68",
    "value": "代表作"
  },
  {
    "source": "P0023",
    "target": "w69",
    "value": "代表作"
  },
  {
    "source": "P0023",
    "target": "w70",
    "value": "代表作"
  },
  {
    "source": "P0023",
    "target": "w71",
    "value": "代表作"
  },
  {
    "source": "P0023",
    "target": "w72",
    "value": "代表作"
  },
  {
    "source": "P0023",
    "target": "w73",
    "value": "代表作"
  },
  {
    "source": "P0023",
    "target": "w74",
    "value": "代表作"
  },
  {
    "source": "P0042",
    "target": "w75",
    "value": "代表作"
  },
  {
    "source": "P0042",
    "target": "w76",
    "value": "代表作"
  },
  {
    "source": "P0042",
    "target": "w77",
    "value": "代表作"
  },
  {
    "source": "P0042",
    "target": "w78",
    "value": "代表作"
  },
  {
    "source": "P0042",
    "target": "w79",
    "value": "代表作"
  },
  {
    "source": "P0042",
    "target": "w80",
    "value": "代表作"
  },
  {
    "source": "P0042",
    "target": "w81",
    "value": "代表作"
  },
  {
    "source": "P0042",
    "target": "w82",
    "value": "代表作"
  },
  {
    "source": "P0049",
    "target": "w83",
    "value": "代表作"
  },
  {
    "source": "P0049",
    "target": "w84",
    "value": "代表作"
  },
  {
    "source": "P0049",
    "target": "w85",
    "value": "代表作"
  },
  {
    "source": "P0049",
    "target": "w86",
    "value": "代表作"
  },
  {
    "source": "P0049",
    "target": "w87",
    "value": "代表作"
  },
  {
    "source": "P0049",
    "target": "w88",
    "value": "代表作"
  },
  {
    "source": "P0049",
    "target": "w89",
    "value": "代表作"
  },
  {
    "source": "P0049",
    "target": "w90",
    "value": "代表作"
  },
  {
    "source": "P0021",
    "target": "w91",
    "value": "代表作"
  },
  {
    "source": "P0021",
    "target": "w92",
    "value": "代表作"
  },
  {
    "source": "P0021",
    "target": "w93",
    "value": "代表作"
  },
  {
    "source": "P0021",
    "target": "w94",
    "value": "代表作"
  },
  {
    "source": "P0021",
    "target": "w95",
    "value": "代表作"
  },
  {
    "source": "P0021",
    "target": "w96",
    "value": "代表作"
  },
  {
    "source": "P0021",
    "target": "w97",
    "value": "代表作"
  },
  {
    "source": "P0060",
    "target": "w98",
    "value": "代表作"
  },
  {
    "source": "P0060",
    "target": "w99",
    "value": "代表作"
  },
  {
    "source": "P0060",
    "target": "w100",
    "value": "代表作"
  },
  {
    "source": "P0060",
    "target": "w101",
    "value": "代表作"
  },
  {
    "source": "P0060",
    "target": "w102",
    "value": "代表作"
  },
  {
    "source": "P0060",
    "target": "w103",
    "value": "代表作"
  },
  {
    "source": "P0060",
    "target": "w104",
    "value": "代表作"
  },
  {
    "source": "P0418",
    "target": "w105",
    "value": "代表作"
  },
  {
    "source": "P0418",
    "target": "w106",
    "value": "代表作"
  },
  {
    "source": "P0418",
    "target": "w107",
    "value": "代表作"
  },
  {
    "source": "P0092",
    "target": "w108",
    "value": "代表作"
  },
  {
    "source": "P0092",
    "target": "w109",
    "value": "代表作"
  },
  {
    "source": "P0092",
    "target": "w110",
    "value": "代表作"
  },
  {
    "source": "P0092",
    "target": "w111",
    "value": "代表作"
  },
  {
    "source": "P0092",
    "target": "w112",
    "value": "代表作"
  },
  {
    "source": "P0092",
    "target": "w113",
    "value": "代表作"
  },
  {
    "source": "P0092",
    "target": "w114",
    "value": "代表作"
  },
  {
    "source": "P0092",
    "target": "w115",
    "value": "代表作"
  },
  {
    "source": "P0140",
    "target": "w116",
    "value": "代表作"
  },
  {
    "source": "P0140",
    "target": "w117",
    "value": "代表作"
  },
  {
    "source": "P0140",
    "target": "w118",
    "value": "代表作"
  },
  {
    "source": "P0140",
    "target": "w119",
    "value": "代表作"
  },
  {
    "source": "P0140",
    "target": "w120",
    "value": "代表作"
  },
  {
    "source": "P0140",
    "target": "w121",
    "value": "代表作"
  },
  {
    "source": "P0140",
    "target": "w122",
    "value": "代表作"
  },
  {
    "source": "P0140",
    "target": "w123",
    "value": "代表作"
  },
  {
    "source": "P0009",
    "target": "w124",
    "value": "代表作"
  },
  {
    "source": "P0009",
    "target": "w125",
    "value": "代表作"
  },
  {
    "source": "P0009",
    "target": "w126",
    "value": "代表作"
  },
  {
    "source": "P0009",
    "target": "w127",
    "value": "代表作"
  },
  {
    "source": "P0009",
    "target": "w128",
    "value": "代表作"
  },
  {
    "source": "P0009",
    "target": "w129",
    "value": "代表作"
  },
  {
    "source": "P0009",
    "target": "w130",
    "value": "代表作"
  },
  {
    "source": "P0009",
    "target": "w131",
    "value": "代表作"
  },
  {
    "source": "P0216",
    "target": "w132",
    "value": "代表作"
  },
  {
    "source": "P0216",
    "target": "w133",
    "value": "代表作"
  },
  {
    "source": "P0216",
    "target": "w134",
    "value": "代表作"
  },
  {
    "source": "P0216",
    "target": "w135",
    "value": "代表作"
  },
  {
    "source": "P0216",
    "target": "w136",
    "value": "代表作"
  },
  {
    "source": "P0216",
    "target": "w137",
    "value": "代表作"
  },
  {
    "source": "P0216",
    "target": "w138",
    "value": "代表作"
  },
  {
    "source": "P0216",
    "target": "w139",
    "value": "代表作"
  },
  {
    "source": "P0052",
    "target": "w140",
    "value": "代表作"
  },
  {
    "source": "P0052",
    "target": "w141",
    "value": "代表作"
  },
  {
    "source": "P0052",
    "target": "w142",
    "value": "代表作"
  },
  {
    "source": "P0052",
    "target": "w143",
    "value": "代表作"
  },
  {
    "source": "P0052",
    "target": "w144",
    "value": "代表作"
  },
  {
    "source": "P0052",
    "target": "w145",
    "value": "代表作"
  },
  {
    "source": "P0052",
    "target": "w146",
    "value": "代表作"
  },
  {
    "source": "P0052",
    "target": "w147",
    "value": "代表作"
  },
  {
    "source": "P0091",
    "target": "w148",
    "value": "代表作"
  },
  {
    "source": "P0091",
    "target": "w149",
    "value": "代表作"
  },
  {
    "source": "P0091",
    "target": "w150",
    "value": "代表作"
  },
  {
    "source": "P0091",
    "target": "w151",
    "value": "代表作"
  },
  {
    "source": "P0091",
    "target": "w152",
    "value": "代表作"
  },
  {
    "source": "P0091",
    "target": "w153",
    "value": "代表作"
  },
  {
    "source": "P0091",
    "target": "w154",
    "value": "代表作"
  },
  {
    "source": "P0091",
    "target": "w155",
    "value": "代表作"
  },
  {
    "source": "P0245",
    "target": "w156",
    "value": "代表作"
  },
  {
    "source": "P0245",
    "target": "w157",
    "value": "代表作"
  },
  {
    "source": "P0245",
    "target": "w158",
    "value": "代表作"
  },
  {
    "source": "P0245",
    "target": "w159",
    "value": "代表作"
  },
  {
    "source": "P0245",
    "target": "w160",
    "value": "代表作"
  },
  {
    "source": "P0245",
    "target": "w161",
    "value": "代表作"
  },
  {
    "source": "P0245",
    "target": "w162",
    "value": "代表作"
  },
  {
    "source": "P0245",
    "target": "w163",
    "value": "代表作"
  },
  {
    "source": "P0145",
    "target": "w164",
    "value": "代表作"
  },
  {
    "source": "P0145",
    "target": "w165",
    "value": "代表作"
  },
  {
    "source": "P0145",
    "target": "w166",
    "value": "代表作"
  },
  {
    "source": "P0103",
    "target": "w167",
    "value": "代表作"
  },
  {
    "source": "P0103",
    "target": "w168",
    "value": "代表作"
  },
  {
    "source": "P0103",
    "target": "w169",
    "value": "代表作"
  },
  {
    "source": "P0103",
    "target": "w170",
    "value": "代表作"
  },
  {
    "source": "P0103",
    "target": "w171",
    "value": "代表作"
  },
  {
    "source": "P0103",
    "target": "w172",
    "value": "代表作"
  },
  {
    "source": "P0103",
    "target": "w173",
    "value": "代表作"
  },
  {
    "source": "P0103",
    "target": "w174",
    "value": "代表作"
  },
  {
    "source": "P0193",
    "target": "w175",
    "value": "代表作"
  },
  {
    "source": "P0193",
    "target": "w176",
    "value": "代表作"
  },
  {
    "source": "P0193",
    "target": "w177",
    "value": "代表作"
  },
  {
    "source": "P0193",
    "target": "w178",
    "value": "代表作"
  },
  {
    "source": "P0193",
    "target": "w179",
    "value": "代表作"
  },
  {
    "source": "P0193",
    "target": "w180",
    "value": "代表作"
  },
  {
    "source": "P0193",
    "target": "w181",
    "value": "代表作"
  },
  {
    "source": "P0193",
    "target": "w182",
    "value": "代表作"
  },
  {
    "source": "P0095",
    "target": "w183",
    "value": "代表作"
  },
  {
    "source": "P0095",
    "target": "w184",
    "value": "代表作"
  },
  {
    "source": "P0095",
    "target": "w185",
    "value": "代表作"
  },
  {
    "source": "P0095",
    "target": "w186",
    "value": "代表作"
  },
  {
    "source": "P0095",
    "target": "w187",
    "value": "代表作"
  },
  {
    "source": "P0095",
    "target": "w188",
    "value": "代表作"
  },
  {
    "source": "P0095",
    "target": "w189",
    "value": "代表作"
  },
  {
    "source": "P0095",
    "target": "w190",
    "value": "代表作"
  },
  {
    "source": "P0085",
    "target": "w191",
    "value": "代表作"
  },
  {
    "source": "P0085",
    "target": "w192",
    "value": "代表作"
  },
  {
    "source": "P0085",
    "target": "w193",
    "value": "代表作"
  },
  {
    "source": "P0085",
    "target": "w194",
    "value": "代表作"
  },
  {
    "source": "P0085",
    "target": "w195",
    "value": "代表作"
  },
  {
    "source": "P0085",
    "target": "w196",
    "value": "代表作"
  },
  {
    "source": "P0085",
    "target": "w197",
    "value": "代表作"
  },
  {
    "source": "P0085",
    "target": "w198",
    "value": "代表作"
  },
  {
    "source": "P0008",
    "target": "w199",
    "value": "代表作"
  },
  {
    "source": "P0008",
    "target": "w200",
    "value": "代表作"
  },
  {
    "source": "P0008",
    "target": "w201",
    "value": "代表作"
  },
  {
    "source": "P0008",
    "target": "w202",
    "value": "代表作"
  },
  {
    "source": "P0008",
    "target": "w203",
    "value": "代表作"
  },
  {
    "source": "P0008",
    "target": "w204",
    "value": "代表作"
  },
  {
    "source": "P0008",
    "target": "w205",
    "value": "代表作"
  },
  {
    "source": "P0008",
    "target": "w206",
    "value": "代表作"
  },
  {
    "source": "P0011",
    "target": "w207",
    "value": "代表作"
  },
  {
    "source": "P0011",
    "target": "w208",
    "value": "代表作"
  },
  {
    "source": "P0011",
    "target": "w209",
    "value": "代表作"
  },
  {
    "source": "P0011",
    "target": "w210",
    "value": "代表作"
  },
  {
    "source": "P0011",
    "target": "w211",
    "value": "代表作"
  },
  {
    "source": "P0011",
    "target": "w212",
    "value": "代表作"
  },
  {
    "source": "P0011",
    "target": "w213",
    "value": "代表作"
  },
  {
    "source": "P0011",
    "target": "w214",
    "value": "代表作"
  },
  {
    "source": "P0028",
    "target": "w215",
    "value": "代表作"
  },
  {
    "source": "P0028",
    "target": "w216",
    "value": "代表作"
  },
  {
    "source": "P0028",
    "target": "w217",
    "value": "代表作"
  },
  {
    "source": "P0028",
    "target": "w218",
    "value": "代表作"
  },
  {
    "source": "P0033",
    "target": "w219",
    "value": "代表作"
  },
  {
    "source": "P0033",
    "target": "w220",
    "value": "代表作"
  },
  {
    "source": "P0033",
    "target": "w221",
    "value": "代表作"
  },
  {
    "source": "P0164",
    "target": "w222",
    "value": "代表作"
  },
  {
    "source": "P0164",
    "target": "w223",
    "value": "代表作"
  },
  {
    "source": "P0164",
    "target": "w224",
    "value": "代表作"
  },
  {
    "source": "P0164",
    "target": "w225",
    "value": "代表作"
  },
  {
    "source": "P0164",
    "target": "w226",
    "value": "代表作"
  },
  {
    "source": "P0164",
    "target": "w227",
    "value": "代表作"
  },
  {
    "source": "P0164",
    "target": "w228",
    "value": "代表作"
  },
  {
    "source": "P0164",
    "target": "w229",
    "value": "代表作"
  },
  {
    "source": "P0017",
    "target": "w230",
    "value": "代表作"
  },
  {
    "source": "P0017",
    "target": "w231",
    "value": "代表作"
  },
  {
    "source": "P0017",
    "target": "w232",
    "value": "代表作"
  },
  {
    "source": "P0017",
    "target": "w233",
    "value": "代表作"
  },
  {
    "source": "P0017",
    "target": "w234",
    "value": "代表作"
  },
  {
    "source": "P0017",
    "target": "w235",
    "value": "代表作"
  },
  {
    "source": "P0017",
    "target": "w236",
    "value": "代表作"
  },
  {
    "source": "P0017",
    "target": "w237",
    "value": "代表作"
  },
  {
    "source": "P0010",
    "target": "w238",
    "value": "代表作"
  },
  {
    "source": "P0010",
    "target": "w239",
    "value": "代表作"
  },
  {
    "source": "P0010",
    "target": "w240",
    "value": "代表作"
  },
  {
    "source": "P0010",
    "target": "w241",
    "value": "代表作"
  },
  {
    "source": "P0010",
    "target": "w242",
    "value": "代表作"
  },
  {
    "source": "P0010",
    "target": "w243",
    "value": "代表作"
  },
  {
    "source": "P0010",
    "target": "w244",
    "value": "代表作"
  },
  {
    "source": "P0010",
    "target": "w245",
    "value": "代表作"
  },
  {
    "source": "P0088",
    "target": "w246",
    "value": "代表作"
  },
  {
    "source": "P0088",
    "target": "w247",
    "value": "代表作"
  },
  {
    "source": "P0088",
    "target": "w248",
    "value": "代表作"
  },
  {
    "source": "P0088",
    "target": "w249",
    "value": "代表作"
  },
  {
    "source": "P0088",
    "target": "w250",
    "value": "代表作"
  },
  {
    "source": "P0088",
    "target": "w251",
    "value": "代表作"
  },
  {
    "source": "P0088",
    "target": "w252",
    "value": "代表作"
  },
  {
    "source": "P0088",
    "target": "w253",
    "value": "代表作"
  },
  {
    "source": "P0376",
    "target": "w254",
    "value": "代表作"
  },
  {
    "source": "P0376",
    "target": "w255",
    "value": "代表作"
  },
  {
    "source": "P0376",
    "target": "w256",
    "value": "代表作"
  },
  {
    "source": "P0376",
    "target": "w257",
    "value": "代表作"
  },
  {
    "source": "P0376",
    "target": "w258",
    "value": "代表作"
  },
  {
    "source": "P0376",
    "target": "w259",
    "value": "代表作"
  },
  {
    "source": "P0376",
    "target": "w260",
    "value": "代表作"
  },
  {
    "source": "P0440",
    "target": "w261",
    "value": "代表作"
  },
  {
    "source": "P0440",
    "target": "w262",
    "value": "代表作"
  },
  {
    "source": "P0440",
    "target": "w263",
    "value": "代表作"
  },
  {
    "source": "P0440",
    "target": "w264",
    "value": "代表作"
  },
  {
    "source": "P0440",
    "target": "w265",
    "value": "代表作"
  },
  {
    "source": "P0440",
    "target": "w266",
    "value": "代表作"
  },
  {
    "source": "P0440",
    "target": "w267",
    "value": "代表作"
  },
  {
    "source": "P0014",
    "target": "w268",
    "value": "代表作"
  },
  {
    "source": "P0014",
    "target": "w269",
    "value": "代表作"
  },
  {
    "source": "P0014",
    "target": "w270",
    "value": "代表作"
  },
  {
    "source": "P0014",
    "target": "w271",
    "value": "代表作"
  },
  {
    "source": "P0014",
    "target": "w272",
    "value": "代表作"
  },
  {
    "source": "P0014",
    "target": "w273",
    "value": "代表作"
  },
  {
    "source": "P0014",
    "target": "w274",
    "value": "代表作"
  },
  {
    "source": "P0014",
    "target": "w275",
    "value": "代表作"
  },
  {
    "source": "P0691",
    "target": "w276",
    "value": "代表作"
  },
  {
    "source": "P0691",
    "target": "w277",
    "value": "代表作"
  },
  {
    "source": "P0691",
    "target": "w278",
    "value": "代表作"
  },
  {
    "source": "P0157",
    "target": "w279",
    "value": "代表作"
  },
  {
    "source": "P0157",
    "target": "w280",
    "value": "代表作"
  },
  {
    "source": "P0157",
    "target": "w281",
    "value": "代表作"
  },
  {
    "source": "P0157",
    "target": "w282",
    "value": "代表作"
  },
  {
    "source": "P0157",
    "target": "w283",
    "value": "代表作"
  },
  {
    "source": "P0157",
    "target": "w284",
    "value": "代表作"
  },
  {
    "source": "P0157",
    "target": "w285",
    "value": "代表作"
  },
  {
    "source": "P0157",
    "target": "w286",
    "value": "代表作"
  },
  {
    "source": "P0036",
    "target": "w287",
    "value": "代表作"
  },
  {
    "source": "P0036",
    "target": "w288",
    "value": "代表作"
  },
  {
    "source": "P0036",
    "target": "w289",
    "value": "代表作"
  },
  {
    "source": "P0036",
    "target": "w290",
    "value": "代表作"
  },
  {
    "source": "P0036",
    "target": "w291",
    "value": "代表作"
  },
  {
    "source": "P0036",
    "target": "w292",
    "value": "代表作"
  },
  {
    "source": "P0036",
    "target": "w293",
    "value": "代表作"
  },
  {
    "source": "P0036",
    "target": "w294",
    "value": "代表作"
  },
  {
    "source": "P0015",
    "target": "w295",
    "value": "代表作"
  },
  {
    "source": "P0015",
    "target": "w296",
    "value": "代表作"
  },
  {
    "source": "P0015",
    "target": "w297",
    "value": "代表作"
  },
  {
    "source": "P0015",
    "target": "w298",
    "value": "代表作"
  },
  {
    "source": "P0015",
    "target": "w299",
    "value": "代表作"
  },
  {
    "source": "P0015",
    "target": "w300",
    "value": "代表作"
  },
  {
    "source": "P0015",
    "target": "w301",
    "value": "代表作"
  },
  {
    "source": "P0015",
    "target": "w302",
    "value": "代表作"
  },
  {
    "source": "P0096",
    "target": "w303",
    "value": "代表作"
  },
  {
    "source": "P0096",
    "target": "w304",
    "value": "代表作"
  },
  {
    "source": "P0096",
    "target": "w305",
    "value": "代表作"
  },
  {
    "source": "P0096",
    "target": "w306",
    "value": "代表作"
  },
  {
    "source": "P0096",
    "target": "w307",
    "value": "代表作"
  },
  {
    "source": "P0096",
    "target": "w308",
    "value": "代表作"
  },
  {
    "source": "P0096",
    "target": "w309",
    "value": "代表作"
  },
  {
    "source": "P0096",
    "target": "w310",
    "value": "代表作"
  },
  {
    "source": "P0064",
    "target": "w311",
    "value": "代表作"
  },
  {
    "source": "P0064",
    "target": "w312",
    "value": "代表作"
  },
  {
    "source": "P0064",
    "target": "w313",
    "value": "代表作"
  },
  {
    "source": "P0064",
    "target": "w314",
    "value": "代表作"
  },
  {
    "source": "P0012",
    "target": "w315",
    "value": "代表作"
  },
  {
    "source": "P0012",
    "target": "w316",
    "value": "代表作"
  },
  {
    "source": "P0012",
    "target": "w317",
    "value": "代表作"
  },
  {
    "source": "P0012",
    "target": "w318",
    "value": "代表作"
  },
  {
    "source": "P0032",
    "target": "w319",
    "value": "代表作"
  },
  {
    "source": "P0032",
    "target": "w320",
    "value": "代表作"
  },
  {
    "source": "P0032",
    "target": "w321",
    "value": "代表作"
  },
  {
    "source": "P0074",
    "target": "w322",
    "value": "代表作"
  },
  {
    "source": "P0074",
    "target": "w323",
    "value": "代表作"
  },
  {
    "source": "P0074",
    "target": "w324",
    "value": "代表作"
  },
  {
    "source": "P0070",
    "target": "w325",
    "value": "代表作"
  },
  {
    "source": "P0070",
    "target": "w326",
    "value": "代表作"
  },
  {
    "source": "P0070",
    "target": "w327",
    "value": "代表作"
  },
  {
    "source": "P0002",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0001",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0025",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0045",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0003",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0020",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0023",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0042",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0049",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0021",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0060",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0418",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0092",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0140",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0009",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0052",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0091",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0103",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0095",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0085",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0008",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0011",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0033",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0014",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0036",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0015",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0064",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0012",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0074",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0070",
    "target": "t1",
    "value": "涉题材"
  },
  {
    "source": "P0002",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0001",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0000",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0003",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0065",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0019",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0049",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0092",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0009",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0052",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0245",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0103",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0095",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0085",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0008",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0011",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0028",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0014",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0015",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0012",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0032",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0002",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0025",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0003",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0020",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0023",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0049",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0060",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0418",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0092",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0009",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0091",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0103",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0095",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0085",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0011",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0015",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0064",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0074",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0002",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0001",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0045",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0065",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0049",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0021",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0092",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0009",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0091",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0103",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0193",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0085",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0033",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0157",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0064",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0032",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0070",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0002",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0025",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0045",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0065",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0019",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0060",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0418",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0140",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0009",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0216",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0052",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0091",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0103",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0193",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0015",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0064",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0002",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0025",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0042",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0049",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0021",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0060",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0418",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0092",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0140",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0145",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0193",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0095",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0085",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0064",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0032",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0002",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0001",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0000",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0003",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0020",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0042",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0049",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0092",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0008",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0011",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0025",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0003",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0019",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0418",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0216",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0052",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0095",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0028",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0691",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0025",
    "target": "t9",
    "value": "涉题材"
  },
  {
    "source": "P0045",
    "target": "t9",
    "value": "涉题材"
  },
  {
    "source": "P0049",
    "target": "t9",
    "value": "涉题材"
  },
  {
    "source": "P0052",
    "target": "t9",
    "value": "涉题材"
  },
  {
    "source": "P0085",
    "target": "t9",
    "value": "涉题材"
  },
  {
    "source": "P0010",
    "target": "t9",
    "value": "涉题材"
  },
  {
    "source": "P0015",
    "target": "t9",
    "value": "涉题材"
  },
  {
    "source": "P0025",
    "target": "t10",
    "value": "涉题材"
  },
  {
    "source": "P0045",
    "target": "t10",
    "value": "涉题材"
  },
  {
    "source": "P0065",
    "target": "t10",
    "value": "涉题材"
  },
  {
    "source": "P0140",
    "target": "t10",
    "value": "涉题材"
  },
  {
    "source": "P0091",
    "target": "t10",
    "value": "涉题材"
  },
  {
    "source": "P0095",
    "target": "t10",
    "value": "涉题材"
  },
  {
    "source": "P0042",
    "target": "t11",
    "value": "涉题材"
  },
  {
    "source": "P0060",
    "target": "t11",
    "value": "涉题材"
  },
  {
    "source": "P0028",
    "target": "t11",
    "value": "涉题材"
  },
  {
    "source": "P0033",
    "target": "t11",
    "value": "涉题材"
  },
  {
    "source": "P0691",
    "target": "t11",
    "value": "涉题材"
  },
  {
    "source": "P0036",
    "target": "t11",
    "value": "涉题材"
  },
  {
    "source": "P0025",
    "target": "t12",
    "value": "涉题材"
  },
  {
    "source": "P0023",
    "target": "t12",
    "value": "涉题材"
  },
  {
    "source": "P0060",
    "target": "t12",
    "value": "涉题材"
  },
  {
    "source": "P0140",
    "target": "t12",
    "value": "涉题材"
  },
  {
    "source": "P0015",
    "target": "t12",
    "value": "涉题材"
  },
  {
    "source": "P0001",
    "target": "t13",
    "value": "涉题材"
  },
  {
    "source": "P0103",
    "target": "t13",
    "value": "涉题材"
  },
  {
    "source": "P0011",
    "target": "t13",
    "value": "涉题材"
  },
  {
    "source": "P0157",
    "target": "t13",
    "value": "涉题材"
  },
  {
    "source": "P0005",
    "target": "t14",
    "value": "涉题材"
  },
  {
    "source": "P0020",
    "target": "t14",
    "value": "涉题材"
  },
  {
    "source": "P0008",
    "target": "t14",
    "value": "涉题材"
  },
  {
    "source": "P0033",
    "target": "t14",
    "value": "涉题材"
  },
  {
    "source": "P0042",
    "target": "t15",
    "value": "涉题材"
  },
  {
    "source": "P0008",
    "target": "t15",
    "value": "涉题材"
  },
  {
    "source": "P0011",
    "target": "t15",
    "value": "涉题材"
  },
  {
    "source": "P0049",
    "target": "t16",
    "value": "涉题材"
  },
  {
    "source": "P0418",
    "target": "t16",
    "value": "涉题材"
  },
  {
    "source": "P0091",
    "target": "t16",
    "value": "涉题材"
  },
  {
    "source": "P0049",
    "target": "t17",
    "value": "涉题材"
  },
  {
    "source": "P0008",
    "target": "t17",
    "value": "涉题材"
  },
  {
    "source": "P0011",
    "target": "t17",
    "value": "涉题材"
  },
  {
    "source": "P0002",
    "target": "t18",
    "value": "涉题材"
  },
  {
    "source": "P0065",
    "target": "t18",
    "value": "涉题材"
  },
  {
    "source": "P0042",
    "target": "t19",
    "value": "涉题材"
  },
  {
    "source": "P0008",
    "target": "t19",
    "value": "涉题材"
  },
  {
    "source": "P0091",
    "target": "t20",
    "value": "涉题材"
  },
  {
    "source": "P0085",
    "target": "t20",
    "value": "涉题材"
  },
  {
    "source": "P0164",
    "target": "t21",
    "value": "涉题材"
  },
  {
    "source": "P0017",
    "target": "t21",
    "value": "涉题材"
  },
  {
    "source": "P0091",
    "target": "t22",
    "value": "涉题材"
  },
  {
    "source": "P0164",
    "target": "t23",
    "value": "涉题材"
  },
  {
    "source": "P0017",
    "target": "t24",
    "value": "涉题材"
  },
  {
    "source": "P0017",
    "target": "t25",
    "value": "涉题材"
  },
  {
    "source": "P0140",
    "target": "t26",
    "value": "写于"
  },
  {
    "source": "P0028",
    "target": "t26",
    "value": "写于"
  },
  {
    "source": "P0052",
    "target": "t27",
    "value": "写于"
  },
  {
    "source": "P0091",
    "target": "t27",
    "value": "写于"
  },
  {
    "source": "P0002",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0001",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0025",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0045",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0065",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0060",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0418",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0092",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0009",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0091",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0103",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0008",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0011",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0014",
    "target": "t28",
    "value": "用"
  },
  {
    "source": "P0002",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0001",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0025",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0045",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0065",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0019",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0042",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0092",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0091",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0145",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0085",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0008",
    "target": "t29",
    "value": "用"
  },
  {
    "source": "P0065",
    "target": "t30",
    "value": "用"
  },
  {
    "source": "P0049",
    "target": "t30",
    "value": "用"
  },
  {
    "source": "P0091",
    "target": "t30",
    "value": "用"
  },
  {
    "source": "P0103",
    "target": "t30",
    "value": "用"
  },
  {
    "source": "P0001",
    "target": "t31",
    "value": "用"
  },
  {
    "source": "P0017",
    "target": "t32",
    "value": "用"
  },
  {
    "source": "P0028",
    "target": "t33",
    "value": "属"
  },
  {
    "source": "P0033",
    "target": "t33",
    "value": "属"
  },
  {
    "source": "P0164",
    "target": "t34",
    "value": "属"
  },
  {
    "source": "P0003",
    "target": "t35",
    "value": "用体"
  },
  {
    "source": "P0065",
    "target": "t35",
    "value": "用体"
  },
  {
    "source": "P0042",
    "target": "t35",
    "value": "用体"
  },
  {
    "source": "P0052",
    "target": "t35",
    "value": "用体"
  },
  {
    "source": "P0085",
    "target": "t35",
    "value": "用体"
  },
  {
    "source": "P0033",
    "target": "t35",
    "value": "用体"
  },
  {
    "source": "P0042",
    "target": "t36",
    "value": "用体"
  },
  {
    "source": "P0010",
    "target": "t36",
    "value": "用体"
  },
  {
    "source": "P0017",
    "target": "t37",
    "value": "用体"
  },
  {
    "source": "P0002",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0001",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0025",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0045",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0000",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0005",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0003",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0065",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0019",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0020",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0023",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0042",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0140",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0009",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0052",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0245",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0103",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0095",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0008",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0011",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0028",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0033",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0010",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0691",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0074",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0070",
    "target": "t38",
    "value": "写时令"
  },
  {
    "source": "P0002",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0001",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0025",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0045",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0000",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0003",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0065",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0042",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0021",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0060",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0009",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0103",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0008",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0011",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0028",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0017",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0157",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0036",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0064",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0074",
    "target": "t39",
    "value": "写时令"
  },
  {
    "source": "P0001",
    "target": "t40",
    "value": "写时令"
  },
  {
    "source": "P0025",
    "target": "t40",
    "value": "写时令"
  },
  {
    "source": "P0020",
    "target": "t40",
    "value": "写时令"
  },
  {
    "source": "P0021",
    "target": "t40",
    "value": "写时令"
  },
  {
    "source": "P0092",
    "target": "t40",
    "value": "写时令"
  },
  {
    "source": "P0085",
    "target": "t40",
    "value": "写时令"
  },
  {
    "source": "P0010",
    "target": "t40",
    "value": "写时令"
  },
  {
    "source": "P0036",
    "target": "t40",
    "value": "写时令"
  },
  {
    "source": "P0012",
    "target": "t40",
    "value": "写时令"
  },
  {
    "source": "P0032",
    "target": "t40",
    "value": "写时令"
  },
  {
    "source": "P0070",
    "target": "t40",
    "value": "写时令"
  },
  {
    "source": "P0005",
    "target": "t41",
    "value": "写时令"
  },
  {
    "source": "P0003",
    "target": "t41",
    "value": "写时令"
  },
  {
    "source": "P0065",
    "target": "t41",
    "value": "写时令"
  },
  {
    "source": "P0023",
    "target": "t41",
    "value": "写时令"
  },
  {
    "source": "P0049",
    "target": "t41",
    "value": "写时令"
  },
  {
    "source": "P0060",
    "target": "t41",
    "value": "写时令"
  },
  {
    "source": "P0052",
    "target": "t41",
    "value": "写时令"
  },
  {
    "source": "P0091",
    "target": "t41",
    "value": "写时令"
  },
  {
    "source": "P0012",
    "target": "t41",
    "value": "写时令"
  },
  {
    "source": "P0032",
    "target": "t41",
    "value": "写时令"
  },
  {
    "source": "P0070",
    "target": "t41",
    "value": "写时令"
  },
  {
    "source": "P0045",
    "target": "t42",
    "value": "写时令"
  },
  {
    "source": "P0000",
    "target": "t42",
    "value": "写时令"
  },
  {
    "source": "P0003",
    "target": "t42",
    "value": "写时令"
  },
  {
    "source": "P0023",
    "target": "t42",
    "value": "写时令"
  },
  {
    "source": "P0021",
    "target": "t42",
    "value": "写时令"
  },
  {
    "source": "P0085",
    "target": "t42",
    "value": "写时令"
  },
  {
    "source": "P0011",
    "target": "t42",
    "value": "写时令"
  },
  {
    "source": "P0010",
    "target": "t42",
    "value": "写时令"
  },
  {
    "source": "P0015",
    "target": "t42",
    "value": "写时令"
  },
  {
    "source": "P0032",
    "target": "t42",
    "value": "写时令"
  },
  {
    "source": "P0002",
    "target": "t43",
    "value": "写时令"
  },
  {
    "source": "P0001",
    "target": "t43",
    "value": "写时令"
  },
  {
    "source": "P0045",
    "target": "t43",
    "value": "写时令"
  },
  {
    "source": "P0003",
    "target": "t43",
    "value": "写时令"
  },
  {
    "source": "P0060",
    "target": "t43",
    "value": "写时令"
  },
  {
    "source": "P0028",
    "target": "t43",
    "value": "写时令"
  },
  {
    "source": "P0691",
    "target": "t43",
    "value": "写时令"
  },
  {
    "source": "P0012",
    "target": "t43",
    "value": "写时令"
  },
  {
    "source": "P0070",
    "target": "t43",
    "value": "写时令"
  },
  {
    "source": "P0001",
    "target": "t44",
    "value": "写时令"
  },
  {
    "source": "P0045",
    "target": "t44",
    "value": "写时令"
  },
  {
    "source": "P0000",
    "target": "t44",
    "value": "写时令"
  },
  {
    "source": "P0065",
    "target": "t44",
    "value": "写时令"
  },
  {
    "source": "P0049",
    "target": "t44",
    "value": "写时令"
  },
  {
    "source": "P0008",
    "target": "t44",
    "value": "写时令"
  },
  {
    "source": "P0012",
    "target": "t44",
    "value": "写时令"
  },
  {
    "source": "P0032",
    "target": "t44",
    "value": "写时令"
  },
  {
    "source": "P0005",
    "target": "t45",
    "value": "写时令"
  },
  {
    "source": "P0023",
    "target": "t45",
    "value": "写时令"
  },
  {
    "source": "P0021",
    "target": "t45",
    "value": "写时令"
  },
  {
    "source": "P0140",
    "target": "t45",
    "value": "写时令"
  },
  {
    "source": "P0014",
    "target": "t45",
    "value": "写时令"
  },
  {
    "source": "P0012",
    "target": "t45",
    "value": "写时令"
  },
  {
    "source": "P0019",
    "target": "t46",
    "value": "写时令"
  },
  {
    "source": "P0023",
    "target": "t46",
    "value": "写时令"
  },
  {
    "source": "P0021",
    "target": "t46",
    "value": "写时令"
  },
  {
    "source": "P0092",
    "target": "t46",
    "value": "写时令"
  },
  {
    "source": "P0009",
    "target": "t46",
    "value": "写时令"
  },
  {
    "source": "P0085",
    "target": "t46",
    "value": "写时令"
  },
  {
    "source": "P0045",
    "target": "t47",
    "value": "写时令"
  },
  {
    "source": "P0065",
    "target": "t47",
    "value": "写时令"
  },
  {
    "source": "P0095",
    "target": "t47",
    "value": "写时令"
  },
  {
    "source": "P0021",
    "target": "t48",
    "value": "写时令"
  },
  {
    "source": "P0088",
    "target": "t48",
    "value": "写时令"
  },
  {
    "source": "P0070",
    "target": "t48",
    "value": "写时令"
  },
  {
    "source": "P0052",
    "target": "t49",
    "value": "写时令"
  },
  {
    "source": "P0033",
    "target": "t49",
    "value": "写时令"
  },
  {
    "source": "P0064",
    "target": "t49",
    "value": "写时令"
  },
  {
    "source": "P0103",
    "target": "t50",
    "value": "写时令"
  },
  {
    "source": "P0028",
    "target": "t50",
    "value": "写时令"
  },
  {
    "source": "P0064",
    "target": "t50",
    "value": "写时令"
  },
  {
    "source": "P0088",
    "target": "t51",
    "value": "写时令"
  },
  {
    "source": "P0064",
    "target": "t51",
    "value": "写时令"
  },
  {
    "source": "P0070",
    "target": "t51",
    "value": "写时令"
  },
  {
    "source": "P0005",
    "target": "t52",
    "value": "写时令"
  },
  {
    "source": "P0012",
    "target": "t52",
    "value": "写时令"
  },
  {
    "source": "P0019",
    "target": "t53",
    "value": "写时令"
  },
  {
    "source": "P0020",
    "target": "t54",
    "value": "写时令"
  },
  {
    "source": "P0009",
    "target": "t55",
    "value": "写时令"
  },
  {
    "source": "P0193",
    "target": "t56",
    "value": "写时令"
  },
  {
    "source": "P0085",
    "target": "t57",
    "value": "写时令"
  },
  {
    "source": "P0033",
    "target": "t58",
    "value": "写时令"
  },
  {
    "source": "P0015",
    "target": "t59",
    "value": "写时令"
  },
  {
    "source": "P0032",
    "target": "t60",
    "value": "写时令"
  },
  {
    "source": "P0074",
    "target": "t61",
    "value": "写时令"
  },
  {
    "source": "P0070",
    "target": "t62",
    "value": "写时令"
  },
  {
    "source": "P0001",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0025",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0045",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0000",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0049",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0418",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0092",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0009",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0052",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0103",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0095",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0033",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0440",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0014",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0036",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0064",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0012",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0032",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0070",
    "target": "t63",
    "value": "写节令"
  },
  {
    "source": "P0000",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0005",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0003",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0019",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0020",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0060",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0009",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0028",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0033",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0010",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0015",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0032",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0074",
    "target": "t64",
    "value": "写节令"
  },
  {
    "source": "P0045",
    "target": "t65",
    "value": "写节令"
  },
  {
    "source": "P0000",
    "target": "t65",
    "value": "写节令"
  },
  {
    "source": "P0005",
    "target": "t65",
    "value": "写节令"
  },
  {
    "source": "P0019",
    "target": "t65",
    "value": "写节令"
  },
  {
    "source": "P0049",
    "target": "t65",
    "value": "写节令"
  },
  {
    "source": "P0095",
    "target": "t65",
    "value": "写节令"
  },
  {
    "source": "P0085",
    "target": "t65",
    "value": "写节令"
  },
  {
    "source": "P0010",
    "target": "t65",
    "value": "写节令"
  },
  {
    "source": "P0032",
    "target": "t65",
    "value": "写节令"
  },
  {
    "source": "P0005",
    "target": "t66",
    "value": "写节令"
  },
  {
    "source": "P0023",
    "target": "t66",
    "value": "写节令"
  },
  {
    "source": "P0164",
    "target": "t66",
    "value": "写节令"
  },
  {
    "source": "P0014",
    "target": "t66",
    "value": "写节令"
  },
  {
    "source": "P0157",
    "target": "t66",
    "value": "写节令"
  },
  {
    "source": "P0015",
    "target": "t66",
    "value": "写节令"
  },
  {
    "source": "P0045",
    "target": "t67",
    "value": "写节令"
  },
  {
    "source": "P0145",
    "target": "t67",
    "value": "写节令"
  },
  {
    "source": "P0103",
    "target": "t67",
    "value": "写节令"
  },
  {
    "source": "P0014",
    "target": "t67",
    "value": "写节令"
  },
  {
    "source": "P0032",
    "target": "t67",
    "value": "写节令"
  },
  {
    "source": "P0009",
    "target": "t68",
    "value": "写节令"
  },
  {
    "source": "P0145",
    "target": "t68",
    "value": "写节令"
  },
  {
    "source": "P0095",
    "target": "t68",
    "value": "写节令"
  },
  {
    "source": "P0008",
    "target": "t68",
    "value": "写节令"
  },
  {
    "source": "P0028",
    "target": "t68",
    "value": "写节令"
  },
  {
    "source": "P0045",
    "target": "t69",
    "value": "写节令"
  },
  {
    "source": "P0000",
    "target": "t69",
    "value": "写节令"
  },
  {
    "source": "P0005",
    "target": "t69",
    "value": "写节令"
  },
  {
    "source": "P0085",
    "target": "t69",
    "value": "写节令"
  },
  {
    "source": "P0025",
    "target": "t70",
    "value": "写节令"
  },
  {
    "source": "P0052",
    "target": "t70",
    "value": "写节令"
  },
  {
    "source": "P0070",
    "target": "t70",
    "value": "写节令"
  },
  {
    "source": "P0003",
    "target": "t71",
    "value": "写节令"
  },
  {
    "source": "P0036",
    "target": "t71",
    "value": "写节令"
  },
  {
    "source": "P0091",
    "target": "t72",
    "value": "写节令"
  },
  {
    "source": "P0000",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0005",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0065",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0023",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0042",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0052",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0091",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0095",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0011",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0033",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0010",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0088",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0014",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0036",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0015",
    "target": "t73",
    "value": "咏植物"
  },
  {
    "source": "P0000",
    "target": "t74",
    "value": "咏植物"
  },
  {
    "source": "P0005",
    "target": "t74",
    "value": "咏植物"
  },
  {
    "source": "P0003",
    "target": "t74",
    "value": "咏植物"
  },
  {
    "source": "P0008",
    "target": "t74",
    "value": "咏植物"
  },
  {
    "source": "P0028",
    "target": "t74",
    "value": "咏植物"
  },
  {
    "source": "P0010",
    "target": "t74",
    "value": "咏植物"
  },
  {
    "source": "P0036",
    "target": "t74",
    "value": "咏植物"
  },
  {
    "source": "P0064",
    "target": "t74",
    "value": "咏植物"
  },
  {
    "source": "P0000",
    "target": "t75",
    "value": "咏植物"
  },
  {
    "source": "P0005",
    "target": "t75",
    "value": "咏植物"
  },
  {
    "source": "P0028",
    "target": "t75",
    "value": "咏植物"
  },
  {
    "source": "P0088",
    "target": "t75",
    "value": "咏植物"
  },
  {
    "source": "P0014",
    "target": "t75",
    "value": "咏植物"
  },
  {
    "source": "P0015",
    "target": "t75",
    "value": "咏植物"
  },
  {
    "source": "P0000",
    "target": "t76",
    "value": "咏植物"
  },
  {
    "source": "P0020",
    "target": "t76",
    "value": "咏植物"
  },
  {
    "source": "P0092",
    "target": "t76",
    "value": "咏植物"
  },
  {
    "source": "P0008",
    "target": "t76",
    "value": "咏植物"
  },
  {
    "source": "P0033",
    "target": "t76",
    "value": "咏植物"
  },
  {
    "source": "P0088",
    "target": "t76",
    "value": "咏植物"
  },
  {
    "source": "P0020",
    "target": "t77",
    "value": "咏植物"
  },
  {
    "source": "P0245",
    "target": "t77",
    "value": "咏植物"
  },
  {
    "source": "P0008",
    "target": "t77",
    "value": "咏植物"
  },
  {
    "source": "P0028",
    "target": "t77",
    "value": "咏植物"
  },
  {
    "source": "P0070",
    "target": "t77",
    "value": "咏植物"
  },
  {
    "source": "P0092",
    "target": "t78",
    "value": "咏植物"
  },
  {
    "source": "P0009",
    "target": "t78",
    "value": "咏植物"
  },
  {
    "source": "P0033",
    "target": "t78",
    "value": "咏植物"
  },
  {
    "source": "P0012",
    "target": "t78",
    "value": "咏植物"
  },
  {
    "source": "P0070",
    "target": "t78",
    "value": "咏植物"
  },
  {
    "source": "P0000",
    "target": "t79",
    "value": "咏植物"
  },
  {
    "source": "P0005",
    "target": "t79",
    "value": "咏植物"
  },
  {
    "source": "P0065",
    "target": "t79",
    "value": "咏植物"
  },
  {
    "source": "P0011",
    "target": "t79",
    "value": "咏植物"
  },
  {
    "source": "P0065",
    "target": "t80",
    "value": "咏植物"
  },
  {
    "source": "P0060",
    "target": "t80",
    "value": "咏植物"
  },
  {
    "source": "P0028",
    "target": "t80",
    "value": "咏植物"
  },
  {
    "source": "P0088",
    "target": "t80",
    "value": "咏植物"
  },
  {
    "source": "P0005",
    "target": "t81",
    "value": "咏植物"
  },
  {
    "source": "P0036",
    "target": "t81",
    "value": "咏植物"
  },
  {
    "source": "P0015",
    "target": "t81",
    "value": "咏植物"
  },
  {
    "source": "P0003",
    "target": "t82",
    "value": "咏植物"
  },
  {
    "source": "P0008",
    "target": "t82",
    "value": "咏植物"
  },
  {
    "source": "P0032",
    "target": "t82",
    "value": "咏植物"
  },
  {
    "source": "P0019",
    "target": "t83",
    "value": "咏植物"
  },
  {
    "source": "P0052",
    "target": "t83",
    "value": "咏植物"
  },
  {
    "source": "P0012",
    "target": "t83",
    "value": "咏植物"
  },
  {
    "source": "P0005",
    "target": "t84",
    "value": "咏植物"
  },
  {
    "source": "P0028",
    "target": "t84",
    "value": "咏植物"
  },
  {
    "source": "P0020",
    "target": "t85",
    "value": "咏植物"
  },
  {
    "source": "P0088",
    "target": "t85",
    "value": "咏植物"
  },
  {
    "source": "P0193",
    "target": "t86",
    "value": "咏植物"
  },
  {
    "source": "P0095",
    "target": "t86",
    "value": "咏植物"
  },
  {
    "source": "P0008",
    "target": "t87",
    "value": "咏植物"
  },
  {
    "source": "P0088",
    "target": "t87",
    "value": "咏植物"
  },
  {
    "source": "P0032",
    "target": "t88",
    "value": "咏植物"
  },
  {
    "source": "P0070",
    "target": "t88",
    "value": "咏植物"
  },
  {
    "source": "P0005",
    "target": "t89",
    "value": "咏植物"
  },
  {
    "source": "P0019",
    "target": "t90",
    "value": "咏植物"
  },
  {
    "source": "P0052",
    "target": "t91",
    "value": "咏植物"
  },
  {
    "source": "P0091",
    "target": "t92",
    "value": "咏植物"
  },
  {
    "source": "P0088",
    "target": "t93",
    "value": "咏植物"
  },
  {
    "source": "P0070",
    "target": "t94",
    "value": "咏植物"
  },
  {
    "source": "P0000",
    "target": "t95",
    "value": "咏动物"
  },
  {
    "source": "P0005",
    "target": "t95",
    "value": "咏动物"
  },
  {
    "source": "P0003",
    "target": "t95",
    "value": "咏动物"
  },
  {
    "source": "P0020",
    "target": "t95",
    "value": "咏动物"
  },
  {
    "source": "P0023",
    "target": "t95",
    "value": "咏动物"
  },
  {
    "source": "P0085",
    "target": "t95",
    "value": "咏动物"
  },
  {
    "source": "P0011",
    "target": "t95",
    "value": "咏动物"
  },
  {
    "source": "P0010",
    "target": "t95",
    "value": "咏动物"
  },
  {
    "source": "P0012",
    "target": "t95",
    "value": "咏动物"
  },
  {
    "source": "P0070",
    "target": "t95",
    "value": "咏动物"
  },
  {
    "source": "P0002",
    "target": "t96",
    "value": "咏动物"
  },
  {
    "source": "P0001",
    "target": "t96",
    "value": "咏动物"
  },
  {
    "source": "P0042",
    "target": "t96",
    "value": "咏动物"
  },
  {
    "source": "P0021",
    "target": "t96",
    "value": "咏动物"
  },
  {
    "source": "P0060",
    "target": "t96",
    "value": "咏动物"
  },
  {
    "source": "P0193",
    "target": "t96",
    "value": "咏动物"
  },
  {
    "source": "P0095",
    "target": "t96",
    "value": "咏动物"
  },
  {
    "source": "P0157",
    "target": "t96",
    "value": "咏动物"
  },
  {
    "source": "P0064",
    "target": "t96",
    "value": "咏动物"
  },
  {
    "source": "P0023",
    "target": "t97",
    "value": "咏动物"
  },
  {
    "source": "P0009",
    "target": "t97",
    "value": "咏动物"
  },
  {
    "source": "P0010",
    "target": "t97",
    "value": "咏动物"
  },
  {
    "source": "P0088",
    "target": "t97",
    "value": "咏动物"
  },
  {
    "source": "P0036",
    "target": "t97",
    "value": "咏动物"
  },
  {
    "source": "P0033",
    "target": "t98",
    "value": "咏动物"
  },
  {
    "source": "P0010",
    "target": "t98",
    "value": "咏动物"
  },
  {
    "source": "P0014",
    "target": "t99",
    "value": "咏动物"
  },
  {
    "source": "P0012",
    "target": "t99",
    "value": "咏动物"
  },
  {
    "source": "P0019",
    "target": "t100",
    "value": "咏动物"
  },
  {
    "source": "P0020",
    "target": "t101",
    "value": "咏动物"
  },
  {
    "source": "P0023",
    "target": "t102",
    "value": "咏动物"
  },
  {
    "source": "P0088",
    "target": "t103",
    "value": "咏动物"
  },
  {
    "source": "P0045",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0000",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0020",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0023",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0021",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0060",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0140",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0009",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0145",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0095",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0085",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0011",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0028",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0033",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0010",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0036",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0015",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0012",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0032",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0070",
    "target": "t104",
    "value": "涉地名"
  },
  {
    "source": "P0002",
    "target": "t105",
    "value": "涉地名"
  },
  {
    "source": "P0003",
    "target": "t105",
    "value": "涉地名"
  },
  {
    "source": "P0033",
    "target": "t105",
    "value": "涉地名"
  },
  {
    "source": "P0088",
    "target": "t105",
    "value": "涉地名"
  },
  {
    "source": "P0014",
    "target": "t105",
    "value": "涉地名"
  },
  {
    "source": "P0036",
    "target": "t105",
    "value": "涉地名"
  },
  {
    "source": "P0015",
    "target": "t105",
    "value": "涉地名"
  },
  {
    "source": "P0012",
    "target": "t105",
    "value": "涉地名"
  },
  {
    "source": "P0070",
    "target": "t105",
    "value": "涉地名"
  },
  {
    "source": "P0002",
    "target": "t106",
    "value": "涉地名"
  },
  {
    "source": "P0045",
    "target": "t106",
    "value": "涉地名"
  },
  {
    "source": "P0000",
    "target": "t106",
    "value": "涉地名"
  },
  {
    "source": "P0020",
    "target": "t106",
    "value": "涉地名"
  },
  {
    "source": "P0060",
    "target": "t106",
    "value": "涉地名"
  },
  {
    "source": "P0052",
    "target": "t106",
    "value": "涉地名"
  },
  {
    "source": "P0014",
    "target": "t106",
    "value": "涉地名"
  },
  {
    "source": "P0157",
    "target": "t106",
    "value": "涉地名"
  },
  {
    "source": "P0015",
    "target": "t106",
    "value": "涉地名"
  },
  {
    "source": "P0003",
    "target": "t107",
    "value": "涉地名"
  },
  {
    "source": "P0019",
    "target": "t107",
    "value": "涉地名"
  },
  {
    "source": "P0020",
    "target": "t107",
    "value": "涉地名"
  },
  {
    "source": "P0023",
    "target": "t107",
    "value": "涉地名"
  },
  {
    "source": "P0088",
    "target": "t107",
    "value": "涉地名"
  },
  {
    "source": "P0440",
    "target": "t107",
    "value": "涉地名"
  },
  {
    "source": "P0064",
    "target": "t107",
    "value": "涉地名"
  },
  {
    "source": "P0012",
    "target": "t107",
    "value": "涉地名"
  },
  {
    "source": "P0002",
    "target": "t108",
    "value": "涉地名"
  },
  {
    "source": "P0025",
    "target": "t108",
    "value": "涉地名"
  },
  {
    "source": "P0020",
    "target": "t108",
    "value": "涉地名"
  },
  {
    "source": "P0049",
    "target": "t108",
    "value": "涉地名"
  },
  {
    "source": "P0418",
    "target": "t108",
    "value": "涉地名"
  },
  {
    "source": "P0085",
    "target": "t108",
    "value": "涉地名"
  },
  {
    "source": "P0060",
    "target": "t109",
    "value": "涉地名"
  },
  {
    "source": "P0095",
    "target": "t109",
    "value": "涉地名"
  },
  {
    "source": "P0010",
    "target": "t109",
    "value": "涉地名"
  },
  {
    "source": "P0157",
    "target": "t109",
    "value": "涉地名"
  },
  {
    "source": "P0064",
    "target": "t109",
    "value": "涉地名"
  },
  {
    "source": "P0074",
    "target": "t109",
    "value": "涉地名"
  },
  {
    "source": "P0025",
    "target": "t110",
    "value": "涉地名"
  },
  {
    "source": "P0020",
    "target": "t110",
    "value": "涉地名"
  },
  {
    "source": "P0021",
    "target": "t110",
    "value": "涉地名"
  },
  {
    "source": "P0216",
    "target": "t110",
    "value": "涉地名"
  },
  {
    "source": "P0012",
    "target": "t110",
    "value": "涉地名"
  },
  {
    "source": "P0002",
    "target": "t111",
    "value": "涉地名"
  },
  {
    "source": "P0023",
    "target": "t111",
    "value": "涉地名"
  },
  {
    "source": "P0091",
    "target": "t111",
    "value": "涉地名"
  },
  {
    "source": "P0691",
    "target": "t111",
    "value": "涉地名"
  },
  {
    "source": "P0019",
    "target": "t112",
    "value": "涉地名"
  },
  {
    "source": "P0021",
    "target": "t112",
    "value": "涉地名"
  },
  {
    "source": "P0145",
    "target": "t112",
    "value": "涉地名"
  },
  {
    "source": "P0028",
    "target": "t112",
    "value": "涉地名"
  },
  {
    "source": "P0011",
    "target": "t113",
    "value": "涉地名"
  },
  {
    "source": "P0010",
    "target": "t113",
    "value": "涉地名"
  },
  {
    "source": "P0157",
    "target": "t113",
    "value": "涉地名"
  },
  {
    "source": "P0032",
    "target": "t113",
    "value": "涉地名"
  },
  {
    "source": "P0023",
    "target": "t114",
    "value": "涉地名"
  },
  {
    "source": "P0014",
    "target": "t114",
    "value": "涉地名"
  },
  {
    "source": "P0012",
    "target": "t114",
    "value": "涉地名"
  },
  {
    "source": "P0092",
    "target": "t115",
    "value": "涉地名"
  },
  {
    "source": "P0009",
    "target": "t115",
    "value": "涉地名"
  },
  {
    "source": "P0014",
    "target": "t115",
    "value": "涉地名"
  },
  {
    "source": "P0010",
    "target": "t116",
    "value": "涉地名"
  },
  {
    "source": "P0014",
    "target": "t116",
    "value": "涉地名"
  },
  {
    "source": "P0015",
    "target": "t116",
    "value": "涉地名"
  },
  {
    "source": "P0005",
    "target": "t117",
    "value": "涉地名"
  },
  {
    "source": "P0064",
    "target": "t117",
    "value": "涉地名"
  },
  {
    "source": "P0019",
    "target": "t118",
    "value": "涉地名"
  },
  {
    "source": "P0023",
    "target": "t118",
    "value": "涉地名"
  },
  {
    "source": "P0019",
    "target": "t119",
    "value": "涉地名"
  },
  {
    "source": "P0023",
    "target": "t119",
    "value": "涉地名"
  },
  {
    "source": "P0060",
    "target": "t120",
    "value": "涉地名"
  },
  {
    "source": "P0157",
    "target": "t120",
    "value": "涉地名"
  },
  {
    "source": "P0418",
    "target": "t121",
    "value": "涉地名"
  },
  {
    "source": "P0064",
    "target": "t121",
    "value": "涉地名"
  },
  {
    "source": "P0052",
    "target": "t122",
    "value": "涉地名"
  },
  {
    "source": "P0012",
    "target": "t122",
    "value": "涉地名"
  },
  {
    "source": "P0085",
    "target": "t123",
    "value": "涉地名"
  },
  {
    "source": "P0064",
    "target": "t123",
    "value": "涉地名"
  },
  {
    "source": "P0045",
    "target": "t124",
    "value": "涉地名"
  },
  {
    "source": "P0019",
    "target": "t125",
    "value": "涉地名"
  },
  {
    "source": "P0049",
    "target": "t126",
    "value": "涉地名"
  },
  {
    "source": "P0021",
    "target": "t127",
    "value": "涉地名"
  },
  {
    "source": "P0021",
    "target": "t128",
    "value": "涉地名"
  },
  {
    "source": "P0021",
    "target": "t129",
    "value": "涉地名"
  },
  {
    "source": "P0021",
    "target": "t130",
    "value": "涉地名"
  },
  {
    "source": "P0092",
    "target": "t131",
    "value": "涉地名"
  },
  {
    "source": "P0009",
    "target": "t132",
    "value": "涉地名"
  },
  {
    "source": "P0052",
    "target": "t133",
    "value": "涉地名"
  },
  {
    "source": "P0052",
    "target": "t134",
    "value": "涉地名"
  },
  {
    "source": "P0145",
    "target": "t135",
    "value": "涉地名"
  },
  {
    "source": "P0103",
    "target": "t136",
    "value": "涉地名"
  },
  {
    "source": "P0033",
    "target": "t137",
    "value": "涉地名"
  },
  {
    "source": "P0088",
    "target": "t138",
    "value": "涉地名"
  },
  {
    "source": "P0088",
    "target": "t139",
    "value": "涉地名"
  },
  {
    "source": "P0088",
    "target": "t140",
    "value": "涉地名"
  },
  {
    "source": "P0088",
    "target": "t141",
    "value": "涉地名"
  },
  {
    "source": "P0014",
    "target": "t142",
    "value": "涉地名"
  },
  {
    "source": "P0014",
    "target": "t143",
    "value": "涉地名"
  },
  {
    "source": "P0157",
    "target": "t144",
    "value": "涉地名"
  },
  {
    "source": "P0157",
    "target": "t145",
    "value": "涉地名"
  },
  {
    "source": "P0036",
    "target": "t146",
    "value": "涉地名"
  },
  {
    "source": "P0036",
    "target": "t147",
    "value": "涉地名"
  },
  {
    "source": "P0036",
    "target": "t148",
    "value": "涉地名"
  },
  {
    "source": "P0015",
    "target": "t149",
    "value": "涉地名"
  },
  {
    "source": "P0096",
    "target": "t150",
    "value": "涉地名"
  },
  {
    "source": "P0012",
    "target": "t151",
    "value": "涉地名"
  },
  {
    "source": "P0032",
    "target": "t152",
    "value": "涉地名"
  },
  {
    "source": "P0002",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0000",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0020",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0042",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0049",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0021",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0060",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0092",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0009",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0103",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0095",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0011",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0033",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0691",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0015",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0064",
    "target": "t153",
    "value": "写情"
  },
  {
    "source": "P0002",
    "target": "t154",
    "value": "写情"
  },
  {
    "source": "P0001",
    "target": "t154",
    "value": "写情"
  },
  {
    "source": "P0025",
    "target": "t154",
    "value": "写情"
  },
  {
    "source": "P0065",
    "target": "t154",
    "value": "写情"
  },
  {
    "source": "P0060",
    "target": "t154",
    "value": "写情"
  },
  {
    "source": "P0091",
    "target": "t154",
    "value": "写情"
  },
  {
    "source": "P0103",
    "target": "t154",
    "value": "写情"
  },
  {
    "source": "P0095",
    "target": "t154",
    "value": "写情"
  },
  {
    "source": "P0001",
    "target": "t155",
    "value": "写情"
  },
  {
    "source": "P0049",
    "target": "t155",
    "value": "写情"
  },
  {
    "source": "P0008",
    "target": "t155",
    "value": "写情"
  },
  {
    "source": "P0011",
    "target": "t155",
    "value": "写情"
  },
  {
    "source": "P0014",
    "target": "t155",
    "value": "写情"
  },
  {
    "source": "P0036",
    "target": "t155",
    "value": "写情"
  },
  {
    "source": "P0001",
    "target": "t156",
    "value": "写情"
  },
  {
    "source": "P0042",
    "target": "t156",
    "value": "写情"
  },
  {
    "source": "P0049",
    "target": "t156",
    "value": "写情"
  },
  {
    "source": "P0014",
    "target": "t156",
    "value": "写情"
  },
  {
    "source": "P0049",
    "target": "t157",
    "value": "写情"
  },
  {
    "source": "P0091",
    "target": "t157",
    "value": "写情"
  },
  {
    "source": "P0011",
    "target": "t157",
    "value": "写情"
  },
  {
    "source": "P0003",
    "target": "t158",
    "value": "写情"
  },
  {
    "source": "P0028",
    "target": "t158",
    "value": "写情"
  },
  {
    "source": "P0019",
    "target": "t159",
    "value": "写情"
  },
  {
    "source": "P0021",
    "target": "t159",
    "value": "写情"
  },
  {
    "source": "P0164",
    "target": "t160",
    "value": "写情"
  },
  {
    "source": "P0164",
    "target": "t161",
    "value": "写情"
  },
  {
    "source": "P0164",
    "target": "t162",
    "value": "写情"
  },
  {
    "source": "P0164",
    "target": "t163",
    "value": "写情"
  },
  {
    "source": "P0164",
    "target": "t164",
    "value": "写情"
  },
  {
    "source": "P0017",
    "target": "t165",
    "value": "写情"
  },
  {
    "source": "P0036",
    "target": "t166",
    "value": "写情"
  },
  {
    "source": "P0025",
    "target": "t167",
    "value": "写人物"
  },
  {
    "source": "P0017",
    "target": "t167",
    "value": "写人物"
  },
  {
    "source": "P0010",
    "target": "t167",
    "value": "写人物"
  },
  {
    "source": "P0088",
    "target": "t167",
    "value": "写人物"
  },
  {
    "source": "P0157",
    "target": "t167",
    "value": "写人物"
  },
  {
    "source": "P0140",
    "target": "t168",
    "value": "写人物"
  },
  {
    "source": "P0095",
    "target": "t168",
    "value": "写人物"
  },
  {
    "source": "P0085",
    "target": "t168",
    "value": "写人物"
  },
  {
    "source": "P0014",
    "target": "t168",
    "value": "写人物"
  },
  {
    "source": "P0042",
    "target": "t169",
    "value": "写人物"
  },
  {
    "source": "P0021",
    "target": "t170",
    "value": "写人物"
  },
  {
    "source": "P0245",
    "target": "t171",
    "value": "写人物"
  },
  {
    "source": "P0008",
    "target": "t172",
    "value": "写人物"
  },
  {
    "source": "P0033",
    "target": "t173",
    "value": "写人物"
  },
  {
    "source": "P0164",
    "target": "t174",
    "value": "写人物"
  },
  {
    "source": "P0017",
    "target": "t175",
    "value": "写人物"
  },
  {
    "source": "P0000",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0005",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0003",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0019",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0020",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0023",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0091",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0028",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0010",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0036",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0064",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0032",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0070",
    "target": "t176",
    "value": "写生活"
  },
  {
    "source": "P0001",
    "target": "t177",
    "value": "写生活"
  },
  {
    "source": "P0042",
    "target": "t177",
    "value": "写生活"
  },
  {
    "source": "P0060",
    "target": "t177",
    "value": "写生活"
  },
  {
    "source": "P0193",
    "target": "t177",
    "value": "写生活"
  },
  {
    "source": "P0095",
    "target": "t177",
    "value": "写生活"
  },
  {
    "source": "P0064",
    "target": "t177",
    "value": "写生活"
  },
  {
    "source": "P0032",
    "target": "t177",
    "value": "写生活"
  },
  {
    "source": "P0005",
    "target": "t178",
    "value": "写生活"
  },
  {
    "source": "P0009",
    "target": "t178",
    "value": "写生活"
  },
  {
    "source": "P0103",
    "target": "t178",
    "value": "写生活"
  },
  {
    "source": "P0010",
    "target": "t178",
    "value": "写生活"
  },
  {
    "source": "P0015",
    "target": "t178",
    "value": "写生活"
  },
  {
    "source": "P0032",
    "target": "t178",
    "value": "写生活"
  },
  {
    "source": "P0070",
    "target": "t178",
    "value": "写生活"
  },
  {
    "source": "P0092",
    "target": "t179",
    "value": "写生活"
  },
  {
    "source": "P0010",
    "target": "t179",
    "value": "写生活"
  },
  {
    "source": "P0036",
    "target": "t179",
    "value": "写生活"
  },
  {
    "source": "P0019",
    "target": "t180",
    "value": "写生活"
  },
  {
    "source": "P0052",
    "target": "t180",
    "value": "写生活"
  },
  {
    "source": "P0042",
    "target": "t181",
    "value": "写生活"
  },
  {
    "source": "P0011",
    "target": "t181",
    "value": "写生活"
  },
  {
    "source": "P0042",
    "target": "t182",
    "value": "写生活"
  },
  {
    "source": "P0164",
    "target": "t183",
    "value": "写生活"
  },
  {
    "source": "P0017",
    "target": "t184",
    "value": "写生活"
  },
  {
    "source": "P0088",
    "target": "t185",
    "value": "写生活"
  },
  {
    "source": "P0036",
    "target": "t186",
    "value": "写生活"
  },
  {
    "source": "P0065",
    "target": "t187",
    "value": "相关"
  },
  {
    "source": "P0042",
    "target": "t188",
    "value": "相关"
  },
  {
    "source": "P0418",
    "target": "t189",
    "value": "相关"
  },
  {
    "source": "P0245",
    "target": "t190",
    "value": "相关"
  }
]

export const poetGraphBios = {
  "P0002": "字太白，号青莲居士，唐代浪漫主义诗人，被后人誉为“诗仙”。诗风豪放飘逸，想象奇特，代表作有《静夜思》《将进酒》《蜀道难》。",
  "P0001": "字子美，自号少陵野老，唐代现实主义诗人，被尊为“诗圣”，其诗被称为“诗史”。诗风沉郁顿挫，代表作有《登高》《春望》、“三吏三别”。",
  "P0025": "字摩诘，唐代山水田园诗人，被苏轼评为“诗中有画，画中有诗”，世称“王右丞”。与孟浩然并称“王孟”，代表作有《山居秋暝》《相思》。",
  "P0045": "唐代山水田园诗人，与王维并称“王孟”，隐居襄阳，诗风清淡自然，长于五言，代表作有《春晓》《过故人庄》。",
  "P0000": "字乐天，号香山居士，唐代现实主义诗人，倡导新乐府运动，诗风通俗平易，代表作有《长恨歌》《琵琶行》《卖炭翁》。",
  "P0005": "字微之，唐代诗人，与白居易同倡新乐府并称“元白”，代表作有《离思》《遣悲怀》。",
  "P0003": "字梦得，唐代诗人，与柳宗元并称“刘柳”、与白居易并称“刘白”，诗风豪迈，代表作有《陋室铭》《乌衣巷》《秋词》。",
  "P0065": "字子厚，唐代文学家，唐宋八大家之一，与韩愈同倡古文运动并称“韩柳”，代表作有《江雪》《永州八记》。",
  "P0019": "字退之，唐代文学家，唐宋八大家之首，倡导古文运动，与孟郊并称“韩孟”，代表作有《师说》《马说》《早春呈水部张十八员外》。",
  "P0020": "孟郊，字东野，湖州武康人。 进士出身，曾任溧阳尉、协律郎等职。 他一生困顿，诗多不平之鸣，用字追求“瘦”、“硬”。有《孟",
  "P0023": "贾岛，字阆仙，范阳（今河北省涿县）人。 早年为僧，名无本，后来俗。几次考进士都没有中。唐文宗时做过遂州长江（今四川省蓬溪",
  "P0042": "李贺，字长吉，生于贞元七年，卒于元和十二年（即公元790-816年）。河南福昌（今河南宜阳）人，家居昌谷，以乐府诗著称，",
  "P0049": "字达夫，唐代边塞诗人，与岑参并称“高岑”，诗风雄浑悲壮，代表作有《燕歌行》《别董大》。",
  "P0021": "唐代边塞诗人，与高适并称“高岑”，两度出塞，诗风奇峭瑰丽，代表作有《白雪歌送武判官归京》。",
  "P0060": "字少伯，唐代边塞诗人，尤擅七绝，被誉为“七绝圣手”，代表作有《出塞》《芙蓉楼送辛渐》。",
  "P0418": "王之涣，字季陵，晋阳（今太原）人。 他是唐代著名的边塞诗人，他的诗在当时“传乎乐章，布在人口”，传世仅六首。",
  "P0092": "李颀，生卒年不详，赵郡人。 开元进士，曾任新乡县尉。 所作边塞诗，风格豪放，七言歌行尤见特色。有《李颀诗集》。",
  "P0140": "常建，生卒年不详。 开元进士，曾任盱眙尉。仕途失意，后隐居鄂州武昌。 其诗多为五言，常以山林、寺观为题材。也有部分边塞诗",
  "P0009": "韦应物，早年当过唐玄宗的侍卫。 “身为里中横，家藏亡命儿，朝提樗蒲局，暮窃东邻姬”，他这番自述，不禁使人联想起在锦衣玉食",
  "P0216": "裴迪，河东人，与王维隐辋川。",
  "P0052": "张九龄，字子寿，韶州曲江（今广东韶关）人。 其《感遇诗》以格调刚健著称。有《张曲江集》。",
  "P0091": "字伯玉，初唐诗人，提倡汉魏风骨，代表作有《登幽州台歌》。",
  "P0245": "贺知章，字季真，会稽（今浙江绍兴）人。 写景之作，较清新通俗。",
  "P0145": "崔颢，汴州（今河南开封）人。 以《黄鹤楼》诗，颇令李白折服。",
  "P0103": "字子安，初唐四杰之首，诗风清新刚健，代表作有《滕王阁序》《送杜少府之任蜀州》。",
  "P0193": "初唐四杰之一，以边塞征战诗见长，风格豪迈刚健，代表作有《从军行》。",
  "P0095": "卢照邻，初唐诗人。字升之，自号幽忧子，汉族，幽州范阳（治今河北省涿州市）人，其生卒年史无明载，卢照邻望族出身，曾为王府典",
  "P0085": "骆宾王，今浙江义乌人。 为“初唐四杰”之一，有《骆临海集》。",
  "P0008": "字义山，号玉溪生，唐代诗人，擅长律绝，诗风含蓄隐晦，与杜牧并称“小李杜”，代表作有《无题》《夜雨寄北》。",
  "P0011": "字牧之，号樊川居士，唐代诗人，与李商隐并称“小李杜”，诗风清丽俊爽，代表作有《阿房宫赋》《泊秦淮》《山行》。",
  "P0028": "温庭筠，原名岐，字飞卿，太原人。 政治上一生不得意，官仅国子助教。少负才名，然屡试不第。又好讥讽权贵，多犯忌讳，因而长期",
  "P0033": "韦庄，字端己，长安杜陵（今西安）人乾进士。 此前曾漫游各地。曾任校书郎、左补阙等职。后入蜀，为王建掌书记。王氏建立前蜀，",
  "P0164": "冯延巳，字正中，南唐广陵（今扬州）人。 事元宗李璟，官至中书侍郎左仆射平章事。仕南唐，李璟时为宰相。 多才艺，工诗词。他",
  "P0017": "张籍，新乐府运动健将之一，其乐府诗之精神与元白相通，具体手法略异。",
  "P0010": "唐代诗人，与张籍同倡新乐府并称“张王”，擅长乐府诗与宫词，代表作有《十五夜望月》《宫词》。",
  "P0088": "字公垂，润州无锡人。为人短小精悍，于诗最有名，时号短李。 元和初，擢进士第，补国子助教，不乐，辄去。李錡辟掌书记，绅抗命",
  "P0376": "王缙，字夏卿，本太原祁人，后客河中，唐代诗人，尚书右丞王维之弟。少好学，与兄王维，俱以名闻。举草泽文辞清丽科上第，历拜黄",
  "P0440": "白行简，唐代文学家，字知退，下邽（今陕西渭南东北）人，著名文学家白居易之弟。字知退。元和二年（807）进士，授秘书省校书",
  "P0014": "刘长卿，字文房，河间人。开元中进士。历任监察御史。终随州刺史。 据《全唐诗话》载：长卿以诗驰声上元、宝应间。皇甫湜云：“",
  "P0691": "唐代诗人，与贺知章等并称“吴中四士”，代表作《春江花月夜》被誉为“孤篇盖全唐”。",
  "P0157": "张继，生卒年不详，字懿孙，南阳人。 天宝进士，曾任检校祠部员外郎、洪州盐铁判官。 其诗多登临纪行之作，不事雕琢。有《张祠",
  "P0036": "杜荀鹤，字彦之，池州石埭（今安徽省青阳县，一说太平县）人，自号九华山人。 唐昭宗大顺二年（891年）举进士。入梁，受梁太",
  "P0015": "皎然，唐代诗僧。生卒年不详。俗姓谢，字清昼，吴兴(浙江省湖州市）人。南朝谢灵运十世孙。活动于大历、贞元年间，有诗名。他的",
  "P0096": "元结，字次山，号漫郎、聱叟，河南人。 天宝进士。安史之乱后，以右金吾兵曹参军摄监察御史，充山南西道节度参谋；平乱有功。后",
  "P0064": "李益，字君虞，陇西姑臧（今甘肃武威）人。 大历进士，任郑县尉。后弃官客游燕赵，从戎北方。宪宗闻其诗名，召为秘书少监，官至",
  "P0012": "钱起，字仲文。 天宝进士，“大历十大才子”之一。长于五言，风格清丽。",
  "P0032": "卢纶，字允言，河中蒲（今山西永济）人。 以荐授监察御史。帝有所作，辄命赓和。为“大历十才子”之一，大历十才子中，仲文外，",
  "P0074": "韩翃，唐诗人，“大历十才子”之一。字君平，南阳（今河南南阳市）人。 天宝十三载（754）登进士第。后曾为检校金部员外郎等",
  "P0070": "司空曙，字文明，广平人。 第进士。贞元中，官水部郎中，历虞部。"
}
