insert into events (id, name, theme, city, venue, start_at, end_at, status)
values
  ('event_2026_design', 'Welcome 2026 设计大会', '智能慢病管理与行为依从数字化设计', '上海', '上海国际会议中心', '2026-06-03 09:00:00+08', '2026-06-03 20:30:00+08', 'active')
on conflict (id) do update set
  name = excluded.name,
  theme = excluded.theme,
  city = excluded.city,
  venue = excluded.venue,
  start_at = excluded.start_at,
  end_at = excluded.end_at,
  status = excluded.status;

insert into users (id, mock_login_key, phone, ticket_no, nickname, avatar_url)
values
  ('user_me', '13800000000', '13800000000', 'WELCOME-2026-A24', '李思丝', null),
  ('user_chen', 'user_chen', null, 'WELCOME-2026-B01', '陈翰林 博士', null),
  ('user_lin', 'user_lin', null, 'WELCOME-2026-B02', '林茜', null),
  ('user_marcus', 'user_marcus', null, 'WELCOME-2026-B03', '王马克', null),
  ('user_zhou', 'user_zhou', null, 'WELCOME-2026-B04', '周美兰', null),
  ('user_liu', 'user_liu', null, 'WELCOME-2026-B05', '刘东晓', null),
  ('user_zhao', 'user_zhao', null, 'WELCOME-2026-B06', '赵嘉年', null)
on conflict (id) do update set
  mock_login_key = excluded.mock_login_key,
  phone = excluded.phone,
  ticket_no = excluded.ticket_no,
  nickname = excluded.nickname,
  avatar_url = excluded.avatar_url;

insert into event_registrations (id, event_id, user_id, checked_in, checked_in_at, ticket_no)
values
  ('reg_me', 'event_2026_design', 'user_me', true, '2026-06-03 08:48:00+08', 'WELCOME-2026-A24'),
  ('reg_chen', 'event_2026_design', 'user_chen', true, '2026-06-03 08:50:00+08', 'WELCOME-2026-B01'),
  ('reg_lin', 'event_2026_design', 'user_lin', true, '2026-06-03 09:10:00+08', 'WELCOME-2026-B02'),
  ('reg_marcus', 'event_2026_design', 'user_marcus', true, '2026-06-03 08:20:00+08', 'WELCOME-2026-B03'),
  ('reg_zhou', 'event_2026_design', 'user_zhou', true, '2026-06-03 09:15:00+08', 'WELCOME-2026-B04'),
  ('reg_liu', 'event_2026_design', 'user_liu', true, '2026-06-03 09:30:00+08', 'WELCOME-2026-B05'),
  ('reg_zhao', 'event_2026_design', 'user_zhao', false, null, 'WELCOME-2026-B06')
on conflict (event_id, user_id) do update set
  checked_in = excluded.checked_in,
  checked_in_at = excluded.checked_in_at,
  ticket_no = excluded.ticket_no;

insert into profiles (id, user_id, event_id, name, role_type, institution, position, city, contact, avatar_initials, avatar_gradient)
values
  ('profile_me', 'user_me', 'event_2026_design', '李思丝', '青年设计师', '体验设计实验室', '资深交互专家', '上海', '微信号: siri_ux_design', '思', 'from-violet-500 to-indigo-600'),
  ('profile_chen', 'user_chen', 'event_2026_design', '陈翰林 博士', '研究者/学者', '清华大学美术学院', '副教授 / 博士生导师', '北京', '微信号: Dr_ChenHanlin', '陈', 'from-sky-400 to-purple-600'),
  ('profile_lin', 'user_lin', 'event_2026_design', '林茜', '设计学生', '江南大学设计学院', '社会创新方向硕士生', '无锡', '邮箱: linxi_jnu@163.com', '林', 'from-emerald-400 to-sky-500'),
  ('profile_marcus', 'user_marcus', 'event_2026_design', '王马克', '演讲嘉宾', '泛未来数字化智舱实验室', '资深智能座舱设计总监', '深圳', '联系方式: marcus-wang-ux', '王', 'from-pink-500 to-violet-600'),
  ('profile_zhou', 'user_zhou', 'event_2026_design', '周美兰', '行业从业者', '智镜安康科技集团', '数字疗法事业部 · 产品负责人', '杭州', '微信号: meilan_zhou_health', '周', 'from-amber-400 to-rose-600'),
  ('profile_liu', 'user_liu', 'event_2026_design', '刘东晓', '参展商', '深海触觉传感科技', '联合创始人暨硬件研发总监', '深圳', '手机: 187****9812', '刘', 'from-violet-400 to-sky-600'),
  ('profile_zhao', 'user_zhao', 'event_2026_design', '赵嘉年', '青年设计师', '智能人机交互研究所', '高级交互研究员', '广州', '微信号: jianian_zhao_lab', '赵', 'from-teal-400 to-indigo-500')
