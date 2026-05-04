export interface Step {
  letter: string;
  latin: string;
  name: string;
  subtitle: string;
  core: string;
  goals: string[];
  dialogues: string[];
  color: string;
  weishi: {
    wisdom: string;
    consciousness: string;
    description: string;
  };
}

export const steps: Step[] = [
  {
    letter: "P",
    latin: "Perspicio",
    name: "观察",
    subtitle: "中立看见，如实觉察",
    core: "不带评判、不卷入故事、不贴标签",
    goals: [
      "切断故事与情绪纠缠",
      "建立「我≠情绪」的观察者视角",
      "只觉察：情绪、身体感觉、能量状态"
    ],
    dialogues: [
      "此刻你心里升起的最真实感受是什么？",
      "身体哪个位置最明显？紧绷、堵、沉、痛、慌？",
      "我们不评判、不追究原因，只是看着它。",
      "你是觉察者，不是这股感受。"
    ],
    color: "#38BDF8",
    weishi: {
      wisdom: "妙观察智",
      consciousness: "转第六意识",
      description: "善观诸法自相、共相，照见一切分别而无染"
    }
  },
  {
    letter: "R",
    latin: "Praesens",
    name: "临在",
    subtitle: "全然允许，安全同在",
    core: "安住当下，允许一切如其所是",
    goals: [
      "放下对抗、逃避、压抑",
      "建立安全空间，让被压住的情绪自然上浮",
      "恢复能量自然流动"
    ],
    dialogues: [
      "它可以在这里，不用赶它走。",
      "无论多不舒服，都是安全的。",
      "我们只是陪着它，不做任何干预。",
      "允许害怕，允许慌，允许难受。"
    ],
    color: "#818CF8",
    weishi: {
      wisdom: "平等性智",
      consciousness: "转第七末那识",
      description: "观一切众生平等，无分别无高下"
    }
  },
  {
    letter: "O",
    latin: "Obiicio",
    name: "调焦",
    subtitle: "锁定单点，深入核心",
    core: "从混乱中锁定最强烈的那一个感受",
    goals: [
      "聚焦最强、最痛、最堵的单点",
      "卡住时，先聚焦「想改变、想搞定」的欲望",
      "顺序：表层情绪 → 深层需求 → 底层恐惧"
    ],
    dialogues: [
      "哪一个感觉最强烈、最难受？",
      "只专注这一个点，其他全部放下。",
      "若模糊、卡住，就先看：你是不是想改变它？"
    ],
    color: "#A78BFA",
    weishi: {
      wisdom: "大圆镜智",
      consciousness: "转第八阿赖耶识",
      description: "能照一切事理而无分别，如大圆镜现万象"
    }
  },
  {
    letter: "F",
    latin: "Frango",
    name: "解构",
    subtitle: "看见真相，穿透幻象",
    core: "拆解情绪底层，不再被表象迷惑",
    goals: [
      "三层解构：想要被认同 → 想要控制 → 害怕消失",
      "洞见真相：你抗拒的不是事情，是恐惧",
      "生存恐惧只是一股能量，不是真实威胁"
    ],
    dialogues: [
      "这背后是想要被认同、被看见、被肯定吗？",
      "还是想要控制结果、控制感受、控制别人？",
      "再往下，是不是害怕不安全、害怕失去、害怕消失？",
      "你真正想要的，是安全，对吗？",
      "让你痛苦的不是事，是心里那股怕。"
    ],
    color: "#C084FC",
    weishi: {
      wisdom: "妙观察智·深观",
      consciousness: "深入第六意识",
      description: "以妙观察智深入照见五蕴如幻、万法皆空"
    }
  },
  {
    letter: "O",
    latin: "Optimo",
    name: "重塑",
    subtitle: "替换模式，回归自然",
    core: "把旧模式彻底换掉",
    goals: [
      "旧模式：压抑 → 对抗 → 爆发 → 内耗",
      "新模式：看见 → 允许 → 放手 → 自然流动",
      "你不用努力消除情绪，只要停止紧抓"
    ],
    dialogues: [
      "你不用做什么，看见就够了。",
      "不抓、不推、不斗，它自然会走。",
      "感受只是能量，不是你，也不会伤害你。",
      "放手，不是放弃，是回归自然。"
    ],
    color: "#F0ABFC",
    weishi: {
      wisdom: "平等性智·转化",
      consciousness: "转化第七末那识",
      description: "以平等心替换执着模式，平等即转化"
    }
  },
  {
    letter: "U",
    latin: "Universo",
    name: "辩证",
    subtitle: "接纳一切，整合统一",
    core: "允许反复、允许卡住、允许不想放",
    goals: [
      "情绪反复 = 清理更深层",
      "不想放 = 也可以被允许",
      "没有失败，只有过程"
    ],
    dialogues: [
      "再出现很正常，不是退步。",
      "不想放开也可以，允许这个「不想放」。",
      "真正自由：不是没情绪，而是不被情绪带走。",
      "你是永恒的存在，不会被任何感受消灭。"
    ],
    color: "#F472B6",
    weishi: {
      wisdom: "法界体性智",
      consciousness: "四智圆明",
      description: "统合四智，圆融无碍，通达一切法性"
    }
  },
  {
    letter: "N",
    latin: "Necesse",
    name: "行动",
    subtitle: "日常落地，即时清理",
    core: "把八步法变成生活本能",
    goals: [
      "生活极简三问：我现在什么感觉？",
      "它是想要认同、控制，还是恐惧？",
      "我允许它离开"
    ],
    dialogues: [
      "情绪一冒头，立刻用八步法。",
      "不用等爆发，当下就能松。",
      "随时随地、不动声色就能清理。",
      "先释放，再说话；先平静，再做事。"
    ],
    color: "#FB7185",
    weishi: {
      wisdom: "成所作智",
      consciousness: "转前五识",
      description: "成就众生一切事业，妙用于日常生活"
    }
  },
  {
    letter: "D",
    latin: "Dirigo",
    name: "深化",
    subtitle: "锚定本真，永久自由",
    core: "从情绪释放，升维生命觉醒",
    goals: [
      "你不是身体、不是情绪、不是角色、不是故事",
      "你是宁静、无限、不被扰动的本真存在",
      "当深层恐惧被彻底释放：心智自动安静 → 内在归于平静"
    ],
    dialogues: [
      "锚定这份平静，带它进生活。",
      "你是观察者，不是被影响者。",
      "你本自圆满，本自自由，本自平安。",
      "无论外境如何，你永远安稳。"
    ],
    color: "#D4AF37",
    weishi: {
      wisdom: "成所作智·究竟",
      consciousness: "前五识究竟清净",
      description: "从妙用升华为究竟觉醒，本自圆满"
    }
  }
];

