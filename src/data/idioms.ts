// 成语填空数据
export const fillBlankIdioms = [
  {
    id: '1',
    idiom: '守株待兔',
    maskedIdiom: '守_待兔',
    hint: '比喻死守狭隘经验，不知变通，或抱着侥幸心理妄想不劳而获。',
    options: ['株', '猪', '诸', '珠'],
    answer: '株'
  },
  {
    id: '2',
    idiom: '画蛇添足',
    maskedIdiom: '画蛇_足',
    hint: '比喻做了多余的事，非但无益，反而不合适。',
    options: ['填', '添', '天', '田'],
    answer: '添'
  },
  {
    id: '3',
    idiom: '井底之蛙',
    maskedIdiom: '井底_蛙',
    hint: '比喻见识短浅的人。',
    options: ['知', '之', '芝', '支'],
    answer: '之'
  },
  {
    id: '4',
    idiom: '掩耳盗铃',
    maskedIdiom: '掩_盗铃',
    hint: '比喻自己欺骗自己，明明掩盖不住的事情偏要想法子掩盖。',
    options: ['耳', '尔', '而', '二'],
    answer: '耳'
  },
  {
    id: '5',
    idiom: '刻舟求剑',
    maskedIdiom: '刻_求剑',
    hint: '比喻拘泥成例，不知道跟着情势的变化而改变看法或办法。',
    options: ['州', '舟', '周', '洲'],
    answer: '舟'
  }
];

// 图片猜成语数据
export const imageIdioms = [
  {
    id: '1',
    idiom: '一举两得',
    hint: '做一件事得到两方面的好处。',
    imageUrl: '/src/assets/idiom-images/yijuliangde.png',
    options: ['一', '举', '两', '得', '三', '四', '五', '六']
  },
  {
    id: '2',
    idiom: '三心二意',
    hint: '又想这样又想那样，犹豫不定。常指不安心，不专一。',
    imageUrl: '/src/assets/idiom-images/sanxiner yi.png',
    options: ['三', '心', '二', '意', '一', '四', '五', '六']
  },
  {
    id: '3',
    idiom: '四通八达',
    hint: '四面八方都有路可通。形容交通极便利。也形容通向各方。',
    imageUrl: '/src/assets/idiom-images/sitongbada.png',
    options: ['四', '通', '八', '达', '一', '二', '三', '五']
  },
  {
    id: '4',
    idiom: '五光十色',
    hint: '形容色彩鲜艳，花样繁多。',
    imageUrl: '/src/assets/idiom-images/wuguanshise.png',
    options: ['五', '光', '十', '色', '一', '二', '三', '四']
  },
  {
    id: '5',
    idiom: '六神无主',
    hint: '形容惊慌着急，没了主意，不知如何才好。',
    imageUrl: '/src/assets/idiom-images/liushenwuzhu.png',
    options: ['六', '神', '无', '主', '一', '二', '三', '四']
  }
];

// 游戏设置默认值
export const defaultGameSettings = {
  difficulty: 'easy' as const,
  timeLimit: 30,
  soundEnabled: true
};