on conflict (event_id, user_id) do update set
  name = excluded.name,
  role_type = excluded.role_type,
  institution = excluded.institution,
  position = excluded.position,
  city = excluded.city,
  contact = excluded.contact,
  avatar_initials = excluded.avatar_initials,
  avatar_gradient = excluded.avatar_gradient;

insert into attendee_profiles (id, user_id, event_id, design_directions, interest_tags, goals, want_to_meet, questions, resources, social_preference, social_role)
values
  ('att_me', 'user_me', 'event_2026_design', '["服务设计","交互设计","体验设计"]', '["智能健康","行为干预","社会创新","数字化转型"]', '["同方向交流","项目合作","探讨会后共见"]', '关注数字健康和行为干预的研究者与产品负责人', '慢病行为干预如何自然融入日常生活？', '可提供体验设计、用户研究和服务蓝图共创经验', '小范围深聊', '共创者'),
  ('att_chen', 'user_chen', 'event_2026_design', '["用户研究","交互设计","设计理论"]', '["智能健康","实体交互","认知负荷","老年康养设计"]', '["同方向交流","学术探讨","招募研究伙伴"]', '寻找关注情绪反馈和健康服务设计的人', '如何降低健康行为干预中的认知负荷？', '可提供学术模型、实验方法和研究合作机会', '深度学术讨论', '连接者'),
  ('att_lin', 'user_lin', 'event_2026_design', '["服务设计","体验设计"]', '["行为干预","跨学科设计","社区营造","老龄化问题"]', '["同方向交流","求职请教","寻找导师"]', '希望认识服务设计导师和慢病社区项目伙伴', '社区慢病服务如何建立低摩擦触点？', '可提供社区调研样本和社会创新视角', '被动但愿意深聊', '探索者'),
  ('att_marcus', 'user_marcus', 'event_2026_design', '["交互设计","体验设计"]', '["数字化转型","车载交互","大语言模型","智能陪伴"]', '["分享见解","寻找创新合作","行业人脉拓展"]', '寻找跨行业设计创新合作方', '多模态交互如何增强信任？', '可提供智能座舱、多模态感知与行业资源', '开放社交', '资源交换者'),
  ('att_zhou', 'user_zhou', 'event_2026_design', '["服务设计","体验设计","体验管理"]', '["智能健康","商业转化","数字化转型","数字疗法"]', '["项目合作","人才寻找","看趋势"]', '寻找能参与数字疗法服务链迭代的设计师', '数字疗法如何提升依从与商业转化？', '可提供产品场景、商业化项目和企业试点机会', '目标明确', '资源交换者'),
  ('att_liu', 'user_liu', 'event_2026_design', '["交互设计","工业设计"]', '["智能硬件","传感器技术","多感官具身智能","智能健康"]', '["项目合作","收集反馈","寻找早期共创设计师"]', '寻找能把硬件能力写进服务故事线的设计师', '柔性传感器如何进入温暖的服务体验？', '可提供柔性传感器、展品体验和硬件原型', '开放社交', '共创者'),
  ('att_zhao', 'user_zhao', 'event_2026_design', '["用户研究","交互设计"]', '["大语言模型","游戏疗法","多模态感知","行为干预"]', '["同方向交流","联合研究","技术资源置换"]', '寻找游戏化健康干预方向同行', '行为干预如何通过游戏机制减轻负反馈？', '可提供游戏化机制、用户研究和实验方案', '小范围深聊', '共创者')
on conflict (event_id, user_id) do update set
  design_directions = excluded.design_directions,
  interest_tags = excluded.interest_tags,
  goals = excluded.goals,
  want_to_meet = excluded.want_to_meet,
  questions = excluded.questions,
  resources = excluded.resources,
  social_preference = excluded.social_preference,
  social_role = excluded.social_role;

