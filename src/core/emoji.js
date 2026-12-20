/** Built-in emoji dataset (en/zh names + keywords), search and recents rendering. */
export const CATEGORIES = [
  { id: 'smileys', name: { en: 'Smileys & faces', zh: '表情与脸' } },
  { id: 'gestures', name: { en: 'Gestures & people', zh: '手势与人物' } },
  { id: 'hearts', name: { en: 'Hearts & love', zh: '爱心与情感' } },
  { id: 'animals', name: { en: 'Animals & nature', zh: '动物与自然' } },
  { id: 'food', name: { en: 'Food & drink', zh: '食物与饮品' } },
  { id: 'activity', name: { en: 'Activity', zh: '运动与活动' } },
  { id: 'travel', name: { en: 'Travel & places', zh: '旅行与地点' } },
  { id: 'objects', name: { en: 'Objects & tech', zh: '物品与科技' } },
  { id: 'work', name: { en: 'Work & study', zh: '办公与学习' } },
  { id: 'symbols', name: { en: 'Symbols & marks', zh: '符号与标记' } },
]

const ROWS = [
  ['smileys', '😀', 'grinning face', '咧嘴笑', 'smile happy face 笑 开心 高兴'],
  ['smileys', '😄', 'grinning face with smiling eyes', '眯眼笑', 'happy laugh smile 笑 庆祝'],
  ['smileys', '😁', 'beaming face', '露齿笑', 'grin happy teeth 笑 得意'],
  ['smileys', '😂', 'face with tears of joy', '笑哭', 'lol funny laugh cry 笑死 哈哈'],
  ['smileys', '🤣', 'rolling on the floor laughing', '笑翻滚', 'rofl lol funny 笑死 爆笑'],
  ['smileys', '🙂', 'slightly smiling face', '微笑', 'smile okay 微笑 还好'],
  ['smileys', '😉', 'winking face', '眨眼', 'wink joke 眨眼 调皮'],
  ['smileys', '😊', 'smiling face with smiling eyes', '害羞笑', 'blush happy smile 开心 温暖'],
  ['smileys', '😍', 'heart eyes', '花痴', 'love crush wow 喜欢 心动'],
  ['smileys', '😘', 'face blowing a kiss', '飞吻', 'kiss love 亲亲 爱你'],
  ['smileys', '😎', 'smiling face with sunglasses', '墨镜酷', 'cool sunglasses 酷 淡定'],
  ['smileys', '🤔', 'thinking face', '思考', 'think hmm 思考 疑问'],
  ['smileys', '😅', 'sweat smile', '汗笑', 'phew awkward 汗 尴尬'],
  ['smileys', '😭', 'loudly crying face', '大哭', 'cry sad tear 哭 难过'],
  ['smileys', '😢', 'crying face', '流泪', 'sad tear 难过 泪'],
  ['smileys', '😡', 'pouting face', '生气', 'angry mad 愤怒 生气'],
  ['smileys', '🥳', 'partying face', '派对脸', 'party celebrate 庆祝 派对'],
  ['smileys', '🤯', 'exploding head', '脑洞爆炸', 'mind blown shock 震惊 爆脑'],
  ['smileys', '😴', 'sleeping face', '睡觉', 'sleep tired zzz 睡 困'],
  ['smileys', '🤝', 'handshake', '握手', 'deal agree partner 合作 成交 握手'],
  ['smileys', '🙏', 'folded hands', '双手合十', 'thanks please pray 感谢 拜托 祈祷'],
  ['gestures', '👍', 'thumbs up', '点赞', 'good ok like yes 赞 好的 可以'],
  ['gestures', '👎', 'thumbs down', '点踩', 'bad no dislike 踩 不行'],
  ['gestures', '👌', 'OK hand', 'OK 手势', 'ok perfect good 没问题'],
  ['gestures', '👏', 'clapping hands', '鼓掌', 'clap bravo 鼓掌 厉害'],
  ['gestures', '🙌', 'raising hands', '举手欢呼', 'hooray yay 欢呼 万岁'],
  ['gestures', '✌️', 'victory hand', '胜利手势', 'peace victory 胜利 耶'],
  ['gestures', '🤞', 'crossed fingers', '交叉手指', 'luck hope 好运 希望'],
  ['gestures', '💪', 'flexed biceps', '加油肌肉', 'strong fight 加油 力量 努力'],
  ['gestures', '👀', 'eyes', '眼睛', 'look see watch 看 关注 围观'],
  ['gestures', '👋', 'waving hand', '挥手', 'hi hello bye 你好 再见'],
  ['gestures', '🙇', 'bowing person', '鞠躬', 'sorry thanks bow 抱歉 感谢'],
  ['hearts', '❤️', 'red heart', '红心', 'love heart 爱 喜欢'],
  ['hearts', '🧡', 'orange heart', '橙色心', 'heart warm 温暖'],
  ['hearts', '💛', 'yellow heart', '黄色心', 'heart friend 友情'],
  ['hearts', '💚', 'green heart', '绿色心', 'heart nature 健康'],
  ['hearts', '💙', 'blue heart', '蓝色心', 'heart trust 信任'],
  ['hearts', '💜', 'purple heart', '紫色心', 'heart care 关怀'],
  ['hearts', '💔', 'broken heart', '心碎', 'sad breakup 心碎 难过'],
  ['hearts', '💕', 'two hearts', '两颗心', 'love couple 恩爱'],
  ['hearts', '💯', 'hundred points', '满分', '100 perfect 满分 一百分'],
  ['animals', '🐶', 'dog face', '小狗', 'dog pet 狗 汪'],
  ['animals', '🐱', 'cat face', '小猫', 'cat pet 猫 喵'],
  ['animals', '🐷', 'pig face', '小猪', 'pig 猪'],
  ['animals', '🐸', 'frog', '青蛙', 'frog 青蛙'],
  ['animals', '🐯', 'tiger face', '老虎', 'tiger 虎'],
  ['animals', '🦁', 'lion', '狮子', 'lion king 狮 王者'],
  ['animals', '🐼', 'panda', '熊猫', 'panda 熊猫'],
  ['animals', '🦊', 'fox', '狐狸', 'fox 狐狸'],
  ['animals', '🐔', 'chicken', '鸡', 'chicken 鸡'],
  ['animals', '🦄', 'unicorn', '独角兽', 'unicorn 独角兽 梦幻'],
  ['animals', '🌸', 'cherry blossom', '樱花', 'flower sakura 花 春天'],
  ['animals', '🌱', 'seedling', '嫩芽', 'sprout plant 新芽 成长'],
  ['animals', '🌿', 'herb', '本草', 'herb leaf 草药 养生'],
  ['animals', '🌞', 'sun with face', '太阳', 'sun sunny 晴 阳光'],
  ['animals', '🌙', 'crescent moon', '月亮', 'moon night 月亮 晚安'],
  ['animals', '⭐', 'star', '星星', 'star 星 收藏'],
  ['animals', '🔥', 'fire', '火', 'fire hot popular 热门 火'],
  ['animals', '💧', 'droplet', '水滴', 'water drop 水'],
  ['food', '🍵', 'tea', '茶', 'tea drink 茶 喝茶 养生'],
  ['food', '☕', 'coffee', '咖啡', 'coffee drink 咖啡 提神'],
  ['food', '🍜', 'steaming bowl', '面条', 'noodle soup 面 拉面'],
  ['food', '🍚', 'cooked rice', '米饭', 'rice 饭'],
  ['food', '🍲', 'pot of food', '火锅', 'hotpot stew 火锅 汤'],
  ['food', '🥗', 'green salad', '沙拉', 'salad healthy 沙拉 轻食'],
  ['food', '🍎', 'red apple', '苹果', 'apple fruit 苹果 水果'],
  ['food', '🍊', 'tangerine', '橘子', 'orange fruit 橘子'],
  ['food', '🍋', 'lemon', '柠檬', 'lemon 柠檬 酸'],
  ['food', '🍉', 'watermelon', '西瓜', 'watermelon 西瓜 夏天'],
  ['food', '🍇', 'grapes', '葡萄', 'grapes 葡萄'],
  ['food', '🍺', 'beer mug', '啤酒', 'beer drink 啤酒 干杯'],
  ['food', '🥂', 'clinking glasses', '碰杯', 'cheers toast 干杯 庆祝'],
  ['food', '🎂', 'birthday cake', '生日蛋糕', 'cake birthday 生日 蛋糕'],
  ['activity', '✅', 'check mark button', '完成对勾', 'done ok check 完成 通过 对'],
  ['activity', '❌', 'cross mark', '叉号', 'no wrong error 错误 不 失败'],
  ['activity', '⚡', 'high voltage', '闪电', 'fast power flash 快 能量'],
  ['activity', '🎯', 'direct hit', '命中靶心', 'target goal 目标 精准'],
  ['activity', '🏆', 'trophy', '奖杯', 'win champion 冠军 第一'],
  ['activity', '🥇', 'gold medal', '金牌', 'gold first 金牌 冠军'],
  ['activity', '🎉', 'party popper', '礼花', 'celebrate party 庆祝 发布'],
  ['activity', '🎊', 'confetti ball', '彩球', 'celebrate 恭喜'],
  ['activity', '🎁', 'wrapped gift', '礼物', 'gift present 礼物 福利'],
  ['activity', '🏃', 'person running', '跑步', 'run fast 跑 冲'],
  ['activity', '🧘', 'person in lotus position', '打坐', 'meditate yoga zen 冥想 瑜伽 禅'],
  ['activity', '⚽', 'soccer ball', '足球', 'football soccer 足球'],
  ['activity', '🏀', 'basketball', '篮球', 'basketball 篮球'],
  ['activity', '🚀', 'rocket', '火箭', 'launch ship fast 发射 上架 起飞'],
  ['travel', '🏠', 'house', '家', 'home house 家 首页'],
  ['travel', '🏢', 'office building', '办公楼', 'office company 公司 办公'],
  ['travel', '🏥', 'hospital', '医院', 'hospital 医院 健康'],
  ['travel', '✈️', 'airplane', '飞机', 'plane flight travel 飞机 出行'],
  ['travel', '🚗', 'car', '汽车', 'car drive 车 开车'],
  ['travel', '🚄', 'high-speed train', '高铁', 'train fast 高铁 火车'],
  ['travel', '🗺️', 'world map', '地图', 'map travel 地图 路线'],
  ['travel', '🌍', 'globe europe africa', '地球', 'world globe earth 世界 全球'],
  ['travel', '🏞️', 'national park', '风景区', 'nature park 风景 山水'],
  ['travel', '🏯', 'japanese castle', '古建筑', 'castle temple 古建 寺庙'],
  ['objects', '📱', 'mobile phone', '手机', 'phone mobile 手机'],
  ['objects', '💻', 'laptop', '笔记本电脑', 'laptop computer 电脑 工作'],
  ['objects', '🖥️', 'desktop computer', '台式电脑', 'desktop monitor 显示器'],
  ['objects', '⌨️', 'keyboard', '键盘', 'keyboard 键盘 输入'],
  ['objects', '🖱️', 'mouse', '鼠标', 'mouse click 鼠标'],
  ['objects', '🖨️', 'printer', '打印机', 'printer print 打印'],
  ['objects', '💾', 'floppy disk', '软盘', 'save disk 保存'],
  ['objects', '📷', 'camera', '相机', 'camera photo 拍照'],
  ['objects', '🎥', 'movie camera', '摄像机', 'video film 视频 拍摄'],
  ['objects', '🎬', 'clapper board', '场记板', 'action movie 开拍 电影'],
  ['objects', '💡', 'light bulb', '灯泡', 'idea light 灵感 想法'],
  ['objects', '🔑', 'key', '钥匙', 'key access 钥匙 密钥'],
  ['objects', '🔒', 'locked', '锁', 'lock secure 安全 锁定'],
  ['objects', '🧰', 'toolbox', '工具箱', 'tools 工具 插件'],
  ['objects', '🚢', 'ship', '船', 'ship 船 发货'],
  ['work', '📝', 'memo', '备忘录', 'note write memo 笔记 记录 写'],
  ['work', '📄', 'page facing up', '文档', 'document page 文档 文件'],
  ['work', '📊', 'bar chart', '柱状图', 'chart data 图表 数据'],
  ['work', '📈', 'chart increasing', '上升图表', 'growth up 增长 趋势'],
  ['work', '📉', 'chart decreasing', '下降图表', 'down loss 下降'],
  ['work', '📅', 'calendar', '日历', 'calendar date 日历 日期'],
  ['work', '📌', 'pushpin', '图钉', 'pin fixed 置顶 重点'],
  ['work', '📎', 'paperclip', '回形针', 'attach clip 附件'],
  ['work', '📁', 'file folder', '文件夹', 'folder file 文件夹'],
  ['work', '📚', 'books', '书堆', 'books study 读书 学习'],
  ['work', '🔍', 'magnifying glass tilted left', '放大镜', 'search find 搜索 查找'],
  ['work', '🛠️', 'hammer and wrench', '工具扳手', 'tools fix build 工具 修复'],
  ['work', '🧪', 'test tube', '试管', 'test lab 测试 实验'],
  ['work', '📣', 'megaphone', '喇叭', 'announce promote 宣传 推广'],
  ['work', '📬', 'open mailbox', '邮箱', 'mail inbox 邮件 收件'],
  ['symbols', '⚠️', 'warning', '警告', 'warn caution 注意 警告'],
  ['symbols', '❓', 'red question mark', '问号', 'question 问 疑问'],
  ['symbols', '❗', 'red exclamation mark', '感叹号', 'important 重要 注意'],
  ['symbols', '💤', 'zzz', '呼噜', 'sleep 睡觉'],
  ['symbols', '🔔', 'bell', '铃铛', 'notify bell 提醒 通知'],
  ['symbols', '🔗', 'link', '链接', 'link url 链接'],
  ['symbols', '➡️', 'right arrow', '右箭头', 'next right 下一步'],
  ['symbols', '⬅️', 'left arrow', '左箭头', 'back left 返回'],
  ['symbols', '🔄', 'counterclockwise arrows', '刷新', 'refresh sync 刷新 同步'],
  ['symbols', '🆕', 'NEW button', '新', 'new 新 新品'],
  ['symbols', '🆓', 'FREE button', '免费', 'free 免费'],
  ['symbols', '🆙', 'UP! button', '升级', 'up upgrade 升级'],
  ['symbols', '♻️', 'recycling symbol', '循环', 'recycle 循环 环保'],
  ['symbols', '🔴', 'red circle', '红点', 'red dot 红 圆形'],
  ['symbols', '🟢', 'green circle', '绿点', 'green dot 绿 在线'],
  ['symbols', '⚪', 'white circle', '白点', 'white circle 白 空心'],
]

