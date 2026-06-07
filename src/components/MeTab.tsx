import React, { useState, useMemo } from 'react';
import { 
  User, Copy, Check, MessageSquare, Flame, Ticket, Users, FileText, SendHorizontal, 
  ExternalLink, Sparkles, Shield, Bookmark, RefreshCw, ChevronRight, Share2, Award 
} from 'lucide-react';
import { Participant, ResonanceCohort } from '../types';

interface MeTabProps {
  myProfile: Participant;
  participants: Participant[];
  resonanceCohorts: ResonanceCohort[];
  setResonanceCohorts: React.Dispatch<React.SetStateAction<ResonanceCohort[]>>;
  bookmarkedIds: string[];
  handleToggleBookmark: (id: string, name: string) => void;
  setSelectedUser: (u: Participant | null) => void;
  selectedCohortId: string | null;
  setSelectedCohortId: (id: string | null) => void;
  cohortChatMsgText: string;
  setCohortChatMsgText: (t: string) => void;
  handleSendCohortMessage: (cohortId: string) => void;
  onTriggerToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onAddLog: (message: string, type: 'connect_request' | 'connect_success' | 'explore_match' | 'join_cohort') => void;
}

export default function MeTab({
  myProfile,
  participants,
  resonanceCohorts,
  setResonanceCohorts,
  bookmarkedIds,
  handleToggleBookmark,
  setSelectedUser,
  selectedCohortId,
  setSelectedCohortId,
  cohortChatMsgText,
  setCohortChatMsgText,
  handleSendCohortMessage,
  onTriggerToast,
  onAddLog
}: MeTabProps) {
  const [meSubTab, setMeSubTab] = useState<'contacts' | 'cohorts'>('contacts');
  
  // Privacy checklist
  const [privacySettings, setPrivacySettings] = useState({
    beaconVisible: true,
    mutualWeidVisible: true,
    recommendVisible: true,
  });

  // Derived Connected List
  const connectedContacts = useMemo(() => {
    return participants.filter(p => p.connectionStatus === 'connected');
  }, [participants]);

  // Bookmarked Items
  const savedAttendees = useMemo(() => {
    return participants.filter(p => bookmarkedIds.includes(p.id) && p.connectionStatus !== 'connected');
  }, [participants, bookmarkedIds]);

  const handleCopyWeID = (name: string, weid: string) => {
    onTriggerToast(`📋 已将【${name}】的学术微信号（${weid}）收录剪贴板。加她聊聊吧！`, 'success');
  };

  const handleToggleSetting = (key: keyof typeof privacySettings, name: string) => {
    setPrivacySettings(prev => {
      const nextVal = !prev[key];
      onTriggerToast(
        nextVal ? `🟢 安全设置：“${name}” 已开启。系统时刻守护您的隐私！` : `🛡️ 安全设置：“${name}” 已关闭`,
        'success'
      );
      return { ...prev, [key]: nextVal };
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* 1. PERSONAL PROFILE CARD (ME镜像 & 个人名片) */}
      <div className="px-5 pt-4 pb-2 shrink-0">
        <div className="bg-gradient-to-tr from-rose-500 via-pink-600 to-indigo-650 rounded-3xl p-5 text-white shadow-md relative overflow-hidden flex flex-col justify-between border border-white/25">
          <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-400/20 rounded-full blur-2xl"></div>

          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl bg-white/20 border border-white/25 flex items-center justify-center font-bold text-sm text-white font-mono backdrop-blur-md overflow-hidden">
                {myProfile.avatarUrl ? (
                  <img src={myProfile.avatarUrl} alt="Me" className="h-10 w-10 object-cover" referrerPolicy="no-referrer" />
                ) : (
                  '思'
                )}
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-tight">{myProfile.name}</h3>
                <span className="text-[8px] text-zinc-200 uppercase font-mono block opacity-90">{myProfile.institution}</span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-[8px] bg-white/10 border border-white/20 p-1 rounded-md">
              📍 {myProfile.city}
            </div>
          </div>

          <div className="mb-3 space-y-2">
            <div>
              <span className="text-[8.5px] uppercase font-bold text-zinc-300 block font-mono">研究方向：</span>
              <div className="flex flex-wrap gap-1 mt-1 font-mono">
                {myProfile.designDirections.map(dir => (
                  <span key={dir} className="bg-white/15 px-1.5 py-0.5 rounded text-[10px] font-semibold">
                    # {dir}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[8.5px] uppercase font-bold text-zinc-300 block font-mono">关注标签：</span>
              <div className="flex flex-wrap gap-1 mt-1 font-mono">
                {myProfile.interestTags.map(tag => (
                  <span key={tag} className="bg-white/10 px-1.5 py-0.5 rounded text-[10px] font-semibold">
                    # {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>


        </div>
      </div>

      {/* 2. SUB-TAB SELECTOR inside ME */}
      <div className="px-5 py-1.5 shrink-0">
        <div className="flex bg-zinc-100 p-1 rounded-2xl gap-0.5 select-none">
          {(['contacts', 'cohorts'] as const).map(tab => (
            <button
              key={tab}
              id={`me-subtab-${tab}`}
              onClick={() => setMeSubTab(tab)}
              className={`flex-1 text-[10px] font-bold py-1.5 rounded-xl transition-all cursor-pointer ${
                meSubTab === tab 
                  ? 'bg-white shadow-xs text-indigo-700' 
                  : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              {tab === 'contacts' && '📇 同频连接'}
              {tab === 'cohorts' && '👥 社群'}
            </button>
          ))}
        </div>
      </div>

      {/* VIEW MODULE A: CONTACTS AND BOOKMARKS */}
      {meSubTab === 'contacts' && (
        <div className="flex-1 p-5 space-y-4 overflow-y-auto no-scrollbar pb-10">
          
          {/* A1. BOTH PARTY REFLECTED ACCEPTED RELATIONSHIPS */}
          <div>
            <h4 className="text-[10px] font-bold font-mono text-indigo-600 block pb-1 border-b border-zinc-100 mb-2.5 uppercase">
              ✦ 已连接参会者
            </h4>

            {connectedContacts.length === 0 ? (
              <div className="bg-slate-50 border border-dashed border-zinc-150 p-4 text-center rounded-3xl" id="no-mutual-contacts">
                <Users className="h-5.5 w-5.5 text-zinc-300 mx-auto mb-1.5" />
                <span className="text-[10px] font-bold text-zinc-700 block">尚未连接参会者</span>
                <p className="text-[8.5px] text-zinc-400 mt-1 max-w-[220px] mx-auto leading-normal">
                  一旦双方都点头通过连接，彼此的微信/学术微信号将在此处无缝解锁，让学术讨论继续同频。
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {connectedContacts.map(p => (
                  <div key={p.id} className="bg-white rounded-3xl p-3.5 border border-zinc-100 shadow-3xs hover:border-zinc-200 transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <div 
                        className="flex gap-2.5 items-center cursor-pointer"
                        onClick={() => setSelectedUser(p)}
                      >
                        <div className={`h-8 w-8 rounded-lg bg-gradient-to-tr ${p.avatarGradient} text-white font-mono font-bold text-xs flex items-center justify-center overflow-hidden`}>
                          {p.avatarUrl ? (
                            <img src={p.avatarUrl} alt={p.name} className="h-8 w-8 object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            p.avatarInitials
                          )}
                        </div>
                        <div>
                          <h5 className="text-[10.5px] font-bold text-zinc-800 flex items-center gap-1 ready-connected">
                            {p.name}
                            <span className="bg-emerald-50 text-emerald-800 font-bold px-1.5 py-0.2 rounded text-[7px]">已同频</span>
                          </h5>
                          <span className="text-[8.5px] text-zinc-400 block mt-0.5">{p.institution} | {p.position}</span>
                        </div>
                      </div>

                      <span className="text-[10px] text-indigo-650 font-mono font-bold bg-indigo-50/50 py-0.5 px-2 rounded-lg">
                        {p.resonanceScore}%
                      </span>
                    </div>

                    <div className="bg-slate-50/50 rounded-2xl p-2 border border-zinc-100 flex items-center justify-between text-[9px] font-mono mt-1">
                      <span className="text-zinc-500">联系方式: <strong className="text-zinc-850 font-bold">{p.exchangeContact}</strong></span>
                      <button
                        onClick={() => handleCopyWeID(p.name, p.exchangeContact)}
                        className="p-1 px-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-[8px] flex items-center gap-0.5"
                      >
                        <Copy className="h-2.5 w-2.5" />
                        复制微信号
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* A2. BOOKMARKED PROFILE ARCHIVES */}
          <div>
            <h4 className="text-[10px] font-bold font-mono text-zinc-400 block pb-1 border-b border-zinc-100 mb-2.5 uppercase">
              ✦ 名片收藏夹
            </h4>

            {savedAttendees.length === 0 ? (
              <p className="text-[9.5px] text-zinc-400 py-3.5 text-center bg-white rounded-2xl border border-zinc-150/40">
                暂存名片夹暂时为空。在“连接模块”里收藏的卡片会妥善放入此处。
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {savedAttendees.map(p => (
                  <div 
                    key={p.id}
                    id={`bookmark-card-${p.id}`}
                    onClick={() => setSelectedUser(p)}
                    className="bg-white rounded-3xl p-3 border border-zinc-100 shadow-3xs hover:border-zinc-200 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex gap-2 items-center mb-1.5">
                        <div className={`h-6 w-6 rounded-md bg-gradient-to-tr ${p.avatarGradient} text-white font-mono font-bold text-[9px] flex items-center justify-center shrink-0 overflow-hidden`}>
                          {p.avatarUrl ? (
                            <img src={p.avatarUrl} alt={p.name} className="h-6 w-6 object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            p.avatarInitials
                          )}
                        </div>
                        <span className="font-bold text-zinc-805 text-[10px] leading-none shrink-0">{p.name}</span>
                      </div>
                      <span className="text-[8.5px] text-zinc-450 block truncate">{p.institution}</span>
                      <span className="text-[8px] text-indigo-500 font-mono font-bold uppercase mt-1 block">同频共振: {p.resonanceScore}%</span>
                    </div>

                    <div className="flex gap-1.5 mt-2 pt-2 border-t border-zinc-50 items-center justify-between text-[8px] font-mono">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleBookmark(p.id, p.name);
                        }}
                        className="text-zinc-400 hover:text-red-500"
                      >
                        移除
                      </button>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedUser(p);
                          if (p.connectionStatus === 'none' || p.connectionStatus === 'rejected') {
                            // Trigger connect modal
                          }
                        }}
                        className="text-indigo-600 font-bold hover:underline"
                      >
                        发起连接
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* A3. INTEL REPORT CAPABILITIES WIDGET */}
          <div 
            onClick={() => {
              onTriggerToast('📊 AI 关系报告：李思丝，您共建立 3 次同频连接，94% 慢病服务依从匹配率，100% 同德协作互感！重点跟进周美兰专家与陈教授。', 'info');
              onAddLog('生成学术报告：您获取了今日参会的学术镜像关系投测成果白皮书。', 'join_cohort');
            }}
            className="bg-zinc-900 border border-zinc-800 text-white rounded-3xl p-4 shadow-md flex items-center justify-between gap-3 cursor-pointer select-none"
          >
            <div>
              <span className="text-[8.5px] font-mono font-bold text-indigo-300 block tracking-wider uppercase">📊 会议智能总结报告</span>
              <h4 className="text-xs font-bold font-sans mt-0.5">我的参会关系报告</h4>
              <p className="text-[9px] text-zinc-400 mt-1">查看大会在糖尿病大健康、慢病依从性上为您沉淀的研究关系资产地图。 ➔</p>
            </div>
            <span className="text-xl shrink-0">📊</span>
          </div>

          {/* A4. PRIVACY CHECKBOX LISTING PANEL */}
          <div className="bg-white rounded-3xl p-4 border border-zinc-100 space-y-3 shadow-5xs">
            <span className="text-[10px] font-bold text-slate-805 flex items-center gap-1">
              <Shield className="h-3.5 w-3.5 text-indigo-600 inline" />
              隐私与可见设置
            </span>

            <div className="space-y-2 text-[9.5px]">
              <label className="flex items-center justify-between cursor-pointer p-1 rounded-lg hover:bg-zinc-50 select-none">
                <span className="text-zinc-650 font-sans">
                  无感知蓝牙匿名信标可见（支持热力客流监测）
                </span>
                <input
                  type="checkbox"
                  checked={privacySettings.beaconVisible}
                  onChange={() => handleToggleSetting('beaconVisible', '蓝牙信标匿名可见')}
                  className="h-3.5 w-3.5 accent-indigo-605"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer p-1 rounded-lg hover:bg-zinc-50 select-none">
                <span className="text-zinc-655 font-sans">
                  双向精确照映合拍才可见 学术微信号
                </span>
                <input
                  type="checkbox"
                  checked={privacySettings.mutualWeidVisible}
                  onChange={() => handleToggleSetting('mutualWeidVisible', '双向对称可见微信')}
                  className="h-3.5 w-3.5 accent-indigo-605"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer p-1 rounded-lg hover:bg-zinc-50 select-none">
                <span className="text-zinc-655 font-sans">
                  自动将我的 ME 镜像加入学术方向高频推荐名单
                </span>
                <input
                  type="checkbox"
                  checked={privacySettings.recommendVisible}
                  onChange={() => handleToggleSetting('recommendVisible', '推荐榜常驻可见化')}
                  className="h-3.5 w-3.5 accent-indigo-605"
                />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* VIEW MODULE B: RESOUNDING ACADEMIC COHORTS / GROUPS */}
      {meSubTab === 'cohorts' && (
        <div className="flex-1 flex flex-col min-h-0">
          {selectedCohortId ? (
            /* DETAILED CHATROOM INTERFACE OVERLAY inside cohorts */
            (() => {
              const ch = resonanceCohorts.find(c => c.id === selectedCohortId);
              if (!ch) return null;

              return (
                <div className="flex-1 flex flex-col min-h-0 bg-slate-50">
                  {/* Chatroom top bar header */}
                  <div className="bg-white border-b border-zinc-100 p-3 flex justify-between items-center px-4 shrink-0">
                    <button 
                      onClick={() => setSelectedCohortId(null)}
                      className="text-indigo-600 text-[10px] font-bold font-mono cursor-pointer"
                    >
                      ← 退出社群频道
                    </button>
                    <span className="text-center font-bold text-zinc-900 text-[10.5px] truncate max-w-[180px]">
                      {ch.name}
                    </span>
                    <span className="text-[8.5px] font-mono text-zinc-400 font-bold">{ch.membersCount}人学者组</span>
                  </div>

                  {/* Messages flow scrollbox */}
                  <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
                    <div className="bg-amber-100/40 text-amber-900 rounded-2xl p-2.5 text-[8.5px] leading-relaxed border border-amber-500/10 text-center uppercase font-mono">
                      ⚠️ AI 镜像学术共组通道：会议结束后14天内群聊有效且会永久备份。
                    </div>

                    {ch.activeMessages.map(m => {
                      const isMe = m.senderName.includes('我');
                      
                      return (
                        <div key={m.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} space-y-0.5`}>
                          <span className="text-[8.5px] text-zinc-400 font-mono scale-95">{m.senderName} · {m.timestamp}</span>
                          <div className={`p-2.5 max-w-[240px] text-[10px] leading-relaxed ${
                            isMe 
                              ? 'bg-indigo-600 text-white rounded-l-2xl rounded-tr-2xl shadow-3xs' 
                              : 'bg-white text-zinc-750 border border-zinc-100 rounded-r-2xl rounded-tl-2xl'
                          }`}>
                            {m.message}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Attachment downloadable file assets */}
                  {ch.featuredMaterials && ch.featuredMaterials.length > 0 && (
                    <div className="bg-indigo-100/10 border-t border-indigo-100/20 px-4 py-2 shrink-0">
                      <span className="text-[8px] text-indigo-700 font-mono font-bold block pb-1 border-b border-dashed border-indigo-100/20 uppercase">
                        📦 共享学术共创资源包 ({ch.featuredMaterials.length})
                      </span>
                      <div className="space-y-1 mt-1">
                        {ch.featuredMaterials.map(f => (
                          <div key={f.title} className="flex justify-between items-center text-[9px] font-mono">
                            <span className="text-zinc-650 truncate max-w-[200px]">📄 {f.title} ({f.size})</span>
                            <button
                              onClick={() => {
                                onTriggerToast(`📂 学术资源包 [${f.title.substring(0, 10)}...] 启动下载同步中...`, 'success');
                                onAddLog(`下载资源：您下载了群共享学术文档《${f.title}》。`, 'explore_match');
                              }}
                              className="text-indigo-655 font-bold hover:underline flex items-center gap-0.5"
                            >
                              下载 <ExternalLink className="h-2.5 w-2.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Text Messaging editor */}
                  <div className="bg-white border-t border-zinc-100 p-2 px-3 flex gap-2 items-center shrink-0">
                    <input
                      type="text"
                      value={cohortChatMsgText}
                      onChange={(e) => setCohortChatMsgText(e.target.value)}
                      placeholder="发送你的学术感言、研究意向或论文链接..."
                      className="flex-1 bg-zinc-50 border border-zinc-100 rounded-xl p-2 px-3 text-[10px] outline-none focus:bg-white focus:border-indigo-200"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleSendCohortMessage(ch.id);
                        }
                      }}
                    />
                    <button
                      onClick={() => handleSendCohortMessage(ch.id)}
                      className="p-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl cursor-pointer"
                    >
                      <SendHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })()
          ) : (
            /* COHORT DIRECTORIES GRID LIST */
            <div className="flex-1 p-5 space-y-4 overflow-y-auto no-scrollbar pb-10">
              <span className="text-[8.5px] font-mono font-bold uppercase text-zinc-400 tracking-wider block">
                ✦ AI 会后学术同频沉淀社群频道
              </span>

              <div className="space-y-3">
                {resonanceCohorts.map(cohort => (
                  <div
                    key={cohort.id}
                    id={`cohort-bar-${cohort.id}`}
                    onClick={() => {
                      setSelectedCohortId(cohort.id);
                      onAddLog(`进入共创通道：您加入群【${cohort.name.substring(2, 10)}】，开启同行探讨。`, 'explore_match');
                    }}
                    className="bg-white rounded-3xl p-4 border border-zinc-100 hover:border-indigo-100 transition-all cursor-pointer shadow-3xs flex flex-col justify-between"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="space-y-0.5 pr-2">
                        <span className="text-[7.5px] bg-indigo-50 border border-indigo-100/20 text-indigo-700 font-mono font-semibold px-2 py-0.2 rounded inline-block">
                          {cohort.id === 'cohort_01' ? 'AI 大健康大同盟' : '具身物理触感专研'}
                        </span>
                        <h4 className="text-xs font-bold text-zinc-805 mt-1">{cohort.name}</h4>
                      </div>
                      
                      <span className="text-[8.5px] text-zinc-400 font-mono font-bold leading-none shrink-0 text-right">
                        {cohort.membersCount} 成员
                      </span>
                    </div>

                    <div className="bg-zinc-50 p-2.5 rounded-2xl text-[9px] text-zinc-550 border border-zinc-50 flex justify-between items-center">
                      <span className="truncate max-w-[190px]">
                        🔊 最新学术发言: <strong className="text-zinc-700 font-medium">{cohort.activeMessages[cohort.activeMessages.length - 1]?.message}</strong>
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
