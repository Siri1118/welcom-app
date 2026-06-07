/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Sparkles, RefreshCw, AlertTriangle, Play, HelpCircle, Info, Check, 
  MapPin, Users, Heart, Share2, Award, ArrowRight, Layers 
} from 'lucide-react';
import { Participant, ActivityLog, PosterSection, HeatmapArea, ForumPost, ExhibitItem, ResonanceCohort } from './types';
import { 
  INITIAL_MY_PROFILE, 
  INITIAL_PARTICIPANTS, 
  MOCK_AGENDA_SECTIONS, 
  MOCK_ACTIVITY_LOGS,
  MOCK_HEATMAP_AREAS,
  MOCK_FORUM_POSTS,
  MOCK_EXHIBIT_ITEMS,
  MOCK_RESONANCE_COHORTS
} from './mockData';
import StateController from './components/StateController';
import MiniProgram from './components/MiniProgram';
import Dashboard from './components/Dashboard';
import { DashboardStats, welcomeApi } from './services/api';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

export default function App() {
  const [participants, setParticipants] = useState<Participant[]>(INITIAL_PARTICIPANTS);
  const [myProfile, setMyProfile] = useState<Participant>(INITIAL_MY_PROFILE);
  const [logs, setLogs] = useState<ActivityLog[]>(MOCK_ACTIVITY_LOGS);
  const [agenda, setAgenda] = useState<PosterSection[]>(MOCK_AGENDA_SECTIONS);
  
  // New States for requested features
  const [heatmapAreas, setHeatmapAreas] = useState<HeatmapArea[]>(MOCK_HEATMAP_AREAS);
  const [forumPosts, setForumPosts] = useState<ForumPost[]>(MOCK_FORUM_POSTS);
  const [exhibitItems, setExhibitItems] = useState<ExhibitItem[]>(MOCK_EXHIBIT_ITEMS);
  const [resonanceCohorts, setResonanceCohorts] = useState<ResonanceCohort[]>(MOCK_RESONANCE_COHORTS);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  
  // Simulation states controlled by StateController
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  const [showNetworkOffline, setShowNetworkOffline] = useState<boolean>(false);
  
  // Dashboard view toggle
  const [viewMode, setViewMode] = useState<'mini-program' | 'organizer-dashboard'>('mini-program');
  
  // Notification Toast state
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Derived variables
  const totalConnections = useMemo(() => {
    return participants.filter(p => p.connectionStatus === 'connected').length;
  }, [participants]);

  const pendingInvitations = useMemo(() => {
    // Zhou Mei starts as pending. If we accept her, pending decreases
    return participants.filter(p => p.connectionStatus === 'pending').length;
  }, [participants]);

  // Toast dispatch helper
  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    
    // Auto remove toast after 4s
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    welcomeApi.bootstrap()
      .then((data) => {
        if (!isMounted) return;
        setMyProfile(data.myProfile);
        setParticipants(data.participants);
        setAgenda(data.agenda);
        setForumPosts(data.forumPosts);
        setResonanceCohorts(data.resonanceCohorts);
        setDashboardStats(data.dashboardStats);
        setApiError(null);
        addToast('已连接 Welcome MVP API，核心数据来自后端。', 'success');
      })
      .catch((error) => {
        if (!isMounted) return;
        const message = error instanceof Error ? error.message : 'API 暂时不可用';
        setApiError(message);
        addToast(`后端暂不可用，已切换为本地演示数据：${message}`, 'error');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // State trigger actions
  const triggerLoading = () => {
    setIsLoading(true);
    addToast('⏳ 正在向学术镜像云传感器同步请求中...', 'info');
    setTimeout(() => {
      setIsLoading(false);
      addToast('✨ 同频镜像重构成功！AI 已更新今日可能共振人选。', 'success');
    }, 1500);
  };

  const toggleEmptyState = () => {
    setIsEmpty(prev => !prev);
    if (!isEmpty) {
      addToast('🧹 演示数据集已清空（用于测试空状态布局）', 'info');
    } else {
      addToast('🔄 演示数据集已重新对齐', 'success');
    }
  };

  const triggerNetworkError = () => {
    setShowNetworkOffline(prev => !prev);
    if (!showNetworkOffline) {
      addToast('⚠️ 仿真断网：微信物理信道受阻，自动开启局域网关系自保机制。', 'error');
    } else {
      addToast('🌐 网络恢复：连接主控云端，镜像连接恢复自动双向对齐。', 'success');
    }
  };

  const resetAllConnections = () => {
    // Reset all participants back to initial databases
    setParticipants(INITIAL_PARTICIPANTS);
    setLogs(MOCK_ACTIVITY_LOGS);
    addToast('🔄 所有交互历史、合拍申请和日志已被安全清空并复位。', 'success');
  };

  // Callback to change dynamic participant relationship status
  const handleUpdateParticipantStatus = (
    id: string, 
    status: 'none' | 'pending' | 'connected' | 'rejected',
    meetDetails?: any
  ) => {
    setParticipants(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          connectionStatus: status,
          meetDetails: meetDetails || p.meetDetails
        };
      }
      return p;
    }));
  };

  // Callback to append active simulation logs
  const handleAddLog = (
    message: string, 
    type: 'connect_request' | 'connect_success' | 'explore_match' | 'join_cohort'
  ) => {
    const time = new Date();
    const formattedTime = '刚刚';
    const newLog: ActivityLog = {
      id: Date.now().toString(),
      timestamp: formattedTime,
      message,
      type
    };
    setLogs(prev => [newLog, ...prev]);
  };

  return (
    <div id="weicome-platform-root" className="min-h-screen bg-slate-100 p-4 md:p-8 flex flex-col justify-between font-sans selection:bg-indigo-200">
      
      {/* Platform background grid */}
      <div className="fixed inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] opacity-70 pointer-events-none z-0"></div>

      {/* Global Toast Stack */}
      <div className="fixed bottom-6 right-6 z-60 space-y-3 max-w-sm pointer-events-auto">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-start gap-3 p-4 rounded-2xl shadow-xl backdrop-blur-md border animate-slide-up text-xs font-sans transition-all ${
              t.type === 'error' 
                ? 'bg-red-50/95 border-red-200 text-red-800' 
                : t.type === 'info'
                  ? 'bg-blue-50/95 border-blue-200 text-blue-800'
                  : 'bg-white/95 border-emerald-100 text-slate-800'
            }`}
          >
            {t.type === 'error' ? (
              <AlertTriangle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
            ) : t.type === 'info' ? (
              <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
            ) : (
              <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-semibold">{t.type === 'error' ? '系统提示' : t.type === 'info' ? '算法计算' : '操作成功'}</p>
              <p className="text-zinc-500 mt-1 leading-relaxed">{t.message}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Primary Workspace container */}
      <main className="flex-1 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch z-10">
        
        {/* Workspace Column Left: Console Control deck */}
        <section className="lg:col-span-4 flex flex-col justify-between space-y-6">
          
          {/* Conceptual Pitch Intro card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between h-fit relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-indigo-50 to-indigo-100 rounded-bl-full opacity-60"></div>
            <div>
              <div className="flex gap-1 bg-indigo-50 border border-indigo-100 text-indigo-700 py-1 px-3 text-[10px] uppercase font-mono font-bold rounded-full w-fit mb-4">
                ME → WE CONCEPT PROTOTYPE
              </div>
              <h2 className="text-xl font-display font-bold text-zinc-900 tracking-tight">
                Welcome (WEIcoME) 社交名片
              </h2>
              <p className="text-xs text-zinc-500 mt-2.5 leading-relaxed font-sans">
                这是一次移动端小程序高保真交互演示。我们以 <strong>“AI 为镜”</strong> 呈现亲和而克制的学术社交。
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 space-y-3.5 text-xs text-zinc-600 font-sans leading-relaxed">
              <div className="flex gap-2.5">
                <span className="bg-indigo-100/70 text-indigo-800 h-5 w-5 rounded-full flex items-center justify-center shrink-0 font-mono text-[10px] font-bold">ME</span>
                <p><strong>个人出发：</strong>进入展会填写专业画像，生成唯一的镜象角色标识卡片。</p>
              </div>
              <div className="flex gap-2.5">
                <span className="bg-emerald-100 text-emerald-800 h-5 w-5 rounded-full flex items-center justify-center shrink-0 font-mono text-[10px] font-bold">CO</span>
                <p><strong>共同探路：</strong>利用 AI 映照理由，选择意图，在低社交压力的卡片下发送相遇对线。</p>
              </div>
              <div className="flex gap-2.5">
                <span className="bg-purple-100 text-purple-800 h-5 w-5 rounded-full flex items-center justify-center shrink-0 font-mono text-[10px] font-bold">WE</span>
                <p><strong>延展成网：</strong>双方照应后解锁联系方式，主办方在后台同步看见关系发生和讨论沉淀，会后在小程序圈内保持回声讨论。</p>
              </div>
            </div>
          </div>

          {/* Interactive simulator controls */}
          <div className="flex-1">
            <StateController
              isLoading={isLoading}
              isEmpty={isEmpty}
              triggerLoading={triggerLoading}
              toggleEmptyState={toggleEmptyState}
              triggerNetworkError={triggerNetworkError}
              resetAllConnections={resetAllConnections}
              viewMode={viewMode}
              setViewMode={setViewMode}
              totalConnections={totalConnections}
              pendingInvitations={pendingInvitations}
            />
          </div>

        </section>

        {/* Workspace Center-Right Columns: Mobile view simulation OR Fullscreen Widescreen Dashboard */}
        <section className="lg:col-span-8 flex flex-col items-center">
          
          {viewMode === 'mini-program' ? (
            /* Mini-program display screen side-by-side with useful guidelines */
            <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full">
              
              {/* Central mobile mockup */}
              <div className="md:col-span-7 flex justify-center py-2">
                <MiniProgram
                  participants={participants}
                  myProfile={myProfile}
                  isLoading={isLoading}
                  isEmpty={isEmpty}
                  networkError={showNetworkOffline}
                  onUpdateParticipantStatus={handleUpdateParticipantStatus}
                  onAddLog={handleAddLog}
                  onTriggerToast={addToast}
                  heatmapAreas={heatmapAreas}
                  setHeatmapAreas={setHeatmapAreas}
                  forumPosts={forumPosts}
                  setForumPosts={setForumPosts}
                  exhibitItems={exhibitItems}
                  setExhibitItems={setExhibitItems}
                  resonanceCohorts={resonanceCohorts}
                  setResonanceCohorts={setResonanceCohorts}
                />
              </div>

              {/* Side instructions manual matching design conferences */}
              <div className="md:col-span-5 space-y-5 h-fit bg-white p-6 rounded-3xl border border-slate-200 shadow-xs leading-relaxed text-xs text-zinc-600">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-2">
                  <span className="p-1 px-2.5 bg-zinc-900 font-mono font-bold text-white rounded-md text-[9px] uppercase">
                    Playbook
                  </span>
                  <h3 className="font-display font-bold text-zinc-900 text-sm">原型交互演示手册</h3>
                </div>

                <div className="space-y-3 font-sans">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <span className="text-[10px] text-indigo-700 font-semibold block mb-1">💡 体验任务一：建立首个连接</span>
                    <p className="text-[11px] text-zinc-500">
                      在小程序首页（今日映照）或发现页，找到 <strong>陈翰林 博士</strong> 卡片发起连接。体验 AI 镜像推荐理由及当面问候破冰。
                    </p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <span className="text-[10px] text-purple-700 font-semibold block mb-1">🔥 新功能体验：会场热力与讨论</span>
                    <p className="text-[11px] text-zinc-500">
                      点击小程序底部的 <strong>会场热力脉冲</strong> 查看现场实时人流分布。在 <strong>实时交流/展品</strong> 栏目扫码互动，参与置顶议题点赞，或在 <strong>同频群组</strong> 与连接伙伴共享前沿白皮书与聊天！
                    </p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <span className="text-[10px] text-emerald-700 font-semibold block mb-1">📊 会后同频：From ME to we</span>
                    <p className="text-[11px] text-zinc-500">
                      返回 <strong>“主办方数据看版”</strong>。大数据系统将实时同步展品评论、交流墙帖子总量、各区域实时客流量，全方位体现从个人探索到共同协作的关系转换！
                    </p>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            /* Organizer Dashboard full widescreen view */
            <div className="w-full h-full animate-fade-in">
              <Dashboard
                participants={participants}
                logs={logs}
                agenda={agenda}
                onTriggerToast={addToast}
                dashboardStats={dashboardStats}
                apiError={apiError}
                heatmapAreas={heatmapAreas}
                setHeatmapAreas={setHeatmapAreas}
                forumPosts={forumPosts}
                exhibitItems={exhibitItems}
                resonanceCohorts={resonanceCohorts}
              />
            </div>
          )}

        </section>

      </main>

      {/* Platform visual footer */}
      <footer className="mt-12 text-center text-[10.5px] text-zinc-400 font-mono select-none border-t border-slate-200/50 pt-5 z-10">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-4 gap-2">
          <span>Concept Demo designed and engineered for World Design Conference 2026.</span>
          <span>WE-I-ME Model: Built on client-first React 19 + Tailwind v4 CSS architecture.</span>
        </div>
      </footer>

    </div>
  );
}