insert into sessions (id, event_id, title, speaker, venue, start_at, end_at, type, tags, hot_score)
values
  ('agenda_01', 'event_2026_design', '主论坛演讲：多模态感知与未来座舱的镜面投射心理学', '王马克 (智能座舱总监)', '大会堂 · 极光厅', '2026-06-03 09:30:00+08', '2026-06-03 11:00:00+08', 'keynote', '["交互设计","多模态感知","数字化转型"]', 98),
  ('agenda_02', 'event_2026_design', '社区健康微循环系统研讨会及服务设计实践', '辛华教授 (中央美术学院)', '2层 · 学术沙龙区', '2026-06-03 11:15:00+08', '2026-06-03 12:30:00+08', 'forum', '["服务设计","社区营造","老龄化问题"]', 84),
  ('agenda_03', 'event_2026_design', '下午的智能创作与数字健康交互工作坊', '智镜安康共创团 / 体验设计实验室', '创意中心 · 镜象工坊', '2026-06-03 14:00:00+08', '2026-06-03 17:00:00+08', 'workshop', '["智能健康","行为干预","数字疗法"]', 92),
  ('agenda_04', 'event_2026_design', '脑机接口与情绪镜像反馈沙龙：前沿学者碰头会', '陈翰林 博士 / 董天教授', '3层 · 脑神经前沿沙龙', '2026-06-03 17:15:00+08', '2026-06-03 18:30:00+08', 'salon', '["智能健康","实体交互","认知负荷"]', 89)
on conflict (id) do update set
  title = excluded.title,
  speaker = excluded.speaker,
  venue = excluded.venue,
  start_at = excluded.start_at,
  end_at = excluded.end_at,
  type = excluded.type,
  tags = excluded.tags,
  hot_score = excluded.hot_score;

insert into session_subscriptions (id, event_id, user_id, session_id, reminder_enabled)
values
  ('sub_me_03', 'event_2026_design', 'user_me', 'agenda_03', true),
  ('sub_chen_04', 'event_2026_design', 'user_chen', 'agenda_04', true),
  ('sub_lin_02', 'event_2026_design', 'user_lin', 'agenda_02', true),
  ('sub_marcus_01', 'event_2026_design', 'user_marcus', 'agenda_01', true),
  ('sub_zhou_03', 'event_2026_design', 'user_zhou', 'agenda_03', true),
  ('sub_liu_03', 'event_2026_design', 'user_liu', 'agenda_03', true),
  ('sub_zhao_03', 'event_2026_design', 'user_zhao', 'agenda_03', true)
on conflict (event_id, user_id, session_id) do update set reminder_enabled = excluded.reminder_enabled;

insert into match_recommendations (id, event_id, user_id, target_user_id, score, reasons, icebreaker, status)
values
  ('rec_me_chen', 'event_2026_design', 'user_me', 'user_chen', 96, '["共同关注智能健康","共同关注交互设计","学术模型与服务设计实践互补"]', '你们都关注智能健康，可以从情绪反馈如何降低慢病干预的认知负荷聊起。', 'new'),
  ('rec_me_zhou', 'event_2026_design', 'user_me', 'user_zhou', 98, '["共同关注智能健康","项目合作目标一致","企业试点资源与体验设计能力互补"]', '可以问问数字疗法项目中，最需要设计介入的依从性断点在哪里。', 'want_to_meet'),
  ('rec_me_zhao', 'event_2026_design', 'user_me', 'user_zhao', 92, '["共同关注行为干预","同样适合小范围深聊","游戏化机制可补充健康服务设计"]', '你们可以从游戏化机制如何缓冲健康行为负反馈聊起。', 'new'),
  ('rec_me_lin', 'event_2026_design', 'user_me', 'user_lin', 89, '["共同关注服务设计","共同关注行为干预","导师请教与项目经验可形成互补"]', '可以请她分享社区慢病调研中的真实阻力，再交流服务触点设计。', 'saved'),
  ('rec_me_liu', 'event_2026_design', 'user_me', 'user_liu', 85, '["共同关注智能健康","硬件资源与服务设计能力互补","共同参与数字健康工作坊"]', '可以从柔性传感器如何变成温暖的服务触点聊起。', 'new')
on conflict (event_id, user_id, target_user_id) do update set
  score = excluded.score,
  reasons = excluded.reasons,
  icebreaker = excluded.icebreaker,
  status = excluded.status;

insert into connection_events (id, event_id, from_user_id, to_user_id, status, note, meeting_time, meeting_location)
values
  ('conn_zhou_me', 'event_2026_design', 'user_zhou', 'user_me', 'want_to_meet', '思丝你好，看到你们项目有丰富的行为干预落地，希望能沟通合作。', '15:30 下午茶歇', '2层学术沙龙区')
on conflict (id) do update set
  status = excluded.status,
  note = excluded.note,
  meeting_time = excluded.meeting_time,
  meeting_location = excluded.meeting_location;

insert into interaction_posts (id, event_id, user_id, type, content, session_id, topic, anonymous, likes)
values
  ('post_01', 'event_2026_design', 'user_me', 'viewpoint', '非常赞同下午工作坊中老师说的“最有效的心智摩擦在日常高频小举措中得到中和”。大健康依从性确实不是靠突击大任务完成的。', 'agenda_03', '行为干预', false, 8),
  ('post_02', 'event_2026_design', 'user_chen', 'question', '围绕作品《触觉皮肤》，具身微敏度材料在大健康物理交互中，是否能比纯视觉 APP 提供更好的长效情感连结？', 'agenda_03', '具身交互', false, 24),
  ('post_03', 'event_2026_design', 'user_marcus', 'viewpoint', '智能座舱的多模态投射不只是娱乐，它天然形成了人机之间的信任回路。', 'agenda_01', '多模态感知', false, 12)
