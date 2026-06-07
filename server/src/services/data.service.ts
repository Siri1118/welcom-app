type JsonArray = string[];

export interface User {
  id: string;
  mockLoginKey: string;
  phone?: string;
  ticketNo?: string;
  nickname: string;
}

export interface EventRecord {
  id: string;
  name: string;
  theme: string;
  city: string;
  venue: string;
  startAt: string;
  endAt: string;
  status: string;
}

export interface Profile {
  userId: string;
  eventId: string;
  name: string;
  roleType: string;
  institution: string;
  position: string;
  city: string;
  contact: string;
  avatarInitials: string;
  avatarGradient: string;
  privacyContactVisible: boolean;
  privacyProfileVisible: boolean;
}

export interface AttendeeProfile {
  userId: string;
  eventId: string;
  designDirections: JsonArray;
  interestTags: JsonArray;
  goals: JsonArray;
  wantToMeet: string;
  questions: string;
  resources: string;
  socialPreference: string;
  socialRole: string;
}

export interface SessionRecord {
  id: string;
  eventId: string;
  title: string;
  speaker: string;
  venue: string;
  startAt: string;
  endAt: string;
  type: string;
  tags: JsonArray;
  hotScore: number;
}

export type RecommendationStatus = 'new' | 'saved' | 'want_to_meet' | 'greeted' | 'talked' | 'contact_exchanged' | 'connected' | 'rejected';

export interface Recommendation {
  id: string;
  eventId: string;
  userId: string;
  targetUserId: string;
  score: number;
  reasons: string[];
  icebreaker: string;
  status: RecommendationStatus;
}

export interface ConnectionEvent {
  id: string;
  eventId: string;
  fromUserId: string;
  toUserId: string;
  status: RecommendationStatus;
  note?: string;
  meetingTime?: string;
  meetingLocation?: string;
  createdAt: string;
}

export interface InteractionPost {
  id: string;
  eventId: string;
  userId: string;
  type: 'bullet' | 'viewpoint' | 'question' | 'comment';
  content: string;
  sessionId?: string;
  topic?: string;
  anonymous: boolean;
  likes: number;
  createdAt: string;
}

export interface InteractionReply {
  id: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: string;
}

export interface Poll {
  id: string;
  eventId: string;
  sessionId?: string;
  question: string;
  options: { key: string; text: string }[];
}

export interface PollVote {
  id: string;
  pollId: string;
  userId: string;
  optionKey: string;
}

export interface TopicGroup {
  id: string;
  eventId: string;
  name: string;
  description: string;
  tags: string[];
}

export interface TopicGroupMessage {
  id: string;
  groupId: string;
  userId: string;
  content: string;
  createdAt: string;
}

const eventId = 'event_2026_design';

const events: EventRecord[] = [
  {
    id: eventId,
    name: 'Welcome 2026 设计大会',
    theme: '智能慢病管理与行为依从数字化设计',
    city: '上海',
    venue: '上海国际会议中心',
    startAt: '2026-06-03T09:00:00+08:00',
    endAt: '2026-06-03T20:30:00+08:00',
    status: 'active',
  },
];

const users: User[] = [
  { id: 'user_me', mockLoginKey: '13800000000', phone: '13800000000', ticketNo: 'WELCOME-2026-A24', nickname: '李思丝' },
  { id: 'user_chen', mockLoginKey: 'user_chen', ticketNo: 'WELCOME-2026-B01', nickname: '陈翰林 博士' },
  { id: 'user_lin', mockLoginKey: 'user_lin', ticketNo: 'WELCOME-2026-B02', nickname: '林茜' },
  { id: 'user_marcus', mockLoginKey: 'user_marcus', ticketNo: 'WELCOME-2026-B03', nickname: '王马克' },
  { id: 'user_zhou', mockLoginKey: 'user_zhou', ticketNo: 'WELCOME-2026-B04', nickname: '周美兰' },
  { id: 'user_liu', mockLoginKey: 'user_liu', ticketNo: 'WELCOME-2026-B05', nickname: '刘东晓' },
  { id: 'user_zhao', mockLoginKey: 'user_zhao', ticketNo: 'WELCOME-2026-B06', nickname: '赵嘉年' },
];

