/**
 * 诗人知识图谱数据（由 tools/build_poet_graph.py 生成，请勿手改）
 *
 * 节点 id 直接复用诗人库 poets-index.json 的真实 id（如 P0002），
 * 这样从诗人卡片点「知识图谱」时聚焦才能命中对应节点。
 * 维护几十位著名唐代诗人的关系：好友 / 兄弟 / 同流派 / 祖籍 / 擅长体裁 / 涉题材等。
 * 体裁与标签来自国学荟萃数据（详情分片 genres / poemTags），全为唐代诗人故不设朝代实体。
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
    "name": "题材",
    "key": "Theme",
    "color": "#4d9fb5"
  },
  {
    "name": "表达方式",
    "key": "Expression",
    "color": "#7f9e7a"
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
    "name": "生活场景",
    "key": "Life",
    "color": "#8f9e6b"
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
    "id": "t1",
    "name": "送别诗",
    "label": "Theme",
    "category": 4,
    "tag": true
  },
  {
    "id": "t2",
    "name": "咏物诗",
    "label": "Theme",
    "category": 4,
    "tag": true
  },
  {
    "id": "t3",
    "name": "边塞诗",
    "label": "Theme",
    "category": 4,
    "tag": true
  },
  {
    "id": "t4",
    "name": "赠别诗",
    "label": "Theme",
    "category": 4,
    "tag": true
  },
  {
    "id": "t5",
    "name": "山水诗",
    "label": "Theme",
    "category": 4,
    "tag": true
  },
  {
    "id": "t6",
    "name": "哲理诗",
    "label": "Theme",
    "category": 4,
    "tag": true
  },
  {
    "id": "t7",
    "name": "思乡诗",
    "label": "Theme",
    "category": 4,
    "tag": true
  },
  {
    "id": "t8",
    "name": "山水田园诗",
    "label": "Theme",
    "category": 4,
    "tag": true
  },
  {
    "id": "t9",
    "name": "田园诗",
    "label": "Theme",
    "category": 4,
    "tag": true
  },
  {
    "id": "t10",
    "name": "借景抒情",
    "label": "Expression",
    "category": 5,
    "tag": true
  },
  {
    "id": "t11",
    "name": "抒情诗",
    "label": "Expression",
    "category": 5,
    "tag": true
  },
  {
    "id": "t12",
    "name": "春天",
    "label": "Season",
    "category": 6,
    "tag": true
  },
  {
    "id": "t13",
    "name": "秋天",
    "label": "Season",
    "category": 6,
    "tag": true
  },
  {
    "id": "t14",
    "name": "月亮",
    "label": "Season",
    "category": 6,
    "tag": true
  },
  {
    "id": "t15",
    "name": "早秋",
    "label": "Season",
    "category": 6,
    "tag": true
  },
  {
    "id": "t16",
    "name": "冬天",
    "label": "Season",
    "category": 6,
    "tag": true
  },
  {
    "id": "t17",
    "name": "雨",
    "label": "Season",
    "category": 6,
    "tag": true
  },
  {
    "id": "t18",
    "name": "雨后",
    "label": "Season",
    "category": 6,
    "tag": true
  },
  {
    "id": "t19",
    "name": "重阳节",
    "label": "Festival",
    "category": 7,
    "tag": true
  },
  {
    "id": "t20",
    "name": "寒食节",
    "label": "Festival",
    "category": 7,
    "tag": true
  },
  {
    "id": "t21",
    "name": "春节",
    "label": "Festival",
    "category": 7,
    "tag": true
  },
  {
    "id": "t22",
    "name": "上巳",
    "label": "Festival",
    "category": 7,
    "tag": true
  },
  {
    "id": "t23",
    "name": "牡丹",
    "label": "Plant",
    "category": 8,
    "tag": true
  },
  {
    "id": "t24",
    "name": "竹子",
    "label": "Plant",
    "category": 8,
    "tag": true
  },
  {
    "id": "t25",
    "name": "芙蓉花",
    "label": "Plant",
    "category": 8,
    "tag": true
  },
  {
    "id": "t26",
    "name": "鹤",
    "label": "Animal",
    "category": 9,
    "tag": true
  },
  {
    "id": "t27",
    "name": "马",
    "label": "Animal",
    "category": 9,
    "tag": true
  },
  {
    "id": "t28",
    "name": "长安",
    "label": "Place",
    "category": 10,
    "tag": true
  },
  {
    "id": "t29",
    "name": "华山",
    "label": "Place",
    "category": 10,
    "tag": true
  },
  {
    "id": "t30",
    "name": "庐山",
    "label": "Place",
    "category": 10,
    "tag": true
  },
  {
    "id": "t31",
    "name": "潼关",
    "label": "Place",
    "category": 10,
    "tag": true
  },
  {
    "id": "t32",
    "name": "终南山",
    "label": "Place",
    "category": 10,
    "tag": true
  },
  {
    "id": "t33",
    "name": "长江",
    "label": "Place",
    "category": 10,
    "tag": true
  },
  {
    "id": "t34",
    "name": "龙门",
    "label": "Place",
    "category": 10,
    "tag": true
  },
  {
    "id": "t35",
    "name": "幽州",
    "label": "Place",
    "category": 10,
    "tag": true
  },
  {
    "id": "t36",
    "name": "华清宫",
    "label": "Place",
    "category": 10,
    "tag": true
  },
  {
    "id": "t37",
    "name": "离别",
    "label": "Emotion",
    "category": 11,
    "tag": true
  },
  {
    "id": "t38",
    "name": "壮志难酬",
    "label": "Emotion",
    "category": 11,
    "tag": true
  },
  {
    "id": "t39",
    "name": "生病",
    "label": "Life",
    "category": 12,
    "tag": true
  },
  {
    "id": "t40",
    "name": "战争",
    "label": "Life",
    "category": 12,
    "tag": true
  },
  {
    "id": "t41",
    "name": "春游",
    "label": "Life",
    "category": 12,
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
    "source": "P0023",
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
    "source": "P0032",
    "target": "t2",
    "value": "涉题材"
  },
  {
    "source": "P0025",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0049",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0021",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0060",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0092",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0140",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0145",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0193",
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
    "source": "P0064",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0032",
    "target": "t3",
    "value": "涉题材"
  },
  {
    "source": "P0002",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0003",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0049",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0418",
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
    "source": "P0095",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0085",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0011",
    "target": "t4",
    "value": "涉题材"
  },
  {
    "source": "P0074",
    "target": "t4",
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
    "source": "P0193",
    "target": "t5",
    "value": "涉题材"
  },
  {
    "source": "P0003",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0019",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0418",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0216",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0052",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0691",
    "target": "t6",
    "value": "涉题材"
  },
  {
    "source": "P0001",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0045",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0193",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0033",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0157",
    "target": "t7",
    "value": "涉题材"
  },
  {
    "source": "P0025",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0045",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0065",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0140",
    "target": "t8",
    "value": "涉题材"
  },
  {
    "source": "P0025",
    "target": "t9",
    "value": "涉题材"
  },
  {
    "source": "P0052",
    "target": "t9",
    "value": "涉题材"
  },
  {
    "source": "P0010",
    "target": "t9",
    "value": "涉题材"
  },
  {
    "source": "P0065",
    "target": "t10",
    "value": "用"
  },
  {
    "source": "P0060",
    "target": "t10",
    "value": "用"
  },
  {
    "source": "P0092",
    "target": "t10",
    "value": "用"
  },
  {
    "source": "P0091",
    "target": "t10",
    "value": "用"
  },
  {
    "source": "P0103",
    "target": "t10",
    "value": "用"
  },
  {
    "source": "P0011",
    "target": "t10",
    "value": "用"
  },
  {
    "source": "P0014",
    "target": "t10",
    "value": "用"
  },
  {
    "source": "P0025",
    "target": "t11",
    "value": "用"
  },
  {
    "source": "P0045",
    "target": "t11",
    "value": "用"
  },
  {
    "source": "P0145",
    "target": "t11",
    "value": "用"
  },
  {
    "source": "P0008",
    "target": "t11",
    "value": "用"
  },
  {
    "source": "P0001",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0025",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0000",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0003",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0019",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0020",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0042",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0140",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0009",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0052",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0245",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0103",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0008",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0028",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0033",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0010",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0691",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0074",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0070",
    "target": "t12",
    "value": "写时令"
  },
  {
    "source": "P0002",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0001",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0025",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0003",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0042",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0103",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0008",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0011",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0017",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0157",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0036",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0074",
    "target": "t13",
    "value": "写时令"
  },
  {
    "source": "P0002",
    "target": "t14",
    "value": "写时令"
  },
  {
    "source": "P0001",
    "target": "t14",
    "value": "写时令"
  },
  {
    "source": "P0060",
    "target": "t14",
    "value": "写时令"
  },
  {
    "source": "P0028",
    "target": "t14",
    "value": "写时令"
  },
  {
    "source": "P0691",
    "target": "t14",
    "value": "写时令"
  },
  {
    "source": "P0000",
    "target": "t15",
    "value": "写时令"
  },
  {
    "source": "P0003",
    "target": "t15",
    "value": "写时令"
  },
  {
    "source": "P0021",
    "target": "t15",
    "value": "写时令"
  },
  {
    "source": "P0015",
    "target": "t15",
    "value": "写时令"
  },
  {
    "source": "P0032",
    "target": "t15",
    "value": "写时令"
  },
  {
    "source": "P0020",
    "target": "t16",
    "value": "写时令"
  },
  {
    "source": "P0021",
    "target": "t16",
    "value": "写时令"
  },
  {
    "source": "P0085",
    "target": "t16",
    "value": "写时令"
  },
  {
    "source": "P0036",
    "target": "t16",
    "value": "写时令"
  },
  {
    "source": "P0001",
    "target": "t17",
    "value": "写时令"
  },
  {
    "source": "P0065",
    "target": "t17",
    "value": "写时令"
  },
  {
    "source": "P0008",
    "target": "t17",
    "value": "写时令"
  },
  {
    "source": "P0005",
    "target": "t18",
    "value": "写时令"
  },
  {
    "source": "P0023",
    "target": "t18",
    "value": "写时令"
  },
  {
    "source": "P0091",
    "target": "t18",
    "value": "写时令"
  },
  {
    "source": "P0045",
    "target": "t19",
    "value": "写节令"
  },
  {
    "source": "P0049",
    "target": "t19",
    "value": "写节令"
  },
  {
    "source": "P0009",
    "target": "t19",
    "value": "写节令"
  },
  {
    "source": "P0103",
    "target": "t19",
    "value": "写节令"
  },
  {
    "source": "P0440",
    "target": "t19",
    "value": "写节令"
  },
  {
    "source": "P0014",
    "target": "t19",
    "value": "写节令"
  },
  {
    "source": "P0064",
    "target": "t19",
    "value": "写节令"
  },
  {
    "source": "P0012",
    "target": "t19",
    "value": "写节令"
  },
  {
    "source": "P0000",
    "target": "t20",
    "value": "写节令"
  },
  {
    "source": "P0005",
    "target": "t20",
    "value": "写节令"
  },
  {
    "source": "P0060",
    "target": "t20",
    "value": "写节令"
  },
  {
    "source": "P0009",
    "target": "t20",
    "value": "写节令"
  },
  {
    "source": "P0028",
    "target": "t20",
    "value": "写节令"
  },
  {
    "source": "P0010",
    "target": "t20",
    "value": "写节令"
  },
  {
    "source": "P0015",
    "target": "t20",
    "value": "写节令"
  },
  {
    "source": "P0074",
    "target": "t20",
    "value": "写节令"
  },
  {
    "source": "P0045",
    "target": "t21",
    "value": "写节令"
  },
  {
    "source": "P0019",
    "target": "t21",
    "value": "写节令"
  },
  {
    "source": "P0085",
    "target": "t21",
    "value": "写节令"
  },
  {
    "source": "P0032",
    "target": "t21",
    "value": "写节令"
  },
  {
    "source": "P0145",
    "target": "t22",
    "value": "写节令"
  },
  {
    "source": "P0103",
    "target": "t22",
    "value": "写节令"
  },
  {
    "source": "P0032",
    "target": "t22",
    "value": "写节令"
  },
  {
    "source": "P0005",
    "target": "t23",
    "value": "咏植物"
  },
  {
    "source": "P0003",
    "target": "t23",
    "value": "咏植物"
  },
  {
    "source": "P0028",
    "target": "t23",
    "value": "咏植物"
  },
  {
    "source": "P0010",
    "target": "t23",
    "value": "咏植物"
  },
  {
    "source": "P0005",
    "target": "t24",
    "value": "咏植物"
  },
  {
    "source": "P0023",
    "target": "t24",
    "value": "咏植物"
  },
  {
    "source": "P0011",
    "target": "t24",
    "value": "咏植物"
  },
  {
    "source": "P0060",
    "target": "t25",
    "value": "咏植物"
  },
  {
    "source": "P0028",
    "target": "t25",
    "value": "咏植物"
  },
  {
    "source": "P0088",
    "target": "t25",
    "value": "咏植物"
  },
  {
    "source": "P0000",
    "target": "t26",
    "value": "咏动物"
  },
  {
    "source": "P0005",
    "target": "t26",
    "value": "咏动物"
  },
  {
    "source": "P0023",
    "target": "t26",
    "value": "咏动物"
  },
  {
    "source": "P0010",
    "target": "t26",
    "value": "咏动物"
  },
  {
    "source": "P0012",
    "target": "t26",
    "value": "咏动物"
  },
  {
    "source": "P0042",
    "target": "t27",
    "value": "咏动物"
  },
  {
    "source": "P0021",
    "target": "t27",
    "value": "咏动物"
  },
  {
    "source": "P0193",
    "target": "t27",
    "value": "咏动物"
  },
  {
    "source": "P0095",
    "target": "t27",
    "value": "咏动物"
  },
  {
    "source": "P0157",
    "target": "t27",
    "value": "咏动物"
  },
  {
    "source": "P0000",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0020",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0021",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0140",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0009",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0145",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0095",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0011",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0033",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0010",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0036",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0015",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0012",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0032",
    "target": "t28",
    "value": "涉地名"
  },
  {
    "source": "P0023",
    "target": "t29",
    "value": "涉地名"
  },
  {
    "source": "P0440",
    "target": "t29",
    "value": "涉地名"
  },
  {
    "source": "P0064",
    "target": "t29",
    "value": "涉地名"
  },
  {
    "source": "P0012",
    "target": "t29",
    "value": "涉地名"
  },
  {
    "source": "P0000",
    "target": "t30",
    "value": "涉地名"
  },
  {
    "source": "P0020",
    "target": "t30",
    "value": "涉地名"
  },
  {
    "source": "P0052",
    "target": "t30",
    "value": "涉地名"
  },
  {
    "source": "P0019",
    "target": "t31",
    "value": "涉地名"
  },
  {
    "source": "P0021",
    "target": "t31",
    "value": "涉地名"
  },
  {
    "source": "P0145",
    "target": "t31",
    "value": "涉地名"
  },
  {
    "source": "P0020",
    "target": "t32",
    "value": "涉地名"
  },
  {
    "source": "P0216",
    "target": "t32",
    "value": "涉地名"
  },
  {
    "source": "P0012",
    "target": "t32",
    "value": "涉地名"
  },
  {
    "source": "P0023",
    "target": "t33",
    "value": "涉地名"
  },
  {
    "source": "P0091",
    "target": "t33",
    "value": "涉地名"
  },
  {
    "source": "P0691",
    "target": "t33",
    "value": "涉地名"
  },
  {
    "source": "P0092",
    "target": "t34",
    "value": "涉地名"
  },
  {
    "source": "P0009",
    "target": "t34",
    "value": "涉地名"
  },
  {
    "source": "P0014",
    "target": "t34",
    "value": "涉地名"
  },
  {
    "source": "P0095",
    "target": "t35",
    "value": "涉地名"
  },
  {
    "source": "P0064",
    "target": "t35",
    "value": "涉地名"
  },
  {
    "source": "P0074",
    "target": "t35",
    "value": "涉地名"
  },
  {
    "source": "P0011",
    "target": "t36",
    "value": "涉地名"
  },
  {
    "source": "P0010",
    "target": "t36",
    "value": "涉地名"
  },
  {
    "source": "P0032",
    "target": "t36",
    "value": "涉地名"
  },
  {
    "source": "P0002",
    "target": "t37",
    "value": "写情"
  },
  {
    "source": "P0020",
    "target": "t37",
    "value": "写情"
  },
  {
    "source": "P0049",
    "target": "t37",
    "value": "写情"
  },
  {
    "source": "P0021",
    "target": "t37",
    "value": "写情"
  },
  {
    "source": "P0060",
    "target": "t37",
    "value": "写情"
  },
  {
    "source": "P0092",
    "target": "t37",
    "value": "写情"
  },
  {
    "source": "P0691",
    "target": "t37",
    "value": "写情"
  },
  {
    "source": "P0015",
    "target": "t37",
    "value": "写情"
  },
  {
    "source": "P0064",
    "target": "t37",
    "value": "写情"
  },
  {
    "source": "P0049",
    "target": "t38",
    "value": "写情"
  },
  {
    "source": "P0091",
    "target": "t38",
    "value": "写情"
  },
  {
    "source": "P0011",
    "target": "t38",
    "value": "写情"
  },
  {
    "source": "P0000",
    "target": "t39",
    "value": "写生活"
  },
  {
    "source": "P0005",
    "target": "t39",
    "value": "写生活"
  },
  {
    "source": "P0091",
    "target": "t39",
    "value": "写生活"
  },
  {
    "source": "P0010",
    "target": "t39",
    "value": "写生活"
  },
  {
    "source": "P0036",
    "target": "t39",
    "value": "写生活"
  },
  {
    "source": "P0064",
    "target": "t39",
    "value": "写生活"
  },
  {
    "source": "P0070",
    "target": "t39",
    "value": "写生活"
  },
  {
    "source": "P0001",
    "target": "t40",
    "value": "写生活"
  },
  {
    "source": "P0042",
    "target": "t40",
    "value": "写生活"
  },
  {
    "source": "P0060",
    "target": "t40",
    "value": "写生活"
  },
  {
    "source": "P0193",
    "target": "t40",
    "value": "写生活"
  },
  {
    "source": "P0095",
    "target": "t40",
    "value": "写生活"
  },
  {
    "source": "P0103",
    "target": "t41",
    "value": "写生活"
  },
  {
    "source": "P0032",
    "target": "t41",
    "value": "写生活"
  },
  {
    "source": "P0070",
    "target": "t41",
    "value": "写生活"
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
