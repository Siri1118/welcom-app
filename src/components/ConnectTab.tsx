import React, { useState, useMemo } from 'react';
import { Search, X, Bookmark, Compass, Sparkles, Clock, Check, Calendar, HelpCircle, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import { Participant } from '../types';

interface ConnectTabProps {
  participants: Participant[];
  bookmarkedIds: string[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedTag: string;
  setSelectedTag: (t: string) => void;
  displayRecommendedList: Participant[];
  handleToggleBookmark: (id: string, name: string) => void;
  setSelectedUser: (u: Participant | null) => void;
  setShowConnectModal: (b: boolean) => void;
  handleApproveIncoming: () => void;
  handleDeclineIncoming: () => void;
  onTriggerToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export default function ConnectTab({
  participants,
  bookmarkedIds,
  searchQuery,
  setSearchQuery,
  selectedTag,
  setSelectedTag,
  displayRecommendedList,
  handleToggleBookmark,
  setSelectedUser,
  setShowConnectModal,
  handleApproveIncoming,
  handleDeclineIncoming,
  onTriggerToast
}: ConnectTabProps) {
  const [connectSubTab, setConnectSubTab] = useState<'explore' | 'feed'>('explore');

  // Filter tag selections for explore screen
  const filterTags = ['全部', '服务设计', '交互设计', 'AI 健康', '用户研究', '体验设计', '品牌设计'];

  // AI Icebreaker topics list
  const icebreakersPool = [
    { id: 'ib_1', text: '“您觉得当前居家数字疗法，如何通过服务路径设计提升老龄慢病依从粘性？”', type: 'AI · 慢性依从高频词' },
    { id: 'ib_2', text: '“对多通道交互（触觉/视觉/听觉同步反馈）在老龄无感知看护设备里的应用，有什么落地阻力吗？”', type: 'AI · 感知交互硬核切入' },
    { id: 'ib_3', text: '“如何将非侵入性物理监测装置采集的数据，在保护患者匿名隐私的情况下提炼可解释标签？”', type: 'AI · 隐私算法碰撞' },
  ];

  const handleCopyIcebreaker = (text: string) => {
    // In iframe context fallback copy toast
    onTriggerToast('📋 破冰学术金句已成功拷贝！探望对方并在对话框里输入吧。', 'success');
  };

  const incomingZhou = useMemo(() => {
    return participants.find(p => p.id === 'user_zhou' && p.connectionStatus === 'pending');
  }, [participants]);

  const outboxPending = useMemo(() => {
    return participants.filter(p => p.connectionStatus === 'pending' && p.id !== 'user_zhou');
  }, [participants]);

  return (
    <div className="flex flex-col h-full">
      {/* Top switch selector */}
      <div className="px-5 pt-4 pb-2 shrink-0">
        <div className="flex bg-zinc-100 p-1 rounded-2xl gap-0.5 select-none">
          {(['explore', 'feed'] as const).map(tab => (
            <button
              key={tab}
              id={`connect-subtab-${tab}`}
              onClick={() => setConnectSubTab(tab)}
              className={`flex-1 text-[10.5px] font-bold py-1.5 rounded-xl transition-all cursor-pointer ${
                connectSubTab === tab 
                  ? 'bg-white shadow-xs text-indigo-700' 
                  : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              {tab === 'explore' && '🔍 探见同频同行'}
              {tab === 'feed' && `会面交流 (${incomingZhou ? '1' : '0'})`}
            </button>
          ))}
        </div>
      </div>

      {/* VIEW PANEL 1: EXPLORE DISCOVER LIST */}
      {connectSubTab === 'explore' && (
        <div className="flex-1 flex flex-col min-h-0">
          {/* Top search & Filter Sticky Bar */}
          <div className="bg-white border-b border-zinc-100 px-5 py-3 space-y-2.5 shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
              <input
                type="text"
                placeholder="按姓名/机构/研究方向快捷检索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-zinc-100/60 rounded-xl text-[10px] text-zinc-700 placeholder-zinc-400 focus:outline-none focus:border-indigo-600 transition-all font-sans"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="h-3 w-3 text-zinc-400" />
                </button>
              )}
            </div>

            {/* Horizontal Filter tag list */}
            <div className="flex gap-2 overflows overflow-x-auto no-scrollbar py-1">
              {filterTags.map((tag) => (
                <button
                  key={tag}
                  id={`filter-tag-${tag}`}
                  onClick={() => setSelectedTag(tag)}
                  className={`shrink-0 py-1 px-3 text-[9px] font-bold rounded-lg transition-all ${
                    selectedTag === tag
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-205'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable list */}
          <div className="flex-1 p-5 space-y-3.5 overflow-y-auto no-scrollbar pb-10">
            <div className="flex justify-between items-center text-[9px] text-zinc-400 font-mono font-bold uppercase">
              <span>共振关系名单</span>
              <span>看见 {displayRecommendedList.length} 位学术镜像</span>
            </div>

            {displayRecommendedList.length === 0 ? (
              <div className="text-center py-12 px-6">
                <HelpCircle className="h-8 w-8 text-zinc-300 mx-auto mb-2" />
                <span className="text-xs font-semibold text-zinc-800 block">未探索到相关镜像匹配</span>
                <span className="text-[10px] text-zinc-400 block mt-1">请尝试清空关键词或检索其他标签方向</span>
              </div>
            ) : (
              displayRecommendedList.map((p) => {
                const isConnected = p.connectionStatus === 'connected';
                const isPending = p.connectionStatus === 'pending';
                
                return (
                  <div
                    key={p.id}
                    id={`explore-candidate-${p.id}`}
                    onClick={() => setSelectedUser(p)}
                    className="bg-white rounded-3xl p-4 border-2 border-indigo-100 shadow-3xs hover:border-indigo-200 hover:shadow-2xs transition-all cursor-pointer relative"
                  >
                    <div className="flex justify-between items-start mb-2.5">
                      <div className="flex gap-2.5">
                        <div className={`h-8 w-8 rounded-lg bg-gradient-to-tr ${p.avatarGradient} text-white font-bold text-xs flex items-center justify-center font-mono shadow-3xs overflow-hidden`}>
                          {p.avatarUrl ? (
                            <img src={p.avatarUrl} alt={p.name} className="h-8 w-8 object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            p.avatarInitials
                          )}
                        </div>
                        <div>
                          <span className="bg-slate-100 text-slate-800 font-bold px-1.5 py-0.2 text-[7.5px] rounded-sm font-mono inline-block">
                            {p.role}
                          </span>
                          <h4 className="text-xs font-bold text-zinc-850 mt-1">{p.name}</h4>
                        </div>
                      </div>

                      <div className="flex flex-col items-end">
                        <span className="text-[10px] text-indigo-600 font-bold font-mono block">
                          {p.resonanceScore}% 共振
                        </span>
                        {/* Bookmark button moved under the percentage */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleBookmark(p.id, p.name);
                          }}
                          className="mt-1 p-1 px-1.5 bg-zinc-50 hover:bg-slate-100 text-zinc-400 hover:text-indigo-600 rounded-lg transition-all border border-zinc-100"
                        >
                          <Bookmark className={`h-3 w-3 ${bookmarkedIds.includes(p.id) ? 'fill-indigo-600 text-indigo-600' : ''}`} />
                        </button>
                      </div>
                    </div>

                    <p className="text-[9.5px] text-zinc-400 font-sans mb-2.5">
                      {p.institution} • {p.position}
                    </p>

                    <div className="flex justify-between items-center pt-2 border-t border-zinc-50 text-[10px]">
                      <span className="text-zinc-400 font-sans text-[8px]">
                        📍 {p.city} | 关注: {p.interestTags.slice(0, 2).map(t => `#${t}`).join(' ')}
                      </span>

                      <div className="flex gap-2 items-center">
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedUser(p);
                            if (!isConnected && !isPending) {
                              setShowConnectModal(true);
                            }
                          }}
                          disabled={isConnected || isPending}
                          whileHover={isConnected || isPending ? undefined : { scale: 1.05 }}
                          whileTap={isConnected || isPending ? undefined : { scale: 1.12 }}
                          transition={{ type: "spring", stiffness: 400, damping: 15 }}
                          className={`py-1 px-2.5 text-[8.5px] font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                            isConnected 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : isPending
                                ? 'bg-amber-100 text-amber-800 animate-pulse'
                                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                          }`}
                        >
                          {isConnected ? '已达成镜像' : isPending ? '待响应' : '发起连接'}
                        </motion.button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* VIEW PANEL 2: RECEIVED AND SENT CARDS + ICEBREAKERS */}
      {connectSubTab === 'feed' && (
        <div className="flex-1 p-5 space-y-4 overflow-y-auto no-scrollbar pb-10">
          
          {/* 1. RECEIVED PENDING INVITATIONS FROM OTHER GUESTS */}
          <div>
            <h4 className="text-[10px] font-bold font-mono text-zinc-400 block pb-1 border-b border-zinc-100 mb-2.5 uppercase">
              收到一次连接请求
            </h4>

            {incomingZhou ? (
              <div className="bg-amber-500/5 border border-amber-500/20 rounded-3xl p-4 space-y-3 shadow-3xs">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping"></span>
                    <span className="text-[9.5px] font-bold text-amber-805 font-mono">对方对您发送了连接请求</span>
                  </div>
                  <span className="text-[8.5px] text-zinc-400 font-mono">10分钟前</span>
                </div>

                <div className="flex gap-2.5 items-center">
                  <div className="h-8 w-8 rounded-lg bg-amber-500 text-white font-bold flex items-center justify-center font-mono text-xs shrink-0 overflow-hidden">
                    {incomingZhou.avatarUrl ? (
                      <img src={incomingZhou.avatarUrl} alt={incomingZhou.name} className="h-8 w-8 object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      incomingZhou.avatarInitials
                    )}
                  </div>
                  <div className="text-[10px]">
                    <span className="font-bold text-zinc-900">{incomingZhou.name}</span> ({incomingZhou.institution} · 核心高管)
                    <p className="text-[8px] text-zinc-400 mt-0.5">关系共振度：<strong className="text-indigo-600 font-bold">{incomingZhou.resonanceScore}% (高合拍)</strong></p>
                  </div>
                </div>

                <p className="bg-white p-2.5 rounded-2xl border border-amber-100 text-[10px] text-zinc-550 border-dashed leading-relaxed italic">
                  “思丝你好，我们智镜在慢性行为依从上有成熟的落地。看到你的项目是居家健康行为反馈，下午我们在 AIGC 碰面交流，期待合作。”
                </p>

                <div className="grid grid-cols-2 gap-2 mt-2 pt-0.5 font-mono text-xs">
                  <button 
                    onClick={handleDeclineIncoming}
                    className="py-1.5 px-3 bg-zinc-100 text-zinc-650 hover:bg-zinc-200 text-[10px] font-bold rounded-xl transition-all"
                  >
                    稍后暂缓
                  </button>
                  <button 
                    onClick={handleApproveIncoming}
                    className="py-1.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-[10px] font-bold text-white rounded-xl transition-all shadow-3xs"
                  >
                    接受照应 (Accept)
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-[10px] text-zinc-400 py-3 text-center bg-white rounded-3xl border border-zinc-100 font-sans">
                目前收件卡盒为空，在会中保持活跃时会有学者向您发射反光愿望哦。
              </p>
            )}
          </div>

          {/* 2. OUTBOX INVITATIONS (Our request pending approval) */}
          <div>
            <h4 className="text-[10px] font-bold font-mono text-zinc-400 block pb-1 border-b border-zinc-100 mb-2.5 uppercase">
              ✦ 正在等待对方照应 (Outbox Pending)
            </h4>

            {outboxPending.length === 0 ? (
              <p className="text-[10px] text-zinc-400 py-3.5 text-center bg-white rounded-2xl border border-zinc-100 font-sans">
                目前发件箱为空。可在上方【探见同频】里，选择感兴趣的学者卡片，投射碰面邀请。
              </p>
            ) : (
              <div className="space-y-2">
                {outboxPending.map(p => (
                  <div key={p.id} className="bg-white rounded-2xl p-3 border border-zinc-100 flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <div className={`h-7 w-7 rounded-lg bg-gradient-to-tr ${p.avatarGradient} text-white font-mono font-bold text-[9px] flex items-center justify-center overflow-hidden`}>
                        {p.avatarUrl ? (
                          <img src={p.avatarUrl} alt={p.name} className="h-7 w-7 object-cover" referrerPolicy="no-referrer" />
                        ) : (
                          p.avatarInitials
                        )}
                      </div>
                      <div>
                        <span className="font-bold text-zinc-800">{p.name}</span>
                        <p className="text-[8.5px] text-zinc-400 font-mono mt-0.5">时间：{p.meetDetails?.time || '下午'} · 地点：{p.meetDetails?.location || '2层学术沙龙'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 bg-amber-50/70 border border-amber-100 px-2 py-0.5 rounded-lg">
                      <Clock className="h-3 w-3 text-amber-500 animate-pulse shrink-0" />
                      <span className="text-[8px] text-amber-750 font-mono font-bold shrink-0">待对方点头</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. AI ICEBREAKERS ASSISTANT TOOLBOX */}
          <div className="bg-white rounded-3xl p-4 border border-zinc-100 space-y-3 shadow-3xs">
            <div className="flex justify-between items-center pb-2 border-b border-zinc-50">
              <span className="text-[10.5px] font-bold text-indigo-900 flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-indigo-600 fill-indigo-150" />
                AI 破冰话题小帮手 (Icebreaker Companion)
              </span>
            </div>
            
            <p className="text-[9.5px] text-zinc-450 leading-relaxed font-sans">
              系统根据您的论文背景和目前同频的主打标签，为您整理了三套极速切入、展示专业深度的物理碰角话题，可以瞬间打破初见尴尬：
            </p>

            <div className="space-y-2.5">
              {icebreakersPool.map((ib) => (
                <div key={ib.id} className="bg-slate-50/60 rounded-2xl p-2.5 border border-zinc-100 text-[10px] space-y-1.5">
                  <div className="flex justify-between items-center text-[8px] font-mono font-bold text-indigo-600">
                    <span>{ib.type}</span>
                    <button 
                      onClick={() => handleCopyIcebreaker(ib.text)}
                      className="text-[8.5px] text-indigo-700 bg-white border border-zinc-200 hover:bg-zinc-100 px-2 py-0.5 rounded-md flex items-center gap-0.5"
                    >
                      <Copy className="h-2.5 w-2.5" />
                      复制
                    </button>
                  </div>
                  <p className="text-zinc-650 leading-relaxed italic">{ib.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