const checkedInUserIds = new Set(['user_me', 'user_chen', 'user_lin', 'user_marcus', 'user_zhou', 'user_liu']);

const profiles: Profile[] = [
  { userId: 'user_me', eventId, name: '李思丝', roleType: '青年设计师', institution: '体验设计实验室', position: '资深交互专家', city: '上海', contact: '微信号: siri_ux_design', avatarInitials: '思', avatarGradient: 'from-violet-500 to-indigo-600', privacyContactVisible: true, privacyProfileVisible: true },
  { userId: 'user_chen', eventId, name: '陈翰林 博士', roleType: '研究者/学者', institution: '清华大学美术学院', position: '副教授 / 博士生导师', city: '北京', contact: '微信号: Dr_ChenHanlin', avatarInitials: '陈', avatarGradient: 'from-sky-400 to-purple-600', privacyContactVisible: true, privacyProfileVisible: true },
  { userId: 'user_lin', eventId, name: '林茜', roleType: '设计学生', institution: '江南大学设计学院', position: '社会创新方向硕士生', city: '无锡', contact: '邮箱: linxi_jnu@163.com', avatarInitials: '林', avatarGradient: 'from-emerald-400 to-sky-500', privacyContactVisible: true, privacyProfileVisible: true },
  { userId: 'user_marcus', eventId, name: '王马克', roleType: '演讲嘉宾', institution: '泛未来数字化智舱实验室', position: '资深智能座舱设计总监', city: '深圳', contact: '联系方式: marcus-wang-ux', avatarInitials: '王', avatarGradient: 'from-pink-500 to-violet-600', privacyContactVisible: true, privacyProfileVisible: true },
  { userId: 'user_zhou', eventId, name: '周美兰', roleType: '行业从业者', institution: '智镜安康科技集团', position: '数字疗法事业部 · 产品负责人', city: '杭州', contact: '微信号: meilan_zhou_health', avatarInitials: '周', avatarGradient: 'from-amber-400 to-rose-600', privacyContactVisible: true, privacyProfileVisible: true },
  { userId: 'user_liu', eventId, name: '刘东晓', roleType: '参展商', institution: '深海触觉传感科技', position: '联合创始人暨硬件研发总监', city: '深圳', contact: '手机: 187****9812', avatarInitials: '刘', avatarGradient: 'from-violet-400 to-sky-600', privacyContactVisible: true, privacyProfileVisible: true },
  { userId: 'user_zhao', eventId, name: '赵嘉年', roleType: '青年设计师', institution: '智能人机交互研究所', position: '高级交互研究员', city: '广州', contact: '微信号: jianian_zhao_lab', avatarInitials: '赵', avatarGradient: 'from-teal-400 to-indigo-500', privacyContactVisible: true, privacyProfileVisible: true },
];