export const EMOJIS = ROWS.map(([category, char, name, zh, keywords]) => ({
  category,
  char,
  name,
  zh,
  keywords: `${keywords} ${name} ${zh}`.toLowerCase().split(/\s+/).filter(Boolean),
}))

export const RECENT_LIMIT = 20

export function findEmoji(query) {
  const q = String(query ?? '').trim()
  if (!q) return null
  const lower = q.toLowerCase()
  return (
    EMOJIS.find((e) => e.char === q) ??
    EMOJIS.find((e) => e.name === lower || e.zh === q) ??
    EMOJIS.find((e) => e.name.toLowerCase() === lower) ??
    null
  )
}

export function searchEmojis(query, options = {}) {
  const q = String(query ?? '').trim().toLowerCase()
  const category = String(options.category ?? '').trim().toLowerCase()
  const limit = Math.max(1, Math.min(60, Number(options.limit ?? 15)))
  const tokens = q.split(/\s+/).filter(Boolean)
  const scored = []
  for (const e of EMOJIS) {
    if (category && e.category !== category) continue
    if (!tokens.length) {
      scored.push({ emoji: e, score: 0 })
      continue
    }
    let score = 0
    for (const t of tokens) {
      if (e.char === t) score += 100
      else if (e.name.toLowerCase().includes(t)) score += e.name.toLowerCase() === t ? 30 : 12
      else if (e.zh.includes(t)) score += 12
      else if (e.keywords.some((k) => k.includes(t))) score += 5
      else {
        score = -1
        break
      }
    }
    if (score > 0) scored.push({ emoji: e, score })
  }
  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, limit).map((s) => s.emoji)
}

export function renderEmojiList(items, title = 'Emoji') {
  if (!items.length) return `No emoji found for "${title}". Try a shorter keyword (e.g. "smile", "火", "工作", "ok").`
  return items.map((e) => `${e.char}  ${e.name} · ${e.zh}  [${e.category}]`).join('\n')
}

export function renderCategories() {
  return CATEGORIES.map((c) => `- ${c.id} — ${c.name.en} / ${c.name.zh} (${EMOJIS.filter((e) => e.category === c.id).length})`).join('\n')
}

export function pushRecent(recents, char) {
  const list = Array.isArray(recents) ? recents.filter((c) => c !== char) : []
  list.unshift(char)
  return list.slice(0, RECENT_LIMIT)
}

export function recentsToEmojis(recents) {
  return (Array.isArray(recents) ? recents : []).map((c) => findEmoji(c)).filter(Boolean)
}