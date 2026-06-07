/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Participant, PosterSection, ActivityLog } from './types';

export const INITIAL_MY_PROFILE: Participant = {
  id: 'me',
  name: '李思丝',
  role: '青年设计师',
  avatarInitials: '思',
  avatarGradient: 'from-violet-500 to-indigo-600',
  institution: '体验设计实验室',
  position: '资深交互专家',
  city: '上海',
  designDirections: ['服务设计', '交互设计', '体验设计'],
  interestTags: ['智能健康', '行为干预', '社会创新', '数字化转型'],
  goals: ['同方向交流', '项目合作', '探讨会后共见'],
  sessionInterest: '下午的智能代入与数字健康交互工作坊',
  aiMatchReason: '这是您本身的镜像原点',
  resonanceScore: 100,
  greetingBreakTopic: '任何能让我们共振的话题',
  connectionStatus: 'connected',
  exchangeContact: '微信号: siri_ux_design',
};

export const INITIAL_PARTICIPANTS: Participant[] = [
  {
    id: 'user_chen',
    name: '陈翰林 博士',
    role: '研究者/学者',
    avatarInitials: '陈',
    avatarGradient: 'from-sky-400 to-purple-600',
    institution: '清华大学美术学院',
    position: '副教授 / 博士生导师',
    city: '北京',
    designDirections: ['用户研究', '交互设计', '设计理论'],
    interestTags: ['智能健康', '实体交互', '认知负荷', '老年康养设计'],
    goals: ['同方向交流', '学术探讨', '招募研究伙伴'],
    sessionInterest: '脑机接口与情绪镜像反馈沙龙',
    aiMatchReason: '你们都关注「服务设计」与「智能健康」，适合探讨情绪反馈在大健康产品中的服务触点。其关于情绪镜像的研究可为您的行为干预项目补充坚实的理论支撑。',
    resonanceScore: 96,
    greetingBreakTopic: '你们都在密切关注 “触觉镜面反馈在大健康领域的应用”，下午分论坛结束后可以在2层学术沙龙区见个面。',
    connectionStatus: 'none',
    exchangeContact: '微信号: Dr_ChenHanlin',
  },
  {
    id: 'user_lin',
    name: '林茜',
    role: '设计学生',
    avatarInitials: '林',
    avatarGradient: 'from-emerald-400 to-sky-500',
    institution: '江南大学设计学院',
    position: '社会创新方向硕士生',
    city: '无锡',
    designDirections: ['服务设计', '体验设计'],
    interestTags: ['行为干预', '跨学科设计', '社区营造', '老龄化问题'],
    goals: ['同方向交流', '求职请教', '寻找导师'],
    sessionInterest: '社区健康微循环系统研讨会',
    aiMatchReason: '林茜的研究课题“老龄慢病人群日常行为干预服务研究”与您的“AI行为干预”项目完美匹配。她可为你拓展“社区级”研究的视角。',
    resonanceScore: 89,
    greetingBreakTopic: '林茜正在寻找“用设计触点实现低摩擦行为修正”的实践导师，不妨听听她面临的研究卡点，这有利于加深你们对服务设计的理解。',
    connectionStatus: 'none',
    exchangeContact: '邮箱: linxi_jnu@163.com',
  },
  {
    id: 'user_marcus',
    name: '王马克',
    role: '演讲嘉宾',
    avatarInitials: '王',
    avatarGradient: 'from-pink-500 to-violet-600',
    institution: '泛未来数字化智舱实验室',
    position: '资深智能座舱设计总监',
    city: '深圳',
    designDirections: ['交互设计', '体验设计'],
    interestTags: ['数字化转型', '车载交互', '大语言模型', '智能陪伴'],
    goals: ['分享见解', '寻找创新合作', '行业人脉拓展'],
    sessionInterest: '主论坛演讲：多模态感知与未来座舱的镜面投射心理学',
    aiMatchReason: '身为本次会议重磅分享嘉宾，王马克的多模态感知框架能极为开阔地为你拓宽“行为干预”的智能场景体验边界。',
    resonanceScore: 94,
    greetingBreakTopic: '探讨王马克演讲中提到的“车载心理镜面交互”，这可以启发你在可穿戴设备等垂直行为健康场景中寻找服务接触点。',
    connectionStatus: 'none',
    exchangeContact: '联系方式: marcus-wang-ux',
  },
  {
    id: 'user_zhou',
    name: '周美兰',
    role: '行业从业者',
    avatarInitials: '周',
    avatarGradient: 'from-amber-400 to-rose-600',
    institution: '智镜安康科技集团',
    position: '数字疗法事业部 · 产品负责人',
    city: '杭州',
    designDirections: ['服务设计', '体验设计', '体验管理'],
    interestTags: ['智能健康', '商业转化', '数字化转型', '数字疗法'],
    goals: ['项目合作', '人才寻找', '看趋势'],
    sessionInterest: '下午的智能设计与数字健康交互工作坊',
    aiMatchReason: '周美兰目前负责的数字疗法闭环验证正需要成熟的高阶交互设计师参与方案迭代。你们的目的和技术方向高度互补！',
    resonanceScore: 98,
    greetingBreakTopic: '你们不仅都预定了“下午的数字健康工作坊”，他们公司上周刚披露的诊后行为干预管线恰好面临用户依从性难题，正好适合你展示经验。',
    connectionStatus: 'pending', // Pre-set state so user can practice "accepting" or "viewing request"
    exchangeContact: '微信号: meilan_zhou_health',
  },
  {
    id: 'user_liu',
    name: '刘东晓',
    role: '参展商',
    avatarInitials: '刘',
    avatarGradient: 'from-violet-400 to-sky-600',
    institution: '深海触觉传感科技',
    position: '联合创始人暨硬件研发总监',
    city: '深圳',
    designDirections: ['交互设计', '工业设计'],
    interestTags: ['智能硬件', '传感器技术', '多感官具身智能', '智能健康'],
    goals: ['项目合作', '收集反馈', '寻找早期共创设计师'],
    sessionInterest: 'B3 展位：感应力学微动皮肤展示区',
    aiMatchReason: '刘东晓展出的柔性传感器 and 高频触觉材质是您构思数字皮肤干预必不可少的底层组件。将前沿硬件能力注入服务逻辑将产生非凡结果。',
    resonanceScore: 85,
    greetingBreakTopic: '可以去他的展台体验最新一代的压电膜交互，询问他“高弹性生物材料在可穿戴设备下的舒适反馈频率数据”。',
    connectionStatus: 'none',
    exchangeContact: '手机: 187****9812',
  },
  {
    id: 'user_zhao',
    name: '赵嘉年',
    role: '青年设计师',
    avatarInitials: '赵',
    avatarGradient: 'from-teal-400 to-indigo-500',
    institution: '智能人机交互研究所',
    position: '高级交互研究员',
    city: '广州',
    designDirections: ['用户研究', '交互设计'],
    interestTags: ['大语言模型', '游戏疗法', '多模态感知', '行为干预'],
    goals: ['同方向交流', '联合研究', '技术资源置换'],
    sessionInterest: '游戏化机制在慢性病管理中的赋情研究',
    aiMatchReason: '赵嘉年擅长游戏化机制设计用于患者自我管理，与您对用户深层心智的行为研究非常契合，能产生“行为设计 + 激励游戏”的完美结合。',
    resonanceScore: 92,
    greetingBreakTopic: '讨论如何将行为干预的负反馈周期利用游戏关卡进行缓冲，这刚好能互补你们各自现阶段的业务痛点。',
    connectionStatus: 'none',
    exchangeContact: '微信号: jianian_zhao_lab',
  }
];