const attendeeProfiles: AttendeeProfile[] = [
  { userId: 'user_me', eventId, designDirections: ['服务设计', '交互设计', '体验设计'], interestTags: ['智能健康', '行为干预', '社会创新', '数字化转型'], goals: ['同方向交流', '项目合作', '探讨会后共见'], wantToMeet: '关注数字健康和行为干预的研究者与产品负责人', questions: '慢病行为干预如何自然融入日常生活？', resources: '可提供体验设计、用户研究和服务蓝图共创经验', socialPreference: '小范围深聊', socialRole: '共创者' },
  { userId: 'user_chen', eventId, designDirections: ['用户研究', '交互设计', '设计理论'], interestTags: ['智能健康', '实体交互', '认知负荷', '老年康养设计'], goals: ['同方向交流', '学术探讨', '招募研究伙伴'], wantToMeet: '寻找关注情绪反馈和健康服务设计的人', questions: '如何降低健康行为干预中的认知负荷？', resources: '可提供学术模型、实验方法和研究合作机会', socialPreference: '深度学术讨论', socialRole: '连接者' },
  { userId: 'user_lin', eventId, designDirections: ['服务设计', '体验设计'], interestTags: ['行为干预', '跨学科设计', '社区营造', '老龄化问题'], goals: ['同方向交流', '求职请教', '寻找导师'], wantToMeet: '希望认识服务设计导师和慢病社区项目伙伴', questions: '社区慢病服务如何建立低摩擦触点？', resources: '可提供社区调研样本和社会创新视角', socialPreference: '被动但愿意深聊', socialRole: '探索者' },
  { userId: 'user_marcus', eventId, designDirections: ['交互设计', '体验设计'], interestTags: ['数字化转型', '车载交互', '大语言模型', '智能陪伴'], goals: ['分享见解', '寻找创新合作', '行业人脉拓展'], wantToMeet: '寻找跨行业设计创新合作方', questions: '多模态交互如何增强信任？', resources: '可提供智能座舱、多模态感知与行业资源', socialPreference: '开放社交', socialRole: '资源交换者' },
  { userId: 'user_zhou', eventId, designDirections: ['服务设计', '体验设计', '体验管理'], interestTags: ['智能健康', '商业转化', '数字化转型', '数字疗法'], goals: ['项目合作', '人才寻找', '看趋势'], wantToMeet: '寻找能参与数字疗法服务链迭代的设计师', questions: '数字疗法如何提升依从与商业转化？', resources: '可提供产品场景、商业化项目和企业试点机会', socialPreference: '目标明确', socialRole: '资源交换者' },
  { userId: 'user_liu', eventId, designDirections: ['交互设计', '工业设计'], interestTags: ['智能硬件', '传感器技术', '多感官具身智能', '智能健康'], goals: ['项目合作', '收集反馈', '寻找早期共创设计师'], wantToMeet: '寻找能把硬件能力写进服务故事线的设计师', questions: '柔性传感器如何进入温暖的服务体验？', resources: '可提供柔性传感器、展品体验和硬件原型', socialPreference: '开放社交', socialRole: '共创者' },
  { userId: 'user_zhao', eventId, designDirections: ['用户研究', '交互设计'], interestTags: ['大语言模型', '游戏疗法', '多模态感知', '行为干预'], goals: ['同方向交流', '联合研究', '技术资源置换'], wantToMeet: '寻找游戏化健康干预方向同行', questions: '行为干预如何通过游戏机制减轻负反馈？', resources: '可提供游戏化机制、用户研究和实验方案', socialPreference: '小范围深聊', socialRole: '共创者' },
];

const sessions: SessionRecord[] = [
  { id: 'agenda_01', eventId, title: '主论坛演讲：多模态感知与未来座舱的镜面投射心理学', speaker: '王马克 (智能座舱总监)', venue: '大会堂 · 极光厅', startAt: '2026-06-03T09:30:00+08:00', endAt: '2026-06-03T11:00:00+08:00', type: 'keynote', tags: ['交互设计', '多模态感知', '数字化转型'], hotScore: 98 },
  { id: 'agenda_02', eventId, title: '社区健康微循环系统研讨会及服务设计实践', speaker: '辛华教授 (中央美术学院)', venue: '2层 · 学术沙龙区', startAt: '2026-06-03T11:15:00+08:00', endAt: '2026-06-03T12:30:00+08:00', type: 'forum', tags: ['服务设计', '社区营造', '老龄化问题'], hotScore: 84 },
  { id: 'agenda_03', eventId, title: '下午的智能创作与数字健康交互工作坊', speaker: '智镜安康共创团 / 体验设计实验室', venue: '创意中心 · 镜象工坊', startAt: '2026-06-03T14:00:00+08:00', endAt: '2026-06-03T17:00:00+08:00', type: 'workshop', tags: ['智能健康', '行为干预', '数字疗法'], hotScore: 92 },
  { id: 'agenda_04', eventId, title: '脑机接口与情绪镜像反馈沙龙：前沿学者碰头会', speaker: '陈翰林 博士 / 董天教授', venue: '3层 · 脑神经前沿沙龙', startAt: '2026-06-03T17:15:00+08:00', endAt: '2026-06-03T18:30:00+08:00', type: 'salon', tags: ['智能健康', '实体交互', '认知负荷'], hotScore: 89 },
];

const sessionSubscriptions = [
  { userId: 'user_me', sessionId: 'agenda_03' },
  { userId: 'user_chen', sessionId: 'agenda_04' },
  { userId: 'user_lin', sessionId: 'agenda_02' },
  { userId: 'user_marcus', sessionId: 'agenda_01' },
  { userId: 'user_zhou', sessionId: 'agenda_03' },
  { userId: 'user_liu', sessionId: 'agenda_03' },
  { userId: 'user_zhao', sessionId: 'agenda_03' },
];

