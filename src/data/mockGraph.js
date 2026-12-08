/**
 * 古诗词知识图谱 mock 数据
 *
 * 数据结构与 B 产出的 nodes.csv / relations.csv 保持一致：
 * - nodes.csv:    id, name, label
 * - relations.csv: start, type, end
 *
 * label 取值（5 类实体）：Poet | Dynasty | Poem | Imagery | Theme
 * type  取值（5 类关系）：属于 | 创作 | 包含 | 归属
 *
 * 等 C 的 API 就绪后，改用 api/index.js 中的真实请求即可，本文件可整体删除。
 */

/**
 * 诗词图谱 —— 实体类别与显示样式（严格对齐开题报告）
 * 5 类实体：诗人/朝代/诗词/意象/题材
 * 第 6 类"名句"来自开题报告第 5 条关系三元组样例中的尾实体
 * （《静夜思》）—[包含]→（"举头望明月，低头思故乡"）
 * category 序号与 ECharts legend 对应
 */
export const CATEGORIES = [
  { name: '诗人', key: 'Poet', color: '#e8834a' },
  { name: '朝代', key: 'Dynasty', color: '#8c8c8c' },
  { name: '诗词', key: 'Poem', color: '#4a8f6b' },
  { name: '意象', key: 'Imagery', color: '#4a6fa5' },
  { name: '题材', key: 'Theme', color: '#b07aa1' },
  { name: '名句', key: 'FamousLine', color: '#c9a227' }
]

/**
 * 节点列表，对应 nodes.csv
 * @type {{id: string, name: string, label: string, category: number}[]}
 */
export const nodes = [
  { id: 'p1', name: '李白', label: 'Poet', category: 0 },
  { id: 'p2', name: '杜甫', label: 'Poet', category: 0 },
  { id: 'p3', name: '王维', label: 'Poet', category: 0 },
  { id: 'p4', name: '苏轼', label: 'Poet', category: 0 },

  { id: 'd1', name: '唐', label: 'Dynasty', category: 1 },
  { id: 'd2', name: '宋', label: 'Dynasty', category: 1 },

  { id: 'w1', name: '静夜思', label: 'Poem', category: 2 },
  { id: 'w2', name: '将进酒', label: 'Poem', category: 2 },
  { id: 'w3', name: '登高', label: 'Poem', category: 2 },
  { id: 'w4', name: '相思', label: 'Poem', category: 2 },
  { id: 'w5', name: '水调歌头', label: 'Poem', category: 2 },

  { id: 'i1', name: '月', label: 'Imagery', category: 3 },
  { id: 'i2', name: '酒', label: 'Imagery', category: 3 },
  { id: 'i3', name: '雁', label: 'Imagery', category: 3 },
  { id: 'i4', name: '红豆', label: 'Imagery', category: 3 },

  { id: 't1', name: '思乡', label: 'Theme', category: 4 },
  { id: 't2', name: '送别', label: 'Theme', category: 4 },
  { id: 't3', name: '咏物', label: 'Theme', category: 4 },

  { id: 'f1', name: '举头望明月，低头思故乡', label: 'FamousLine', category: 5 },
  { id: 'f2', name: '天生我材必有用', label: 'FamousLine', category: 5 },
  { id: 'f3', name: '但愿人长久，千里共婵娟', label: 'FamousLine', category: 5 }
]

/**
 * 关系列表，对应 relations.csv
 * source / target 为节点 id，value 为关系类型
 * @type {{source: string, target: string, value: string}[]}
 */
export const links = [
  { source: 'p1', target: 'd1', value: '属于' },
  { source: 'p2', target: 'd1', value: '属于' },
  { source: 'p3', target: 'd1', value: '属于' },
  { source: 'p4', target: 'd2', value: '属于' },

  { source: 'p1', target: 'w1', value: '创作' },
  { source: 'p1', target: 'w2', value: '创作' },
  { source: 'p2', target: 'w3', value: '创作' },
  { source: 'p3', target: 'w4', value: '创作' },
  { source: 'p4', target: 'w5', value: '创作' },

  { source: 'w1', target: 'i1', value: '包含' },
  { source: 'w2', target: 'i2', value: '包含' },
  { source: 'w3', target: 'i3', value: '包含' },
  { source: 'w4', target: 'i4', value: '包含' },
  { source: 'w5', target: 'i1', value: '包含' },

  { source: 'w1', target: 't1', value: '归属' },
  { source: 'w3', target: 't1', value: '归属' },
  { source: 'w4', target: 't2', value: '归属' },
  { source: 'w5', target: 't1', value: '归属' },

  { source: 'w1', target: 'f1', value: '包含' },
  { source: 'w2', target: 'f2', value: '包含' },
  { source: 'w5', target: 'f3', value: '包含' }
]

