/**
 * 诗人知识图谱数据（由 tools/build_poet_graph.py 生成，请勿手改）
 *
 * 节点 id 直接复用诗人库 poets-index.json 的真实 id（如 P0002），
 * 这样从诗人卡片点「知识图谱」时聚焦才能命中对应节点。
 * 维护几十位著名唐代诗人的关系：好友 / 兄弟 / 同流派 / 祖籍。
 * 全为唐代诗人，故不设朝代实体。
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
    "avatar": ""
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
    "avatar": ""
  },
  {
    "id": "P0021",
    "name": "岑参",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": ""
  },
  {
    "id": "P0060",
    "name": "王昌龄",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": ""
  },
  {
    "id": "P0418",
    "name": "王之涣",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": ""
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
    "avatar": ""
  },
  {
    "id": "P0245",
    "name": "贺知章",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": ""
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
    "avatar": ""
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
    "avatar": ""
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
    "avatar": ""
  },
  {
    "id": "P0157",
    "name": "张继",
    "label": "Poet",
    "category": 0,
    "dynasty": "唐",
    "avatar": ""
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
    "name": "花间派",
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
    "name": "大历诗人",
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
    "source": "P0014",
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
  "P0020": "孟郊（751年—814年），字东野，唐代诗人。",
  "P0023": "贾岛（779年—843年），字浪仙（亦作阆仙），自号碣石山人，范阳郡涿县（今河北涿州市）人，唐朝",
  "P0042": "李贺（790年—816年），字长吉，河南府福昌县（今河南宜阳）人，是著名的唐朝诗人，被称为「诗鬼",
  "P0049": "字达夫，唐代边塞诗人，与岑参并称“高岑”，诗风雄浑悲壮，代表作有《燕歌行》《别董大》。",
  "P0021": "唐代边塞诗人，与高适并称“高岑”，两度出塞，诗风奇峭瑰丽，代表作有《白雪歌送武判官归京》。",
  "P0060": "字少伯，唐代边塞诗人，尤擅七绝，被誉为“七绝圣手”，代表作有《出塞》《芙蓉楼送辛渐》。",
  "P0418": "王之涣（688年—742年），字季凌，行七，并州（山西太原）人，是盛唐时期著名的诗人，其代表作《",
  "P0092": "李颀（690年—751年），赵州人，长居洛州武林县（今河南登封），唐代诗人。",
  "P0140": "常建（708年—765年），出生在邢台或长安（今陕西省西安市），唐朝著名的山水田园诗派诗人。",
  "P0009": "韦应物（737年—792年），字义博，京兆郡杜陵县（今陕西省西安市长安区）人。唐代诗人。《唐诗三",
  "P0216": "裴迪（714年—800年），字、号不详，关中人士，唐朝山水田园诗人。曾官任蜀州刺史及尚书省郎。",
  "P0052": "张九龄（678年—740年），字子寿，一名博物，韶州曲江人（今广东省韶关市曲江区）。",
  "P0091": "字伯玉，初唐诗人，提倡汉魏风骨，代表作有《登幽州台歌》。",
  "P0245": "贺知章（659年—744年），字季真，一字维摩，号石窗，晚年号四明狂客，越州永兴县（今浙江萧山）",
  "P0145": "崔颢（704年—754年），汴州（今河南开封）人，祖籍博陵郡安平县（今河北省衡水市安平县），中国",
  "P0103": "字子安，初唐四杰之首，诗风清新刚健，代表作有《滕王阁序》《送杜少府之任蜀州》。",
  "P0193": "初唐四杰之一，以边塞征战诗见长，风格豪迈刚健，代表作有《从军行》。",
  "P0095": "卢照邻（634年—680年），字升之，一说名子升，字照邻，号幽忧子，幽州范阳县（今河北省涿州市）",
  "P0085": "骆宾王（640年—684年），字观光，义乌（今中国浙江义乌）人。骆宾王出身寒门，七岁能诗，号称神",
  "P0008": "字义山，号玉溪生，唐代诗人，擅长律绝，诗风含蓄隐晦，与杜牧并称“小李杜”，代表作有《无题》《夜雨寄北》。",
  "P0011": "字牧之，号樊川居士，唐代诗人，与李商隐并称“小李杜”，诗风清丽俊爽，代表作有《阿房宫赋》《泊秦淮》《山行》。",
  "P0028": "温庭筠（812年—870年），原名岐，字飞卿，太原祁（今山西祁县）人，曾任国子监助教，后被贬方城",
  "P0033": "韦庄（836年—910年），字端己，京兆郡杜陵县（今陕西省西安市）人。",
  "P0164": "冯延巳（903年—960年），原名冯延嗣，一作冯延己，字正中，是五代时词人，广陵人。",
  "P0017": "张籍（766年—830年），字文昌，原籍吴郡（今江苏苏州），后迁居和州乌江（今安徽和县），唐朝诗",
  "P0010": "唐代诗人，与张籍同倡新乐府并称“张王”，擅长乐府诗与宫词，代表作有《十五夜望月》《宫词》。",
  "P0088": "〈李绅，字公垂，润州无锡人，为人短小精悍，于诗最有名，时号「短李」。元和初擢进士",
  "P0376": "王缙，字夏卿，与兄维早以文翰著称，连应草泽及文辞清丽科。累授侍御史，武部员外。禄",
  "P0440": "白行简（776年—826年），字知退，太原人，唐代文学家。",
  "P0014": "刘长卿，字文房，河间人。开元二十一年进士，至德中，为监察御史，以检校祠部员外郎为",
  "P0691": "唐代诗人，与贺知章等并称“吴中四士”，代表作《春江花月夜》被誉为“孤篇盖全唐”。",
  "P0157": "张继（712年—779年），字懿孙，襄州襄阳（今湖北襄阳）人，一说南阳人，盛唐末诗人。",
  "P0036": "杜荀鹤（846年—904年），字彦之，号九华山人，池州石埭（今安徽省石台县贡溪乡杜村）人。",
  "P0015": "皎然（730年—799年），俗姓谢，字清昼，吴兴郡（今浙江省湖州市）人，祖籍陈郡阳夏县（今河南省",
  "P0096": "元结（719年—772年），字次山，号漫郎、猗玕子，河南鲁山人。",
  "P0064": "李益（748年—827年），字君虞，郑州人，祖籍陇西郡狄道县（今甘肃省定西市临洮县），出自陇西李",
  "P0012": "钱起（710年—780年），字仲文，唐代诗人，籍贯吴兴（今浙江湖州）。",
  "P0032": "卢纶（739年—799年），字允言，河中府蒲县（今山西省临汾市蒲县），祖籍范阳郡涿县（今河北省涿",
  "P0074": "韩翃（719年—788年），又作韩翊，字君平，南阳（今河南南阳）人，唐朝诗人，大历十才子之一。其",
  "P0070": "司空曙（720年—790年），字文明，或作文初。"
}