export const MOCK_AGENDA_SECTIONS: PosterSection[] = [
  {
    id: 'agenda_01',
    title: '主论坛演讲：多模态感知与未来座舱的镜面投射心理学',
    speaker: '王马克 (智能座舱总监)',
    time: '09:30 - 11:00',
    venue: '大会堂 · 极光厅',
    hotScore: 98,
  },
  {
    id: 'agenda_02',
    title: '社区健康微循环系统研讨会及服务设计实践',
    speaker: '辛华教授 (中央美术学院)',
    time: '11:15 - 12:30',
    venue: '2层 · 学术沙龙区',
    hotScore: 84,
  },
  {
    id: 'agenda_03',
    title: '下午的智能创作与数字健康交互工作坊',
    speaker: '智镜安康共创团 / 体验设计实验室',
    time: '14:00 - 17:00',
    venue: '创意中心 · 镜象工坊',
    hotScore: 92,
  },
  {
    id: 'agenda_04',
    title: '脑机接口与情绪镜像反馈沙龙：前沿学者碰头会',
    speaker: '陈翰林 博士 / 董天教授',
    time: '17:15 - 18:30',
    venue: '3层 · 脑神经前沿沙龙',
    hotScore: 89,
  }
];

export const MOCK_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'log_1',
    timestamp: '10分钟前',
    message: '学者【陈翰林 博士】与您完成了系统性共振识别！已被AI映照到您的首页推荐。',
    type: 'explore_match'
  },
  {
    id: 'log_2',
    timestamp: '25分钟前',
    message: '【周美兰】（智镜安康科技集团）主动向您发起了连接，对方留言：“思丝你好，看到你们项目有丰富的行为干预落地，希望能沟通合作。”',
    type: 'connect_request'
  },
  {
    id: 'log_3',
    timestamp: '1小时前',
    message: '学生【林茜】进入了“数字健康交互工作坊”议题，与您和另外4名参会者触发了“同场同频连接网络”。',
    type: 'join_cohort'
  },
  {
    id: 'log_4',
    timestamp: '2小时前',
    message: '现场【A区咖啡角】和【镜面艺术装置】已设立为线下同频互动对接区，有超过 45 对连接通过本应用在此碰头。',
    type: 'explore_match'
  }
];