/**
 * 诗词详情，用于点击节点后右侧面板展示
 * 键为诗词节点 id
 */
export const poemDetails = {
  w1: { title: '静夜思', author: '李白', dynasty: '唐', content: '床前明月光，疑是地上霜。举头望明月，低头思故乡。' },
  w2: { title: '将进酒', author: '李白', dynasty: '唐', content: '君不见黄河之水天上来，奔流到海不复回。' },
  w3: { title: '登高', author: '杜甫', dynasty: '唐', content: '风急天高猿啸哀，渚清沙白鸟飞回。' },
  w4: { title: '相思', author: '王维', dynasty: '唐', content: '红豆生南国，春来发几枝。愿君多采撷，此物最相思。' },
  w5: { title: '水调歌头', author: '苏轼', dynasty: '宋', content: '明月几时有？把酒问青天。' }
}

/**
 * 诗人简介，键为诗人节点 id
 */
export const poetDetails = {
  p1: {
    name: '李白',
    dynasty: '唐',
    birth: '701 — 762',
    title: '诗仙',
    bio: '字太白，号青莲居士，唐代伟大的浪漫主义诗人。其诗风豪放飘逸，想象丰富，代表作有《静夜思》《将进酒》等。'
  },
  p2: {
    name: '杜甫',
    dynasty: '唐',
    birth: '712 — 770',
    title: '诗圣',
    bio: '字子美，自号少陵野老，唐代伟大的现实主义诗人。其诗沉郁顿挫，反映社会现实，被后世称为"诗史"。'
  },
  p3: {
    name: '王维',
    dynasty: '唐',
    birth: '701 — 761',
    title: '诗佛',
    bio: '字摩诘，唐代山水田园诗人。诗中有画，画中有诗，擅长以自然意象寄托情思。'
  },
  p4: {
    name: '苏轼',
    dynasty: '宋',
    birth: '1037 — 1101',
    title: '东坡居士',
    bio: '字子瞻，号东坡居士，北宋文学家。诗词文书画皆精，词开豪放一派，影响深远。'
  },
  p5: {
    name: '苏洵',
    dynasty: '宋',
    birth: '1009 — 1066',
    title: '老泉',
    bio: '字明允，号老泉，北宋散文家。与苏轼、苏辙合称"三苏"，同列"唐宋八大家"。'
  },
  p6: {
    name: '苏辙',
    dynasty: '宋',
    birth: '1039 — 1112',
    title: '颍滨遗老',
    bio: '字子由，号颍滨遗老，北宋散文家。苏轼之弟，与父兄合称"三苏"。'
  },
  p7: {
    name: '孟浩然',
    dynasty: '唐',
    birth: '689 — 740',
    title: '山水诗人',
    bio: '名浩，字浩然，唐代山水田园诗人。与王维并称"王孟"，隐居襄阳，诗风清淡自然。'
  }
}

/**
 * 诗词赏析，键为诗词节点 id
 */
export const poemAppreciation = {
  w1: '此诗以"月光"为线索，由地上霜的错觉写起，衬托出游子深夜的孤寂。末句"举头""低头"两个动作，将思乡之情含蓄而深切地表达出来，语言浅近而意境悠远。',
  w2: '全诗情感奔放，以黄河入海的壮阔起笔，抒发对人生短暂的感慨。"天生我材必有用"一句，展现出诗人高度的自信与豁达的胸襟。',
  w3: '被誉为"古今七律第一"。前四句写景，后四句抒情，情景交融。诗人借登高所见秋景，抒发身世飘零、忧国伤时的沉郁之情。',
  w4: '借红豆这一意象寄托相思。红豆生于南国，本为寻常物象，经诗人点化后成为相思的象征，情致婉转，余韵悠长。',
  w5: '中秋望月怀人之作。上片问天，下片怀人，以月起笔、以情收束。"但愿人长久，千里共婵娟"成为表达美好祝愿的千古名句。'
}

/**
 * 预设问答对，用于诗词问答功能
 * 每条含 question / answer / relatedPoemId（可为空）
 */
export const qaPairs = [
  {
    question: '李白写过哪些诗？',
    answer: '李白是唐代浪漫主义诗人，代表作有《静夜思》《将进酒》《蜀道难》《望庐山瀑布》等。本系统中收录了《静夜思》和《将进酒》。',
    relatedPoemId: 'w1'
  },
  {
    question: '哪些诗词包含"月"意象？',
    answer: '包含"月"意象的诗词有《静夜思》和《水调歌头》。月常被用来寄托思乡怀人之情。',
    relatedPoemId: 'w1'
  },
  {
    question: '思乡题材有哪些作品？',
    answer: '思乡题材的代表作品有《静夜思》《登高》《水调歌头》。这类作品多借助月、雁等意象抒发游子之情。',
    relatedPoemId: 'w1'
  },
  {
    question: '杜甫的《登高》表达了什么？',
    answer: '《登高》通过描绘秋日登高所见的萧瑟景象，抒发了诗人身世飘零、老病孤愁以及忧国伤时的深沉感慨，被誉为"古今七律第一"。',
    relatedPoemId: 'w3'
  },
  {
    question: '王维的《相思》用了什么意象？',
    answer: '《相思》运用了"红豆"意象。红豆又称相思子，生于南方，诗人借它寄托对友人的深切思念。',
    relatedPoemId: 'w4'
  }
]

