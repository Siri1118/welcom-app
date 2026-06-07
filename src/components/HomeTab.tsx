import React, { useState } from 'react';
import { Sparkles, Calendar, Ticket, ChevronRight, Bell, Copy, Clock, Radio } from 'lucide-react';
import { motion } from 'motion/react';
import { Participant } from '../types';

interface HomeTabProps {
  myProfile: Participant;
  homeRecommendations: Participant[];
  onTriggerToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onUpdateParticipantStatus: (id: string, status: 'none' | 'pending' | 'connected' | 'rejected', meetDetails?: any) => void;
  onAddLog: (message: string, type: 'connect_request' | 'connect_success' | 'explore_match' | 'join_cohort') => void;
  setSelectedUser: (u: Participant | null) => void;
  setShowConnectModal: (b: boolean) => void;
  setActiveTab: (tab: 'home' | 'connect' | 'live' | 'me') => void;
}

export default function HomeTab({
  myProfile,
  homeRecommendations,
  onTriggerToast,
  onUpdateParticipantStatus,
  onAddLog,
  setSelectedUser,
  setShowConnectModal,
  setActiveTab
}: HomeTabProps) {
  const [homeSubTab, setHomeSubTab] = useState<'mirror' | 'schedule' | 'ticket'>('mirror');
  const [reminders, setReminders] = useState<{ [key: string]: boolean }>({
    'agenda_1': true,
    'agenda_2': false,
    'agenda_3': false,
  });

  const toggleReminder = (id: string, name: string) => {
    setReminders(prev => {
      const isSet = !prev[id];
      onTriggerToast(
        isSet ? `🔔 下午茶提醒已开启：将在 “${name}” 开始前10分钟通知您！` : `🔕 已关闭 “${name}” 的提醒`,
        isSet ? 'success' : 'info'
      );
      return { ...prev, [id]: isSet };
    });
  };

  return (
    <div className="p-5 space-y-5">
      {/* ME -> WE dynamic route block */}
      <div className="relative bg-gradient-to-tr from-indigo-900 via-indigo-950 to-slate-900 rounded-3xl p-5 text-white overflow-hidden shadow-xl border border-white/5">
        <div className="absolute -top-12 -right-12 w-28 h-28 bg-violet-600/30 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="flex justify-between items-start mb-3">
          <div className="p-1 px-2.5 bg-white/10 rounded-md text-[9px] uppercase font-mono tracking-wider font-semibold">
            FROM ME TO WE
          </div>
          <span className="text-[10px] text-indigo-300 font-mono tracking-wider font-medium flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            今日关系共鸣
          </span>
        </div>

        <h2 className="text-sm font-display font-medium leading-relaxed tracking-tight mb-4">
          “今日，AI 为您匹配了 <strong className="text-indigo-300 underline font-extrabold font-mono">12</strong> 位可能在同频方向产生共振的人”
        </h2>

        {/* Connection micro graphics */}
        <div className="flex items-center justify-between bg-white/5 p-3 rounded-2xl relative border border-white/5">
          <div className="flex items-center gap-2" onClick={() => setActiveTab('me')} style={{ cursor: 'pointer' }}>
            <div className="h-7 w-7 rounded-lg bg-indigo-600 text-[11px] font-bold font-mono flex items-center justify-center overflow-hidden">
              {myProfile.avatarUrl ? (
                <img src={myProfile.avatarUrl} alt="Me" className="h-7 w-7 object-cover" referrerPolicy="no-referrer" />
              ) : (
                '思'
              )}
            </div>
            <span className="text-[11px] font-medium text-slate-300">{myProfile.name} (我)</span>
          </div>

          <div className="flex-1 px-3 flex items-center justify-center">
            <div className="relative w-full h-[1px] bg-indigo-500/30 flex items-center justify-center">
              <div className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-ping"></div>
              <Sparkles className="h-3 w-3 text-sky-400 absolute" />
            </div>
          </div>

          <div className="flex items-center gap-2" onClick={() => setActiveTab('connect')} style={{ cursor: 'pointer' }}>
            <span className="text-[11px] text-indigo-300 font-semibold font-mono">12位 我们(WE)</span>
            <div className="flex -space-x-2">
              <div className="h-6 w-6 rounded-full bg-emerald-500 border border-slate-900 flex items-center justify-center text-[8px] font-bold font-mono text-white">陈</div>
              <div className="h-6 w-6 rounded-full bg-amber-500 border border-slate-900 flex items-center justify-center text-[8px] font-bold font-mono text-white">周</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Tabs selector inside Home */}
      <div className="flex bg-zinc-100 p-1 rounded-2xl gap-0.5 shrink-0 select-none">
        {(['mirror', 'schedule', 'ticket'] as const).map(tab => (
          <button
            key={tab}
            id={`home-subtab-${tab}`}
            onClick={() => setHomeSubTab(tab)}
            className={`flex-1 text-[10px] font-bold py-1.5 rounded-xl transition-all cursor-pointer ${
              homeSubTab === tab 
                ? 'bg-white shadow-xs text-indigo-700' 
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            {tab === 'mirror' && '✨ 同频匹配'}
            {tab === 'schedule' && '📅 日程提醒'}
            {tab === 'ticket' && '🎫 会议电子票'}
          </button>
        ))}
      </div>

      {/* SUB-SECTION 1: TODAY MIRRORS */}
      {homeSubTab === 'mirror' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-semibold text-zinc-800 uppercase tracking-wider font-mono flex items-center gap-1.5">
              ✦ AI为你精准匹配
            </h3>
            <button 
              onClick={() => setActiveTab('connect')}
              className="text-[11px] text-indigo-600 font-semibold flex items-center gap-0.5 hover:underline"
            >
              全部 12 人
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          {/* Vertical card recommendations list */}
          <div className="space-y-3.5">
            {homeRecommendations.map((p) => {
              const isConnected = p.connectionStatus === 'connected';
              const isPending = p.connectionStatus === 'pending';
              
              return (
                <div 
                  key={p.id}
                  id={`hero-resonance-${p.id}`}
                  onClick={() => setSelectedUser(p)}
                  className="bg-white rounded-3xl p-4.5 border-2 border-indigo-100 shadow-3xs hover:border-indigo-200 hover:shadow-2xs transition-all cursor-pointer relative"
                >
                  {/* Connection line indicator border color */}
                  <div className={`absolute -top-[2px] -left-[2px] -right-[2px] h-1.5 rounded-t-3xl pointer-events-none ${
                    isConnected ? 'bg-indigo-600' : isPending ? 'bg-amber-400' : 'bg-transparent'
                  }`}></div>

                  <div className="flex justify-between items-start mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className={`h-9 w-9 rounded-xl bg-gradient-to-tr ${p.avatarGradient} text-white flex items-center justify-center font-bold text-xs shadow-xs font-mono overflow-hidden`}>
                        {p.avatarUrl ? (
                          <img src={p.avatarUrl} alt={p.name} className="h-9 w-9 object-cover" referrerPolicy="no-referrer" />
                        ) : (
                          p.avatarInitials
                        )}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-zinc-800">{p.name}</h4>
                        <span className="text-[9px] text-zinc-400 block mt-0.5">{p.institution} | {p.position}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 bg-indigo-50/50 border border-indigo-100/30 py-1 px-2.5 rounded-lg text-indigo-700">
                      <Sparkles className="h-3 w-3 text-indigo-500 fill-indigo-100" />
                      <span className="text-[10px] font-mono font-bold leading-none">{p.resonanceScore}%</span>
                    </div>
                  </div>

                  {/* Directions tags preview */}
                  <div className="flex flex-wrap gap-1 mb-2.5">
                    {p.designDirections.map(dir => (
                      <span key={dir} className="bg-slate-50 text-slate-600 px-2 py-0.5 rounded text-[8px] font-medium border border-zinc-100/60">
                        {dir}
                      </span>
                    ))}
                  </div>

                  {/* Match reasoning brief */}
                  <p className="text-[10px] text-zinc-500 leading-relaxed font-sans mb-3 pt-1 bg-zinc-50/50 p-2 rounded-xl border border-dashed border-zinc-150">
                    <strong className="text-indigo-900 font-medium">连接理由：</strong>
                    {p.aiMatchReason.substring(0, 58)}...
                  </p>

                  {/* Quick Connection Trigger Button */}
                  <div className="flex justify-between items-center pt-2.5 border-t border-zinc-55">
                    <span className="text-[8.5px] text-zinc-400 font-mono flex items-center">
                      个人标签: {p.sessionInterest.substring(0, 8)}...
                    </span>

                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedUser(p);
                        setShowConnectModal(true);
                      }}
                      disabled={isConnected || isPending}
                      whileHover={isConnected || isPending ? undefined : { scale: 1.05 }}
                      whileTap={isConnected || isPending ? undefined : { scale: 1.12 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className={`py-1 px-3 text-[9px] font-bold rounded-lg transition-all shadow-3xs cursor-pointer ${
                        isConnected 
                          ? 'bg-emerald-100 text-emerald-800 cursor-default' 
                          : isPending
                            ? 'bg-amber-100 text-amber-800 cursor-default animate-pulse'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      }`}
                    >
                      {isConnected ? '已实现连接' : isPending ? '待响应中' : '发起连接'}
                    </motion.button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-SECTION 2: CONFERENCE AGENDA SCHEDULE REMINDERS */}
      {homeSubTab === 'schedule' && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-4.5 border border-zinc-100 shadow-xs space-y-1.5">
            <h4 className="text-xs font-bold text-zinc-800 flex items-center gap-1">
              <Calendar className="h-4 w-4 text-indigo-600" />
              会议概览
            </h4>
            <p className="text-[10px] text-zinc-400 font-sans leading-relaxed">
              <strong>时间：</strong>2026年6月3日 09:00 - 18:30 <br/>
              <strong>地点：</strong>上海国际会议中心 · 2层学术沙龙 & B3前沿展馆<br/>
              <strong>主题：</strong>智能慢病管理与行为依从数字化设计
            </p>
            <div className="bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/20 text-amber-800 rounded-2xl p-2.5 text-[9px] flex items-start gap-1.5 transition-colors">
              <span className="text-base leading-none">📢</span>
              <p className="font-medium">
                <strong>会务通知：</strong>原 B区咖啡角 临时并入「2层学术沙龙区」，您所有的连接碰角预约将直接转移，敬请谅解。
              </p>
            </div>
          </div>

          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider font-mono">
            ✦ 今日会议议程
          </h3>

          <div className="relative border-l border-indigo-100 pl-3.5 ml-2.5 space-y-4">
            {/* Timeline nodes */}
            <div className="relative" id="agenda-node-1">
              <div className="absolute -left-[19.5px] top-1 h-2.5 w-2.5 rounded-full bg-indigo-600 border border-white"></div>
              <div className="bg-white rounded-2xl p-3 border border-zinc-100 shadow-2xs flex justify-between items-start gap-3">
                <div className="space-y-0.5">
                  <span className="text-[8.5px] text-zinc-400 font-mono font-bold">14:00 - 15:30（首选订阅）</span>
                  <p className="text-xs font-bold text-zinc-800 leading-snug">AIGC与数字大健康合作坊 (Workshop)</p>
                  <p className="text-[9px] text-zinc-400">地点：B3前沿体验展馆 · D厅</p>
                </div>
                <button 
                  onClick={() => toggleReminder('agenda_1', 'AIGC与数字大健康合作坊')}
                  className={`p-1.5 rounded-lg border transition-all ${
                    reminders['agenda_1'] 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                      : 'bg-zinc-50 border-zinc-200 text-zinc-400 hover:text-zinc-600'
                  }`}
                >
                  <Bell className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            </div>

            <div className="relative" id="agenda-node-2">
              <div className="absolute -left-[19.5px] top-1 h-2.5 w-2.5 rounded-full bg-violet-400 border border-white"></div>
              <div className="bg-white rounded-2xl p-3 border border-zinc-100 shadow-2xs flex justify-between items-start gap-3">
                <div className="space-y-0.5">
                  <span className="text-[8.5px] text-zinc-400 font-mono">15:30 - 16:30</span>
                  <p className="text-xs font-bold text-zinc-700 leading-snug">学术下午茶歇 & 镜像共创沙龙</p>
                  <p className="text-[9px] text-zinc-400">地点：上海国际会议中心 2层学术沙龙区</p>
                </div>
                <button 
                  onClick={() => toggleReminder('agenda_2', '学术下午茶歇')}
                  className={`p-1.5 rounded-lg border transition-all ${
                    reminders['agenda_2'] 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                      : 'bg-zinc-50 border-zinc-200 text-zinc-400 hover:text-zinc-600'
                  }`}
                >
                  <Bell className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            </div>

            <div className="relative" id="agenda-node-3">
              <div className="absolute -left-[19.5px] top-1 h-2.5 w-2.5 rounded-full bg-slate-350 border border-white"></div>
              <div className="bg-white rounded-2xl p-3 border border-zinc-100 shadow-2xs flex justify-between items-start gap-3">
                <div className="space-y-0.5">
                  <span className="text-[8.5px] text-zinc-400 font-mono">18:30 - 20:30</span>
                  <p className="text-xs font-bold text-zinc-700 leading-snug">WEIcoME 全体会员学术晚餐交流会</p>
                  <p className="text-[9px] text-zinc-400">地点：3层锦绣多功能中心厅</p>
                </div>
                <button 
                  onClick={() => toggleReminder('agenda_3', '全体会员学术晚餐交流会')}
                  className={`p-1.5 rounded-lg border transition-all ${
                    reminders['agenda_3'] 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                      : 'bg-zinc-50 border-zinc-200 text-zinc-400 hover:text-zinc-600'
                  }`}
                >
                  <Bell className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-SECTION 3: DIGITAL TICKET PASS */}
      {homeSubTab === 'ticket' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-tr from-rose-500 via-pink-600 to-indigo-600 rounded-3xl p-5 text-white shadow-xl relative overflow-hidden flex flex-col justify-between h-[360px] border border-white/10">
            {/* Holographic glowing backdrops */}
            <div className="absolute -top-16 -left-16 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl"></div>
            <div className="absolute bottom-10 right-0 w-36 h-36 bg-blue-500/20 rounded-full blur-3xl"></div>

            <div className="flex justify-between items-start pb-3 border-b border-white/10 z-10 shrink-0">
              <div>
                <span className="text-[8px] tracking-widest font-mono uppercase font-bold opacity-60">WEIcoME 2026 CONGRESS</span>
                <h4 className="text-sm font-display font-black tracking-tighter">从 ME 迈向 WE</h4>
              </div>
              <span className="bg-white/15 border border-white/20 text-[9px] px-2.5 py-0.5 rounded font-mono font-medium">
                🟢 参会通
              </span>
            </div>

            {/* Middle portion: Profile info */}
            <div className="py-4 space-y-4 z-10 flex-1 flex flex-col justify-center">
              <div className="flex gap-3.5 items-center">
                <div className="h-12 w-12 bg-white/20 rounded-2xl flex items-center justify-center font-bold text-lg text-white backdrop-blur border border-white/20 overflow-hidden">
                  {myProfile.avatarUrl ? (
                    <img src={myProfile.avatarUrl} alt="Me" className="h-12 w-12 object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    '思'
                  )}
                </div>
                <div>
                  <h3 className="text-base font-black tracking-tight">{myProfile.name}</h3>
                  <p className="text-[10px] text-zinc-200 font-medium opacity-85">{myProfile.institution} | {myProfile.position}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-[9.5px]">
                <div className="bg-white/5 border border-white/10 p-2 rounded-xl">
                  <span className="block opacity-60 uppercase text-[8px] font-bold">参会坐席</span>
                  <p className="font-extrabold text-[10.5px]">ZONE-B3 / A24 号</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-2 rounded-xl">
                  <span className="block opacity-60 uppercase text-[8px] font-bold">镜像方向</span>
                  <p className="font-extrabold text-[10.5px] truncate">#服务设计 #AI大健康</p>
                </div>
              </div>
            </div>

            {/* Bottom barcode segment */}
            <div className="bg-white text-zinc-900 rounded-2xl p-3.5 shadow-md flex items-center justify-between gap-3.5 z-10 shrink-0">
              <div className="flex-1 flex flex-col justify-center pr-1.5">
                <div className="h-[26px] bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,#27272a_2px,#27272a_4px,transparent_4px,transparent_6px,#27272a_6px,#27272a_10px)] opacity-90 rounded"></div>
                <div className="flex justify-between text-[8px] font-mono text-zinc-400 mt-1">
                  <span>9012 3456 7890</span>
                  <span>已签到入场</span>
                </div>
              </div>

              {/* QR Small */}
              <div className="h-12 w-12 border border-zinc-100 rounded-lg p-1 shrink-0 flex items-center justify-center bg-zinc-50">
                <div className="grid grid-cols-3 gap-0.5 w-full h-full opacity-80 bg-zinc-900 rounded-sm p-0.5">
                  <div className="bg-white rounded-[1px]"></div>
                  <div className="bg-zinc-900"></div>
                  <div className="bg-white rounded-[1px]"></div>
                  <div className="bg-zinc-900"></div>
                  <div className="bg-white"></div>
                  <div className="bg-zinc-900"></div>
                  <div className="bg-white rounded-[1px]"></div>
                  <div className="bg-zinc-900"></div>
                  <div className="bg-white rounded-[1px]"></div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              onTriggerToast('📌 已成功保存电子票凭证到您的本地镜像中，会务处随时可用。', 'success');
              onAddLog('导出电子票：您同步了大会通行二维码至系统常驻栏。', 'join_cohort');
            }}
            className="w-full bg-zinc-900 hover:bg-zinc-800 active:scale-[0.98] text-white text-[11px] font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            保存到本地
          </button>
        </div>
      )}
    </div>
  );
}