export const MOCK_HEATMAP_AREAS: any[] = [
  {
    id: 'area_01',
    name: '极光大讲堂 (主会场)',
    location: '1层大会堂',
    densityIndex: 93,
    liveCount: 280,
    capacity: 300,
    status: 'Peak',
    recentPulseTime: '刚刚',
    description: '当前正在进行王马克关于智能座舱镜面投射心理学的特邀分享，几乎座无虚席。'
  },
  {
    id: 'area_02',
    name: '创意中心镜象工坊',
    location: '创意大楼 302',
    densityIndex: 96,
    liveCount: 48,
    capacity: 50,
    status: 'Peak',
    recentPulseTime: '刚刚',
    description: '下午智能创作与数字健康交互工作坊的共创热浪滚滚，代表们正在使用智能工具快速产出方案原型。'
  },
  {
    id: 'area_03',
    name: 'B3 艺术设计展区',
    location: '2层环廊与展厅',
    densityIndex: 56,
    liveCount: 142,
    capacity: 250,
    status: 'Active',
    recentPulseTime: '3分钟前',
    description: '汇聚了《触觉皮肤》《脑电沙漏》等三款极具前沿思考的体验设计装置，参会者正在络绎不绝地体验和扫码探讨。'
  },
  {
    id: 'area_04',
    name: '中央 F2 茶歇区',
    location: '2层环廊 A休息角',
    densityIndex: 23,
    liveCount: 35,
    capacity: 150,
    status: 'Cooldown',
    recentPulseTime: '5分钟前',
    description: '当前由于主讲进行，公共茶歇区环境清静，极适合使用 WEIcoME 名片达成双向对称邀请的合伙人们安享破冰。'
  },
  {
    id: 'area_05',
    name: '脑神经前沿沙龙区',
    location: '3层北翼 VIP小厅',
    densityIndex: 45,
    liveCount: 36,
    capacity: 80,
    status: 'Active',
    recentPulseTime: '1分钟前',
    description: '关于情绪反馈的研究组、清华美院等核心团队正在进行学术闭门谈话，气场融洽。'
  }
];