let recommendations: Recommendation[] = [];
let connectionEvents: ConnectionEvent[] = [
  { id: 'conn_zhou_me', eventId, fromUserId: 'user_zhou', toUserId: 'user_me', status: 'want_to_meet', note: '思丝你好，看到你们项目有丰富的行为干预落地，希望能沟通合作。', meetingTime: '15:30 下午茶歇', meetingLocation: '2层学术沙龙区', createdAt: new Date().toISOString() },
];

let posts: InteractionPost[] = [
  { id: 'post_01', eventId, userId: 'user_me', type: 'viewpoint', content: '非常赞同下午工作坊中老师说的“最有效的心智摩擦在日常高频小举措中得到中和”。大健康依从性确实不是靠突击大任务完成的。', sessionId: 'agenda_03', topic: '行为干预', anonymous: false, likes: 8, createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString() },
  { id: 'post_02', eventId, userId: 'user_chen', type: 'question', content: '围绕作品《触觉皮肤》，具身微敏度材料在大健康物理交互中，是否能比纯视觉 APP 提供更好的长效情感连结？', sessionId: 'agenda_03', topic: '具身交互', anonymous: false, likes: 24, createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { id: 'post_03', eventId, userId: 'user_marcus', type: 'viewpoint', content: '智能座舱的多模态投射不只是娱乐，它天然形成了人机之间的信任回路。', sessionId: 'agenda_01', topic: '多模态感知', anonymous: false, likes: 12, createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString() },
];

const replies: InteractionReply[] = [
  { id: 'reply_01', postId: 'post_01', userId: 'user_chen', content: '完全正确，微习惯成自然，设计需要搭建无阻碍的物理和情绪缓冲垫。', createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString() },
  { id: 'reply_02', postId: 'post_02', userId: 'user_liu', content: '我们测试柔性振动薄膜时发现，弱节律反馈比屏幕通知更容易被接受。', createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString() },
];

const polls: Poll[] = [
  { id: 'poll_01', eventId, sessionId: 'agenda_03', question: '你认为居家无感知慢性病管理中，最大的服务核心摩擦点在哪里？', options: [{ key: 'A', text: '传感器在复杂日常生活场景拾取的时空迟滞' }, { key: 'B', text: '老龄群体的长效自主依从意愿与心理衰减' }, { key: 'C', text: '敏感生物数据收集引发的隐私不安' }] },
];

let pollVotes: PollVote[] = [
  { id: 'vote_chen', pollId: 'poll_01', userId: 'user_chen', optionKey: 'B' },
  { id: 'vote_lin', pollId: 'poll_01', userId: 'user_lin', optionKey: 'B' },
  { id: 'vote_marcus', pollId: 'poll_01', userId: 'user_marcus', optionKey: 'A' },
  { id: 'vote_zhou', pollId: 'poll_01', userId: 'user_zhou', optionKey: 'B' },
  { id: 'vote_liu', pollId: 'poll_01', userId: 'user_liu', optionKey: 'C' },
];

const topicGroups: TopicGroup[] = [
  { id: 'group_health', eventId, name: '智能健康与行为干预研究群', description: '面向会后继续讨论智能健康、慢病依从和服务触点的同频小组。', tags: ['智能健康', '行为干预', '服务设计'] },
  { id: 'group_community', eventId, name: '社区微循环服务设计共创营', description: '讨论社区慢病服务、老龄化和社会创新的会后小组。', tags: ['社区营造', '老龄化问题', '社会创新'] },
  { id: 'group_sensor', eventId, name: '柔性传感与具身交互物理圈', description: '连接硬件、工业设计与体验设计的跨界小组。', tags: ['智能硬件', '实体交互', '多感官具身智能'] },
];

let groupMembers = [
  { groupId: 'group_health', userId: 'user_me' },
  { groupId: 'group_health', userId: 'user_chen' },
  { groupId: 'group_health', userId: 'user_zhou' },
  { groupId: 'group_community', userId: 'user_lin' },
  { groupId: 'group_sensor', userId: 'user_liu' },
];

let groupMessages: TopicGroupMessage[] = [
  { id: 'msg_01', groupId: 'group_health', userId: 'user_chen', content: '各位同仁，依从模型资料我会整理到群里，欢迎继续讨论。', createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString() },
  { id: 'msg_02', groupId: 'group_health', userId: 'user_zhou', content: '我们本周有一个数字疗法试点项目，欢迎设计师参与共创。', createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString() },
  { id: 'msg_03', groupId: 'group_community', userId: 'user_lin', content: '大家对慢病依从性里的邻里参与怎么看？', createdAt: new Date(Date.now() - 90 * 60 * 1000).toISOString() },
  { id: 'msg_04', groupId: 'group_sensor', userId: 'user_liu', content: '欢迎来 B3 展位提批评意见，硬件很需要被写进服务故事。', createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
];

const feedbackRatings = [5, 5, 4];

function unique<T>(items: T[]) {
  return Array.from(new Set(items));
}

function overlap(a: string[], b: string[]) {
  return a.filter((item) => b.includes(item));
}

function profileOf(userId: string) {
  const profile = profiles.find((item) => item.userId === userId);
  const attendee = attendeeProfiles.find((item) => item.userId === userId);
  if (!profile || !attendee) throw new Error(`找不到用户画像: ${userId}`);
  return { profile, attendee };
}

function generateSocialRole(input: Partial<AttendeeProfile>) {
  const goals = input.goals || [];
  const resources = input.resources || '';
  const preference = input.socialPreference || '';
  const tags = input.interestTags || [];
  if (resources.length > 12 && goals.some((goal) => goal.includes('合作') || goal.includes('资源'))) return '资源交换者';
  if (goals.some((goal) => goal.includes('合作') || goal.includes('共创'))) return '共创者';
  if (preference.includes('开放') || goals.some((goal) => goal.includes('人脉') || goal.includes('分享'))) return '连接者';
  if (tags.length >= 3 || goals.some((goal) => goal.includes('交流') || goal.includes('导师'))) return '探索者';
  return '观察者';
}

function scorePair(userId: string, targetUserId: string): Omit<Recommendation, 'id' | 'eventId' | 'userId' | 'targetUserId' | 'status'> {
  const { attendee: mine } = profileOf(userId);
  const { profile: targetProfile, attendee: target } = profileOf(targetUserId);
  const commonTags = overlap(mine.interestTags, target.interestTags);
  const commonDirections = overlap(mine.designDirections, target.designDirections);
  const commonGoals = overlap(mine.goals, target.goals);
  const mineSessions = sessionSubscriptions.filter((item) => item.userId === userId).map((item) => item.sessionId);
  const targetSessions = sessionSubscriptions.filter((item) => item.userId === targetUserId).map((item) => item.sessionId);
  const commonSessions = overlap(mineSessions, targetSessions);
  let score = 50 + commonTags.length * 10 + commonDirections.length * 7 + commonGoals.length * 6 + commonSessions.length * 8;
  const combinedNeed = `${mine.wantToMeet} ${mine.questions}`;
  if (target.resources && [...target.interestTags, ...target.designDirections].some((word) => combinedNeed.includes(word))) score += 8;
  if (mine.resources && [...target.interestTags, ...target.designDirections].some((word) => mine.resources.includes(word))) score += 5;
  score = Math.max(60, Math.min(99, score));
  const reasons = [
    ...commonTags.slice(0, 2).map((tag) => `共同关注${tag}`),
    ...commonDirections.slice(0, 1).map((tag) => `共同研究方向为${tag}`),
  ];
  if (commonGoals.length) reasons.push(`共同目标包含${commonGoals[0]}`);
  if (commonSessions.length) reasons.push('订阅了相同会议议程');
  if (target.resources) reasons.push(`${targetProfile.name}的资源可补充你的参会目标`);
  const anchor = commonTags[0] || commonDirections[0] || target.interestTags[0] || '设计会议';
  return {
    score,
    reasons: unique(reasons).slice(0, 4),
    icebreaker: `你们都与“${anchor}”有关，可以从“${target.questions}”这个问题自然聊起。`,
  };
}

function ensureRecommendations(userId: string, targetEventId: string) {
  const existing = recommendations.filter((item) => item.userId === userId && item.eventId === targetEventId);
  if (existing.length) return existing;
  recommendations = profiles
    .filter((item) => item.eventId === targetEventId && item.userId !== userId)
    .map((item) => {
      const generated = scorePair(userId, item.userId);
      return {
        id: `rec_${userId}_${item.userId}`,
        eventId: targetEventId,
        userId,
        targetUserId: item.userId,
        status: (item.userId === 'user_zhou' ? 'want_to_meet' : 'new') as RecommendationStatus,
        ...generated,
      };
    })
    .sort((a, b) => b.score - a.score)
    .concat(recommendations.filter((item) => item.userId !== userId || item.eventId !== targetEventId));
  return recommendations.filter((item) => item.userId === userId && item.eventId === targetEventId);
}

function toParticipant(userId: string, rec?: Recommendation) {
  const { profile, attendee } = profileOf(userId);
  return {
    id: userId,
    name: profile.name,
    role: profile.roleType,
    avatarInitials: profile.avatarInitials,
    avatarGradient: profile.avatarGradient,
    institution: profile.institution,
    position: profile.position,
    city: profile.city,
    designDirections: attendee.designDirections,
    interestTags: attendee.interestTags,
    goals: attendee.goals,
    sessionInterest: sessions.find((item) => sessionSubscriptions.some((sub) => sub.userId === userId && sub.sessionId === item.id))?.title || sessions[0].title,
    aiMatchReason: rec?.reasons.join('；') || '这是您本身的镜像原点',
    resonanceScore: rec?.score || 100,
    greetingBreakTopic: rec?.icebreaker || '任何能让我们共振的话题',
    connectionStatus: rec?.status === 'connected' ? 'connected' : rec?.status === 'want_to_meet' ? 'pending' : 'none',
    exchangeContact: profile.contact,
  };
}

function postWithReplies(post: InteractionPost) {
  const author = post.anonymous ? undefined : profileOf(post.userId).profile;
  return {
    id: post.id,
    authorName: post.anonymous ? '匿名代表' : author?.name || '匿名代表',
    authorGradient: post.anonymous ? 'from-slate-400 to-slate-500' : author?.avatarGradient || 'from-slate-400 to-slate-500',
    authorRole: post.anonymous ? '学术隐士' : author?.roleType,
    content: post.content,
    category: post.type,
    likes: post.likes,
    repliesList: replies.filter((reply) => reply.postId === post.id).map((reply) => ({
      id: reply.id,
      authorName: profileOf(reply.userId).profile.name,
      content: reply.content,
      timestamp: '刚刚',
    })),
    isPinned: post.type === 'question',
    timestamp: '刚刚',
  };
}

export const dataService = {
  mockLogin(input: { phone?: string; ticketNo?: string }) {
    const key = input.phone || input.ticketNo || '13800000000';
    const user = users.find((item) => item.mockLoginKey === key || item.phone === input.phone || item.ticketNo === input.ticketNo) || users[0];
    return { userId: user.id, token: `mock-${user.id}`, eventId };
  },
  getEvent(id: string) {
    return events.find((item) => item.id === id);
  },
  getMe(userId: string) {
    return { user: users.find((item) => item.id === userId), ...profileOf(userId) };
  },
  updateProfile(userId: string, body: Partial<Profile>) {
    const found = profiles.find((item) => item.userId === userId);
    if (!found) throw new Error('用户基础画像不存在');
    Object.assign(found, body, { userId, eventId });
    return found;
  },
  updateAttendeeProfile(userId: string, body: Partial<AttendeeProfile>) {
    const found = attendeeProfiles.find((item) => item.userId === userId);
    if (!found) throw new Error('用户参会画像不存在');
    Object.assign(found, body, { userId, eventId });
    found.socialRole = generateSocialRole(found);
    recommendations = recommendations.filter((item) => item.userId !== userId);
    return { ...found, cardReady: true };
  },
  getCard(userId: string) {
    return toParticipant(userId);
  },
  getSessions(targetEventId: string) {
    return sessions.filter((item) => item.eventId === targetEventId).map((item) => ({
      id: item.id,
      title: item.title,
      speaker: item.speaker,
      time: `${new Date(item.startAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })} - ${new Date(item.endAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`,
      venue: item.venue,
      hotScore: item.hotScore,
      tags: item.tags,
    }));
  },
  getRecommendations(userId: string, targetEventId: string) {
    return ensureRecommendations(userId, targetEventId).slice(0, 5).map((rec) => ({
      recommendationId: rec.id,
      targetUser: toParticipant(rec.targetUserId, rec),
      score: rec.score,
      reasons: rec.reasons,
      icebreaker: rec.icebreaker,
      status: rec.status,
    }));
  },
  generateRecommendations(userId: string, targetEventId: string) {
    recommendations = recommendations.filter((item) => item.userId !== userId || item.eventId !== targetEventId);
    return this.getRecommendations(userId, targetEventId);
  },
  updateRecommendationStatus(id: string, status: RecommendationStatus) {
    const rec = recommendations.find((item) => item.id === id);
    if (!rec) throw new Error('推荐记录不存在');
    rec.status = status;
    if (status === 'connected' || status === 'want_to_meet') {
      const connection = connectionEvents.find((item) => item.fromUserId === rec.userId && item.toUserId === rec.targetUserId);
      if (connection) connection.status = status;
      else connectionEvents.push({ id: `conn_${Date.now()}`, eventId: rec.eventId, fromUserId: rec.userId, toUserId: rec.targetUserId, status, createdAt: new Date().toISOString() });
    }
    return rec;
  },
  getConnections(userId: string, targetEventId: string) {
    return connectionEvents.filter((item) => item.eventId === targetEventId && (item.fromUserId === userId || item.toUserId === userId)).map((item) => ({
      ...item,
      fromUser: toParticipant(item.fromUserId),
      toUser: toParticipant(item.toUserId),
    }));
  },
  updateConnectionStatus(id: string, status: RecommendationStatus) {
    const connection = connectionEvents.find((item) => item.id === id);
    if (!connection) throw new Error('连接记录不存在');
    connection.status = status;
    const rec = recommendations.find((item) => item.userId === connection.toUserId && item.targetUserId === connection.fromUserId)
      || recommendations.find((item) => item.userId === connection.fromUserId && item.targetUserId === connection.toUserId);
    if (rec) rec.status = status;
    return connection;
  },
  getPosts(targetEventId: string) {
    return posts.filter((item) => item.eventId === targetEventId).map(postWithReplies);
  },
  createPost(userId: string, targetEventId: string, body: Partial<InteractionPost>) {
    const post: InteractionPost = {
      id: `post_${Date.now()}`,
      eventId: targetEventId,
      userId,
      type: body.type || 'viewpoint',
      content: body.content || '',
      sessionId: body.sessionId,
      topic: body.topic,
      anonymous: Boolean(body.anonymous),
      likes: 0,
      createdAt: new Date().toISOString(),
    };
    posts = [post, ...posts];
    return postWithReplies(post);
  },
  getPolls(targetEventId: string) {
    return polls.filter((item) => item.eventId === targetEventId).map((poll) => {
      const totalVotes = pollVotes.filter((vote) => vote.pollId === poll.id).length;
      return {
        ...poll,
        totalVotes,
        options: poll.options.map((option) => ({
          ...option,
          votes: pollVotes.filter((vote) => vote.pollId === poll.id && vote.optionKey === option.key).length,
        })),
      };
    });
  },
  votePoll(userId: string, pollId: string, optionKey: string) {
    pollVotes = pollVotes.filter((item) => !(item.pollId === pollId && item.userId === userId));
    pollVotes.push({ id: `vote_${Date.now()}`, pollId, userId, optionKey });
    return this.getPolls(eventId).find((poll) => poll.id === pollId);
  },
  getTopicGroups(targetEventId: string) {
    return topicGroups.filter((group) => group.eventId === targetEventId).map((group) => ({
      id: group.id,
      name: group.name,
      tagline: group.description,
      matchingCriteria: `根据 ${group.tags.map((tag) => `#${tag}`).join(' ')} 自动聚合同频参会者。`,
      membersCount: groupMembers.filter((item) => item.groupId === group.id).length,
      featuredMaterials: [],
      activeMessages: groupMessages.filter((msg) => msg.groupId === group.id).slice(-3).map((msg) => {
        const profile = profileOf(msg.userId).profile;
        return { id: msg.id, senderName: profile.name, senderGradient: profile.avatarGradient, message: msg.content, timestamp: '刚刚' };
      }),
    }));
  },
  joinTopicGroup(userId: string, groupId: string) {
    if (!groupMembers.some((item) => item.groupId === groupId && item.userId === userId)) groupMembers.push({ groupId, userId });
    return { groupId, userId, joined: true };
  },
  getGroupMessages(groupId: string) {
    return groupMessages.filter((msg) => msg.groupId === groupId).map((msg) => ({ ...msg, user: profileOf(msg.userId).profile }));
  },
  createGroupMessage(userId: string, groupId: string, content: string) {
    const msg = { id: `msg_${Date.now()}`, groupId, userId, content, createdAt: new Date().toISOString() };
    groupMessages.push(msg);
    return msg;
  },
  overview(targetEventId: string) {
    const registeredCount = users.length;
    const checkedInCount = checkedInUserIds.size;
    const activeUserIds = unique([...posts.map((item) => item.userId), ...pollVotes.map((item) => item.userId), ...connectionEvents.flatMap((item) => [item.fromUserId, item.toUserId])]);
    const recommendationCount = ensureRecommendations('user_me', targetEventId).length;
    const wantToMeetCount = recommendations.filter((item) => item.status === 'want_to_meet').length + connectionEvents.filter((item) => item.status === 'want_to_meet').length;
    const connectedCount = connectionEvents.filter((item) => item.status === 'connected').length + recommendations.filter((item) => item.status === 'connected').length;
    return {
      registeredCount,
      checkedInCount,
      activeUserCount: activeUserIds.length,
      recommendationCount,
      wantToMeetCount,
      connectedCount,
      connectionConversionRate: recommendationCount ? Number(((connectedCount / recommendationCount) * 100).toFixed(1)) : 0,
      satisfactionAverage: Number((feedbackRatings.reduce((a, b) => a + b, 0) / feedbackRatings.length).toFixed(2)),
    };
  },
  profileDistribution(targetEventId: string) {
    const scoped = attendeeProfiles.filter((item) => item.eventId === targetEventId);
    const basic = profiles.filter((item) => item.eventId === targetEventId);
    const countValues = (values: string[]) => values.reduce<Record<string, number>>((acc, item) => ({ ...acc, [item]: (acc[item] || 0) + 1 }), {});
    return {
      roleTypes: countValues(basic.map((item) => item.roleType)),
      designDirections: countValues(scoped.flatMap((item) => item.designDirections)),
      interestTags: countValues(scoped.flatMap((item) => item.interestTags)),
      goals: countValues(scoped.flatMap((item) => item.goals)),
      socialRoles: countValues(scoped.map((item) => item.socialRole)),
    };
  },
  interactionStats(targetEventId: string) {
    const eventPosts = posts.filter((item) => item.eventId === targetEventId);
    return {
      postCount: eventPosts.length,
      questionCount: eventPosts.filter((item) => item.type === 'question').length,
      viewpointCount: eventPosts.filter((item) => item.type === 'viewpoint').length,
      pollCount: polls.filter((item) => item.eventId === targetEventId).length,
      voteCount: pollVotes.length,
      hotTopics: this.profileDistribution(targetEventId).interestTags,
    };
  },
  matchStats(targetEventId: string) {
    const eventRecs = ensureRecommendations('user_me', targetEventId);
    const highFrequencyTags = this.profileDistribution(targetEventId).interestTags;
    return {
      recommendationCount: eventRecs.length,
      savedCount: eventRecs.filter((item) => item.status === 'saved').length,
      wantToMeetCount: eventRecs.filter((item) => item.status === 'want_to_meet').length,
      connectedCount: eventRecs.filter((item) => item.status === 'connected').length,
      highFrequencyTags,
    };
  },
  exportEvent(targetEventId: string) {
    return {
      event: this.getEvent(targetEventId),
      overview: this.overview(targetEventId),
      profileDistribution: this.profileDistribution(targetEventId),
      interactionStats: this.interactionStats(targetEventId),
      matchStats: this.matchStats(targetEventId),
      generatedAt: new Date().toISOString(),
    };
  },
};

ensureRecommendations('user_me', eventId);