on conflict (id) do update set
  type = excluded.type,
  content = excluded.content,
  session_id = excluded.session_id,
  topic = excluded.topic,
  anonymous = excluded.anonymous,
  likes = excluded.likes;

insert into interaction_replies (id, post_id, user_id, content)
values
  ('reply_01', 'post_01', 'user_chen', '完全正确，微习惯成自然，设计需要搭建无阻碍的物理和情绪缓冲垫。'),
  ('reply_02', 'post_02', 'user_liu', '我们测试柔性振动薄膜时发现，弱节律反馈比屏幕通知更容易被接受。')
on conflict (id) do update set content = excluded.content;

insert into polls (id, event_id, session_id, question, options)
values
  ('poll_01', 'event_2026_design', 'agenda_03', '你认为居家无感知慢性病管理中，最大的服务核心摩擦点在哪里？', '[{"key":"A","text":"传感器在复杂日常生活场景拾取的时空迟滞"},{"key":"B","text":"老龄群体的长效自主依从意愿与心理衰减"},{"key":"C","text":"敏感生物数据收集引发的隐私不安"}]')
on conflict (id) do update set
  question = excluded.question,
  options = excluded.options;

insert into poll_votes (id, poll_id, user_id, option_key)
values
  ('vote_chen', 'poll_01', 'user_chen', 'B'),
  ('vote_lin', 'poll_01', 'user_lin', 'B'),
  ('vote_marcus', 'poll_01', 'user_marcus', 'A'),
  ('vote_zhou', 'poll_01', 'user_zhou', 'B'),
  ('vote_liu', 'poll_01', 'user_liu', 'C')
on conflict (poll_id, user_id) do update set option_key = excluded.option_key;

insert into topic_groups (id, event_id, name, description, tags)
values
  ('group_health', 'event_2026_design', '智能健康与行为干预研究群', '面向会后继续讨论智能健康、慢病依从和服务触点的同频小组。', '["智能健康","行为干预","服务设计"]'),
  ('group_community', 'event_2026_design', '社区微循环服务设计共创营', '讨论社区慢病服务、老龄化和社会创新的会后小组。', '["社区营造","老龄化问题","社会创新"]'),
  ('group_sensor', 'event_2026_design', '柔性传感与具身交互物理圈', '连接硬件、工业设计与体验设计的跨界小组。', '["智能硬件","实体交互","多感官具身智能"]')
on conflict (id) do update set
  name = excluded.name,
  description = excluded.description,
  tags = excluded.tags;

insert into topic_group_members (id, group_id, user_id)
values
  ('gm_health_me', 'group_health', 'user_me'),
  ('gm_health_chen', 'group_health', 'user_chen'),
  ('gm_health_zhou', 'group_health', 'user_zhou'),
  ('gm_community_lin', 'group_community', 'user_lin'),
  ('gm_sensor_liu', 'group_sensor', 'user_liu')
on conflict (group_id, user_id) do nothing;

insert into topic_group_messages (id, group_id, user_id, content)
values
  ('msg_01', 'group_health', 'user_chen', '各位同仁，依从模型资料我会整理到群里，欢迎继续讨论。'),
  ('msg_02', 'group_health', 'user_zhou', '我们本周有一个数字疗法试点项目，欢迎设计师参与共创。'),
  ('msg_03', 'group_community', 'user_lin', '大家对慢病依从性里的邻里参与怎么看？'),
  ('msg_04', 'group_sensor', 'user_liu', '欢迎来 B3 展位提批评意见，硬件很需要被写进服务故事。')
on conflict (id) do update set content = excluded.content;

insert into feedback (id, event_id, user_id, rating, topic_feedback, feature_feedback)
values
  ('fb_me', 'event_2026_design', 'user_me', 5, '智能健康议题非常聚焦', '同频推荐降低了破冰压力'),
  ('fb_lin', 'event_2026_design', 'user_lin', 5, '社区健康议题很有启发', '希望会后小组持续开放'),
  ('fb_zhou', 'event_2026_design', 'user_zhou', 4, '数字疗法工作坊很有价值', '希望连接状态更清晰')
on conflict (id) do update set
  rating = excluded.rating,
  topic_feedback = excluded.topic_feedback,
  feature_feedback = excluded.feature_feedback;