export const MOCK_FORUM_POSTS: any[] = [
  {
    id: 'post_01',
    authorName: '设计师李思丝 (我)',
    authorGradient: 'from-violet-500 to-indigo-600',
    content: '非常赞同下午工作坊中老师说的“从行为干预出发，最有效的心智摩擦在日常高频小举措中得到中和”。大健康依从性确实不是靠突击大任务完成的。',
    category: 'viewpoint',
    likes: 8,
    repliesList: [
      { id: 'rep_01', authorName: '陈翰林 博士', content: '完全正确，微习惯成自然，设计需要搭建无阻碍的物理和情绪缓冲垫。', timestamp: '10分钟前' }
    ],
    timestamp: '15分钟前'
  },
  {
    id: 'post_02',
    authorName: '学术圈主策划',
    authorGradient: 'from-red-400 to-amber-600',
    content: '【置顶探讨】围绕作品《触觉皮肤》和《社群呼吸镜》，您觉得具身微敏度材料在大健康物理交互中，是否能比纯视觉APP提供更好的长效情感连结？',
    category: 'question',
    likes: 24,
    isPinned: true,
    repliesList: [
      { id: 'rep_02', authorName: '刘东晓', content: '我们开发柔性振动薄膜时的反馈显示，手指在极弱却具备韵律反馈情况下面临的注意力消耗比看APP通知要低78%。', timestamp: '1小时前' },
      { id: 'rep_03', authorName: '林茜', content: '我非常认同刘老！老龄人群看屏幕容易累，物理沙砾或微颤的感受更深刻。', timestamp: '45分钟前' }
    ],
    timestamp: '2小时前'
  },
  {
    id: 'post_03',
    authorName: '匿名设计老兵',
    authorGradient: 'from-sky-400 to-indigo-500',
    content: '强烈安利一下主论坛提到的智能座舱的多模态投射部分！它不仅可以做娱乐，它天然地形成了人机之间的信任回路，也就是所谓的智能镜面关怀。',
    category: 'bullet',
    likes: 12,
    repliesList: [],
    timestamp: '30分钟前'
  },
  {
    id: 'post_04',
    authorName: '求知若渴的设计硕士',
    authorGradient: 'from-pink-400 to-orange-500',
    content: '作为设计专业学生，这次会议给我感触最深的是“从我到我们”理念。以往追求自我个性的设计，现在明白优秀的服务是将个体的温暖传递。',
    category: 'comment',
    likes: 5,
    repliesList: [],
    timestamp: '50分钟前'
  }
];

export const MOCK_EXHIBIT_ITEMS: any[] = [
  {
    id: 'exhibit_01',
    title: '《触觉皮肤：多维感知镜》',
    creator: '深海触觉传感科技 · 联合实验室',
    creatorProfile: '刘东晓（研发总监）领衔跨国硬核团队',
    concept: '利用柔性复合纤维高频电磁微颤，弥补视觉器官衰老带来的物理触感遗失。该前沿触点主要用于慢病用户在全方位的具身服务链中捕获亲密依从性。',
    description: '研究指出，老龄患者对数字APP的推送心生抵触。本交互设计探索如何通过织物边缘极其自然的规律律动，像老友轻拍双肩一样温和地提示其调整呼吸频率或心电微调，达到无声行为干预。',
    imageUrl: 'from-indigo-900 via-indigo-950 to-purple-950',
    likes: 38,
    bookmarks: 25,
    comments: [
      { id: 'c_01', author: '陈翰林 博士', content: '微动的摩擦系数调整了么？在微温和排汗情况下电性是否能稳定激发？', timestamp: '1小时前', isQuestion: true },
      { id: 'c_02', author: '刘东晓 (作者)', content: '陈老师专业！目前采用聚偏二氟乙烯纤维，在温度36度、微湿表面能依然稳定维持25Hz共振赫兹，可以当面体验看看。', timestamp: '45分钟前' },
      { id: 'c_03', author: '李思丝', content: '极有温度的设计。我正在构思的慢病行为干预刚好缺这样的物理材料！会后希望共创。', timestamp: '10分钟前' }
    ]
  },
  {
    id: 'exhibit_02',
    title: '《心流沙漏：脑电呼吸减压计》',
    creator: '辛华教授级项目组 · 学院交互中心',
    creatorProfile: '辛华教授及其两届社会创新方向硕士生',
    concept: '采集浅表脑波微电极，映射为物理漏沙的速度和小孔大小。实现个体心理心流指数的纯自然物理具身反馈。',
    description: '在无孔不入的过载通知时代，该设计提供一种“零光污染”的健康服务体验。当使用者平复心灵，舒缓深吸，重金属粉末流沙速率自动放缓，反之急刹流沙。该设计提供一种物理镜，折射个人的微观焦虑。',
    imageUrl: 'from-teal-900 via-emerald-950 to-slate-950',
    likes: 42,
    bookmarks: 18,
    comments: [
      { id: 'c_04', author: '林茜', content: '对这个漏沙的物理阻尼调节极其好奇，对老年用户安抚心理非常有触感。', timestamp: '2小时前' },
      { id: 'c_05', author: '匿名体验者', content: '现场试了一下，安静呼吸沙子几乎停住的那一刻非常疗愈！', timestamp: '1.5小时前' }
    ]
  },
  {
    id: 'exhibit_03',
    title: '《社群镜：我们的呼吸交响曲》',
    creator: '体验设计实验室',
    creatorProfile: '由4位活跃于一线的青年共创设计师组队',
    concept: '将多位体验者的呼吸曲线汇入同一个抽象池，当呼吸重合或频率对称时触发池底金光涟漪，昭示个体在群落中的同频。',
    description: '这是一次对“从我到我们”学术宗旨最具象的装置艺术诠释。我们极难在展会中和陌生人有深度关联。但当你与身旁的陌生人戴上微敏感测夹，发现大屏上两个乱跳的呼吸图通过调整竟然同步闪耀，那种彼此心照的会后连结度会极其惊人。',
    imageUrl: 'from-rose-900 via-pink-950 to-purple-955',
    likes: 56,
    bookmarks: 31,
    comments: [
      { id: 'c_06', author: '周美兰', content: '很好的社区慢病情绪协同概念，慢病人群最怕无力感，社群连结能唤醒自我救赎动力。', timestamp: '3小时前' }
    ]
  }
];