export interface Principle {
  title: string;
  content: string;
  highlight: string;
}

export const principles: Principle[] = [
  {
    title: "痛苦本源",
    content: "所有痛苦、紧绷、内耗、恐惧，底层都是对消失、失控、终结的深层生存恐惧，被长期压抑，并被误认为真实危险。",
    highlight: "生存恐惧"
  },
  {
    title: "释放本质",
    content: "不分析、不对抗、不发泄、不改变。只要允许感受自然浮现、自然离开，它就会自动消散。",
    highlight: "自然消散"
  },
  {
    title: "三层驱动",
    content: "想要被认同 → 想要控制 → 想要安全生存。一切情绪，都源于这三大内在需求；一切需求，都归于底层恐惧。",
    highlight: "三层驱动"
  },
  {
    title: "终极目标",
    content: "释放深层恐惧 → 心智安静 → 回归本真存在 → 进入不被任何外境扰动的全然自由。",
    highlight: "全然自由"
  }
];

export const rules = [
  "只处理感受，不解决事件",
  "不分析故事，不挖童年创伤",
  "不强迫、不催促、不追求完美",
  "不把感受当危险，不强化恐惧",
  "释放 = 自然消散，绝不是发泄",
  "教练只陪伴、引导、中立，不拯救",
  "目标不是治标，是回归本真、彻底自由"
];

export const quotes = [
  "感受不会伤害你，抗拒才会。",
  "恐惧只是能量，不是真实危险。",
  "停止压抑，感受会自己流走。",
  "越允许，越自由；越放手，越平安。",
  "你本是无限存在，从未受限。"
];

export interface WeishiMapping {
  wisdom: string;
  sanskrit: string;
  consciousness: string;
  number: string;
  description: string;
  steps: string[];
}

export const weishiMappings: WeishiMapping[] = [
  {
    wisdom: "大圆镜智",
    sanskrit: "ādarśa-jñāna",
    consciousness: "转第八阿赖耶识",
    number: "八识",
    description: "如大圆镜，能照一切事理而无分别。万象现前，朗然映现，不染不着。",
    steps: ["调焦"]
  },
  {
    wisdom: "平等性智",
    sanskrit: "samatā-jñāna",
    consciousness: "转第七末那识",
    number: "七识",
    description: "观一切众生平等，无我人众生寿者之相。分别心息，平等心现。",
    steps: ["临在", "重塑"]
  },
  {
    wisdom: "妙观察智",
    sanskrit: "pratyavekṣaṇa-jñāna",
    consciousness: "转第六意识",
    number: "六识",
    description: "善观诸法自相、共相，照见一切分别而无染。妙观察而不执着。",
    steps: ["观察", "解构"]
  },
  {
    wisdom: "成所作智",
    sanskrit: "kṛtyānuṣṭhāna-jñāna",
    consciousness: "转前五识",
    number: "前五识",
    description: "成就众生一切事业。从清净见地出发，妙用无边，利乐有情。",
    steps: ["行动", "深化"]
  },
  {
    wisdom: "法界体性智",
    sanskrit: "dharmadhātu-jñāna",
    consciousness: "四智圆明",
    number: "第九识（庵摩罗识）",
    description: "统合四智，圆融无碍。通达一切法性，证入法界本体。",
    steps: ["辩证"]
  }
];