/* ================================================================
 * 诗人图谱（独立于诗词图谱）
 *
 * 与诗词图谱的"诗人—朝代—诗词—意象—题材"骨架不同，
 * 诗人图谱以诗人为中心，刻画诗人之间的社会关系与身份属性：
 * - 实体类别：诗人 / 朝代 / 流派 / 祖籍
 * - 关系类型：属于 / 好友 / 父子 / 兄弟 / 师承 / 同流派 / 祖籍
 *
 * 历史依据（教学演示用，均为通行说法）：
 * - 好友：李白与杜甫、王维与孟浩然
 * - 父子：苏洵→苏轼、苏洵→苏辙；兄弟：苏轼↔苏辙
 * - 流派：李白(浪漫主义)、杜甫(现实主义)、王维·孟浩然(山水田园)、苏轼(豪放派)
 * - 祖籍：李白(陇西)、杜甫(河南巩县)、苏轼三苏(眉山)、孟浩然(襄阳)
 * ================================================================ */

/** 诗人图谱的实体类别 */
export const POET_CATEGORIES = [
  { name: '诗人', key: 'Poet', color: '#e8834a' },
  { name: '朝代', key: 'Dynasty', color: '#8c8c8c' },
  { name: '流派', key: 'School', color: '#7b6fb0' },
  { name: '祖籍', key: 'Origin', color: '#4a8f6b' }
]

/** 诗人图谱节点 */
export const poetNodes = [
  { id: 'p1', name: '李白', label: 'Poet', category: 0 },
  { id: 'p2', name: '杜甫', label: 'Poet', category: 0 },
  { id: 'p3', name: '王维', label: 'Poet', category: 0 },
  { id: 'p4', name: '苏轼', label: 'Poet', category: 0 },
  { id: 'p5', name: '苏洵', label: 'Poet', category: 0 },
  { id: 'p6', name: '苏辙', label: 'Poet', category: 0 },
  { id: 'p7', name: '孟浩然', label: 'Poet', category: 0 },

  { id: 'd1', name: '唐', label: 'Dynasty', category: 1 },
  { id: 'd2', name: '宋', label: 'Dynasty', category: 1 },

  { id: 's1', name: '浪漫主义', label: 'School', category: 2 },
  { id: 's2', name: '现实主义', label: 'School', category: 2 },
  { id: 's3', name: '山水田园', label: 'School', category: 2 },
  { id: 's4', name: '豪放派', label: 'School', category: 2 },

  { id: 'o1', name: '陇西', label: 'Origin', category: 3 },
  { id: 'o2', name: '河南巩县', label: 'Origin', category: 3 },
  { id: 'o3', name: '眉山', label: 'Origin', category: 3 },
  { id: 'o4', name: '襄阳', label: 'Origin', category: 3 }
]

/** 诗人图谱关系 */
export const poetLinks = [
  { source: 'p1', target: 'd1', value: '属于' },
  { source: 'p2', target: 'd1', value: '属于' },
  { source: 'p3', target: 'd1', value: '属于' },
  { source: 'p7', target: 'd1', value: '属于' },
  { source: 'p4', target: 'd2', value: '属于' },
  { source: 'p5', target: 'd2', value: '属于' },
  { source: 'p6', target: 'd2', value: '属于' },

  { source: 'p1', target: 'p2', value: '好友' },
  { source: 'p3', target: 'p7', value: '好友' },

  { source: 'p5', target: 'p4', value: '父子' },
  { source: 'p5', target: 'p6', value: '父子' },
  { source: 'p4', target: 'p6', value: '兄弟' },

  { source: 'p1', target: 's1', value: '同流派' },
  { source: 'p2', target: 's2', value: '同流派' },
  { source: 'p3', target: 's3', value: '同流派' },
  { source: 'p7', target: 's3', value: '同流派' },
  { source: 'p4', target: 's4', value: '同流派' },

  { source: 'p1', target: 'o1', value: '祖籍' },
  { source: 'p2', target: 'o2', value: '祖籍' },
  { source: 'p4', target: 'o3', value: '祖籍' },
  { source: 'p5', target: 'o3', value: '祖籍' },
  { source: 'p6', target: 'o3', value: '祖籍' },
  { source: 'p7', target: 'o4', value: '祖籍' }
]