export const MOCK_RESONANCE_COHORTS: any[] = [
  {
    id: 'ch_01',
    name: '🧠 智能健康与大依从行为干预研究群',
    tagline: '用算法微调心智，用服务重塑自律',
    matchingCriteria: '系统检测到您（资深交互专家）和本群4名代表共同关注 #智能健康、#行为干预 且收藏了《触觉皮肤》展品。',
    membersCount: 42,
    featuredMaterials: [
      { title: '智能慢病管理依从曲线研究白皮书.pdf', link: '#', size: '2.4 MB' },
      { title: '下午工坊优秀交互设计提案草案.pdf', link: '#', size: '15.8 MB' }
    ],
    activeMessages: [
      { id: 'm_1', senderName: '陈翰林 博士', senderGradient: 'from-sky-400 to-purple-600', message: '各位同仁，上周我们在清华实验室跑的依从模型，触电感应的介入频率在上午10点、下午3点能提供最高的行为转换！资料已挂在群文件，大家可以直接下载讨论。', timestamp: '10:32' },
      { id: 'm_2', senderName: '周美兰', senderGradient: 'from-amber-400 to-rose-600', message: '谢谢陈副教授！下午我们智镜安康的产品团队当场来体验《触觉皮肤》。本周我们也有一个关于慢病服务链商业化转化的项目在找设计师，欢迎合作！', timestamp: '10:45' },
      { id: 'm_3', senderName: '林茜', senderGradient: 'from-emerald-400 to-sky-500', message: '太好了，作为学生我正好在研究这篇白皮书，能在群里当面请教各位前辈真是受宠若惊！', timestamp: '11:02' }
    ]
  },
  {
    id: 'ch_02',
    name: '🎨 慢病人群社区微循环系统共创营',
    tagline: '消解慢病孤岛，重构社区微生态',
    matchingCriteria: '服务设计同向高频共鸣。林茜、陈副教授、李思丝在“微循环议题”触发强共振。',
    membersCount: 28,
    featuredMaterials: [
      { title: '社区健康网路微循环案例图册.zip', link: '#', size: '34.2 MB' }
    ],
    activeMessages: [
      { id: 'm_4', senderName: '林茜', senderGradient: 'from-emerald-400 to-sky-500', message: '大家对慢病依从性里的老龄人群家人们的参与度怎么看？是否应当把社区邻里也设计成服务的一部分？', timestamp: '09:12' },
      { id: 'm_5', senderName: '陈翰林 博士', senderGradient: 'from-sky-400 to-purple-600', message: '这是非常典型的社会创新切面。我建议你可以借鉴日本的“邻里看护镜”案例，物理实体和数字干预并置。', timestamp: '09:25' }
    ]
  },
  {
    id: 'ch_03',
    name: '🔌 传感器、柔性复合组件与人机交互物理圈',
    tagline: '硬核具身智能：让数字服务真实可触摸',
    matchingCriteria: '根据您与刘东晓的连接建立，关注前沿柔性材质，适用于下一代穿戴。',
    membersCount: 19,
    featuredMaterials: [
      { title: '2026 复合压电微动高频传感技术规范.pdf', link: '#', size: '8.1 MB' }
    ],
    activeMessages: [
      { id: 'm_6', senderName: '刘东晓', senderGradient: 'from-violet-400 to-sky-600', message: '各位搞硬件和搞服务交互的老师好！非常欢迎来B3展位提批评意见。传感器本身体验是冰冷的，怎么写进温暖的服务故事线里是我们研发一直想破圈的。', timestamp: '昨天' }
    ]
  }
];

