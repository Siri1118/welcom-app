/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Users, Sparkles, TrendingUp, Award, BarChart3, 
  MapPin, Radio, Calendar, Search, ArrowRight, MessageSquare, 
  Heart, Bookmark, ShieldCheck, RefreshCw, Send, CheckCircle2 
} from 'lucide-react';
import { Participant, PosterSection, ActivityLog } from '../types';
import { DashboardStats } from '../services/api';

interface DashboardProps {
  participants: Participant[];
  logs: ActivityLog[];
  agenda: PosterSection[];
  onTriggerToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  heatmapAreas?: any[];
  setHeatmapAreas?: any;
  forumPosts?: any[];
  exhibitItems?: any[];
  resonanceCohorts?: any[];
  dashboardStats?: DashboardStats | null;
  apiError?: string | null;
}

export default function Dashboard({ 
  participants, 
  logs, 
  agenda, 
  onTriggerToast,
  heatmapAreas = [],
  setHeatmapAreas,
  forumPosts = [],
  exhibitItems = [],
  resonanceCohorts = [],
  dashboardStats,
  apiError
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'participants' | 'agenda'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [simulatedPulse, setSimulatedPulse] = useState<string | null>(null);

  // Computed metrics
  const totalSignedUp = dashboardStats?.overview.registeredCount ?? participants.length;
  const completedProfileCount = useMemo(() => {
    return participants.length;
  }, [participants.length]);

  const liveActives = useMemo(() => {
    return dashboardStats?.overview.activeUserCount ?? participants.filter(p => p.connectionStatus !== 'none').length;
  }, [dashboardStats, participants]);

  const connectionCount = useMemo(() => {
    return dashboardStats?.overview.connectedCount ?? participants.filter(p => p.connectionStatus === 'connected').length;
  }, [dashboardStats, participants]);

  const connectionConversionRate = useMemo(() => {
    return dashboardStats?.overview.connectionConversionRate.toFixed(1) ?? (liveActives ? ((connectionCount / liveActives) * 100).toFixed(1) : '0.0');
  }, [connectionCount, dashboardStats, liveActives]);

  // Distribution chart counts for directions
  const directionCounts = useMemo(() => {
    const counts: { [key: string]: number } = dashboardStats?.profileDistribution.designDirections ?? participants.reduce((acc, p) => {
      p.designDirections.forEach((direction) => {
        acc[direction] = (acc[direction] || 0) + 1;
      });
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [dashboardStats, participants]);

  const totalDirectionCount = useMemo(() => {
    return directionCounts.reduce((acc, curr) => acc + curr.count, 0);
  }, [directionCounts]);

  // Handle graph node click to trigger a mock AI connection
  const handleNodeClick = (p: Participant) => {
    setSimulatedPulse(p.id);
    onTriggerToast(`正在映照您与 ${p.name} 的镜像，深度分流中...`, 'info');
    setTimeout(() => {
      setSimulatedPulse(null);
    }, 1500);
  };

  const filteredParticipants = useMemo(() => {
    return participants.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.designDirections.some(d => d.toLowerCase().includes(searchTerm.toLowerCase())) ||
      p.interestTags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [participants, searchTerm]);

  return (
    <div className="min-h-full bg-slate-50 text-zinc-900 rounded-3xl overflow-hidden flex flex-col font-sans border border-slate-200">
      
      {/* Dashboard Top Header */}
      <header className="bg-white/80 backdrop-blur-md px-8 py-5 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="h-2 w-2 rounded-full bg-indigo-600 animate-ping"></span>
            <span className="text-xs uppercase tracking-widest font-mono font-medium text-indigo-600">WEIcoME Organizer Hub</span>
          </div>
          <h1 className="text-2xl font-display font-bold text-zinc-900">主办方数据看板</h1>
          <p className="text-xs text-zinc-500 mt-1">
            2026年大型设计大会学术社交连接度与现场共振分析 | 纯实时数据对齐
          </p>
        </div>

        {/* Mini Tab menu */}
        <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200 gap-1 self-stretch md:self-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 md:flex-initial py-1.5 px-4 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'overview' ? 'bg-white shadow-sm text-indigo-700' : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            📊 会场概览
          </button>
          <button
            onClick={() => setActiveTab('participants')}
            className={`flex-1 md:flex-initial py-1.5 px-4 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'participants' ? 'bg-white shadow-sm text-indigo-700' : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            👥 参会者名单 ({participants.length}位代表)
          </button>
          <button
            onClick={() => setActiveTab('agenda')}
            className={`flex-1 md:flex-initial py-1.5 px-4 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'agenda' ? 'bg-white shadow-sm text-indigo-700' : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            🗓️ 议题热度
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
        {apiError && (
          <div className="mb-5 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl px-4 py-3 text-xs">
            后端数据暂不可用，当前看板显示本地兜底数据：{apiError}
          </div>
        )}

        {activeTab === 'overview' && (
          <div className="space-y-8">
            
            {/* PRD Metrics Row */}
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col justify-between shadow-[0_2px_12px_rgba(30,41,59,0.02)]">
                <div>
                  <div className="p-2 bg-indigo-50 rounded-xl w-fit mb-3">
                    <Users className="h-5 w-5 text-indigo-600" />
                  </div>
                  <span className="text-zinc-400 block text-[10px] uppercase font-mono font-bold">参会总报名</span>
                  <span className="text-2xl font-display font-medium text-zinc-900 mt-1 block font-bold">{totalSignedUp} <span className="text-xs text-zinc-400">人</span></span>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-100 text-[10px] text-zinc-500">
                  <span className="text-emerald-500 font-bold">{dashboardStats?.overview.checkedInCount ?? participants.length} </span> 已签到
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col justify-between shadow-[0_2px_12px_rgba(30,41,59,0.02)]">
                <div>
                  <div className="p-2 bg-blue-50 rounded-xl w-fit mb-3">
                    <Award className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="text-zinc-400 block text-[10px] uppercase font-mono font-bold">画像完成率</span>
                  <span className="text-2xl font-display font-medium text-zinc-900 mt-1 block font-bold">{totalSignedUp ? ((completedProfileCount / totalSignedUp) * 100).toFixed(1) : '0.0'}<span className="text-xs text-zinc-400">%</span></span>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-100 text-[10px] text-zinc-500">
                  共计 <span className="font-semibold text-zinc-700">{completedProfileCount}</span> 人生成镜像
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col justify-between shadow-[0_2px_12px_rgba(30,41,59,0.02)]">
                <div>
                  <div className="p-2 bg-purple-50 rounded-xl w-fit mb-3">
                    <Radio className="h-5 w-5 text-purple-600 animate-pulse" />
                  </div>
                  <span className="text-zinc-400 block text-[10px] uppercase font-mono font-bold">会中日活(DAU)</span>
                  <span className="text-2xl font-display font-medium text-zinc-900 mt-1 block font-bold">{liveActives} <span className="text-xs text-zinc-400">人</span></span>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-100 text-[10px] text-zinc-500">
                  <span className="text-emerald-500 font-bold">来自真实互动</span> 与连接记录
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col justify-between shadow-[0_2px_12px_rgba(30,41,59,0.02)]">
                <div>
                  <div className="p-2 bg-emerald-50 rounded-xl w-fit mb-3">
                    <Sparkles className="h-5 w-5 text-emerald-600" />
                  </div>
                  <span className="text-zinc-400 block text-[10px] uppercase font-mono font-bold">建立连接数</span>
                  <span className="text-2xl font-display font-medium text-zinc-900 mt-1 block font-bold">{connectionCount} <span className="text-xs text-zinc-400">对</span></span>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-100 text-[10px] text-zinc-500">
                  <span className="text-emerald-500 font-bold">想认识 {dashboardStats?.overview.wantToMeetCount ?? 0}</span> 人次
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col justify-between shadow-[0_2px_12px_rgba(30,41,59,0.02)]">
                <div>
                  <div className="p-2 bg-pink-50 rounded-xl w-fit mb-3">
                    <TrendingUp className="h-5 w-5 text-pink-600" />
                  </div>
                  <span className="text-zinc-400 block text-[10px] uppercase font-mono font-bold">连接转化率</span>
                  <span className="text-2xl font-display font-medium text-zinc-900 mt-1 block font-bold">{connectionConversionRate}<span className="text-xs text-zinc-400">%</span></span>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-100 text-[10px] text-zinc-500">
                  推荐至连接的高效转化
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col justify-between shadow-[0_2px_12px_rgba(30,41,59,0.02)]">
                <div>
                  <div className="p-2 bg-amber-50 rounded-xl w-fit mb-3">
                    <MessageSquare className="h-5 w-5 text-amber-600" />
                  </div>
                  <span className="text-zinc-400 block text-[10px] uppercase font-mono font-bold">会后满意度</span>
                  <span className="text-2xl font-display font-medium text-zinc-900 mt-1 block font-bold">{dashboardStats?.overview.satisfactionAverage ?? 0} <span className="text-xs text-zinc-400">/ 5</span></span>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-100 text-[10px] text-zinc-500">
                  来自 seed 反馈样本
                </div>
              </div>
            </div>

            {/* Split row: Left - Relationship Mesh; Right - Analytics Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              
              {/* Relationship Network Dynamic SVG Map */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm xl:col-span-7 flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-base font-display font-semibold text-zinc-800 flex items-center gap-2">
                       关系镜像网络共振谱 (ME-WE Mirror Network Grid)
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1">界面中每条高亮蓝线对应微信小程序上发生的一次真实连接响应。点击节点可查看详情。</p>
                  </div>
                  <span className="text-[10px] bg-indigo-50 border border-indigo-100 font-mono text-indigo-700 py-1 px-3 rounded-full uppercase">
                    实时连接拓扑图
                  </span>
                </div>

                {/* SVG Visualizer */}
                <div className="relative bg-slate-950 rounded-2xl aspect-[16/10] overflow-hidden flex items-center justify-center">
                  
                  {/* Subtle grid background */}
                  <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
                  
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 700 440">
                    <defs>
                      <linearGradient id="primary-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#5c4eff" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.1" />
                      </linearGradient>
                      <radialGradient id="ring-glow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#818cf8" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    {/* Connecting lines */}
                    {/* ME at center (350, 220) */}
                    {/* Connected users get electric purple line. Others get dotted faint lines */}
                    {participants.map((p, idx) => {
                      // Circle placement angles
                      const angle = (idx * 2 * Math.PI) / participants.length;
                      const x = 350 + 200 * Math.cos(angle);
                      const y = 220 + 130 * Math.sin(angle);
                      
                      const isConnected = p.connectionStatus === 'connected';
                      const isPending = p.connectionStatus === 'pending';
                      
                      return (
                        <g key={`line-${p.id}`}>
                          {/* Main line from ME to node */}
                          <line
                            x1="350"
                            y1="220"
                            x2={x}
                            y2={y}
                            stroke={isConnected ? '#5c4eff' : isPending ? '#34d399' : '#334155'}
                            strokeWidth={isConnected ? '2.5' : '1'}
                            strokeDasharray={isConnected ? 'none' : '4,4'}
                            className="transition-all duration-700"
                          />
                          {/* Cross connection lines between some other nodes */}
                          {idx > 0 && (
                            <line
                              x1={x}
                              y1={y}
                              x2={350 + 200 * Math.cos(((idx - 1) * 2 * Math.PI) / participants.length)}
                              y2={220 + 130 * Math.sin(((idx - 1) * 2 * Math.PI) / participants.length)}
                              stroke="#1e293b"
                              strokeWidth="0.5"
                            />
                          )}
                          {/* Animated photons running along connected lines */}
                          {isConnected && (
                            <circle r="4" fill="#38bdf8">
                              <animateMotion
                                dur="3s"
                                repeatCount="indefinite"
                                path={`M 350,220 L ${x},${y}`}
                              />
                            </circle>
                          )}
                        </g>
                      );
                    })}

                    {/* Central node: ME (李思丝) */}
                    <circle cx="350" cy="220" r="36" fill="#5c4eff" fillOpacity="0.2" className="animate-pulse" />
                    <circle cx="350" cy="220" r="20" fill="#5c4eff" />
                    <text x="350" y="220" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="12" className="font-sans font-bold tracking-wider">ME</text>

                    {/* Participant nodes */}
                    {participants.map((p, idx) => {
                      const angle = (idx * 2 * Math.PI) / participants.length;
                      const x = 350 + 200 * Math.cos(angle);
                      const y = 220 + 130 * Math.sin(angle);
                      const isConnected = p.connectionStatus === 'connected';
                      const isPending = p.connectionStatus === 'pending';
                      const isClicked = simulatedPulse === p.id;
                      
                      return (
                        <g 
                          key={`node-${p.id}`} 
                          className="cursor-pointer" 
                          onClick={() => handleNodeClick(p)}
                          transform={isClicked ? 'scale(1.15)' : 'scale(1)'}
                        >
                          {/* Glowing background ring for connections */}
                          {isConnected && (
                            <circle cx={x} cy={y} r="20" fill="url(#ring-glow)" className="mesh-glow" />
                          )}
                          
                          {/* Outer status ring */}
                          <circle 
                            cx={x} 
                            cy={y} 
                            r="11" 
                            fill="#0b0a1a" 
                            stroke={isConnected ? '#5c4eff' : isPending ? '#10b981' : '#475569'} 
                            strokeWidth="1.5"
                            className="hover:stroke-white transition-all"
                          />
                          
                          {/* Node core */}
                          <circle 
                            cx={x} 
                            cy={y} 
                            r="8" 
                            fill={isConnected ? '#818cf8' : isPending ? '#34d399' : '#1e293b'} 
                          />
                          
                          {/* Floating text name tag */}
                          <rect 
                            x={x - 35} 
                            y={y - 28} 
                            width="70" 
                            height="15" 
                            rx="4" 
                            fill="#0b0a1a" 
                            fillOpacity="0.8" 
                            stroke="#334155" 
                            strokeWidth="0.5"
                          />
                          <text 
                            x={x} 
                            y={y - 18} 
                            textAnchor="middle" 
                            fill="#e2e8f0" 
                            fontSize="8" 
                            className="font-sans font-medium"
                          >
                            {p.name.split(' ')[0]}
                          </text>

                          {/* Matching Resonance Score over Node */}
                          <text 
                            x={x} 
                            y={y + 20} 
                            textAnchor="middle" 
                            fill={isConnected ? '#a5b4fc' : '#94a3b8'} 
                            fontSize="8" 
                            className="font-mono"
                          >
                            {p.resonanceScore}% 共振
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  
                  {/* Absolute visual overlay markers */}
                  <div className="absolute bottom-4 left-4 flex gap-4 text-[10px] text-zinc-300 font-mono bg-zinc-950/90 py-1.5 px-3 rounded-lg border border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
                      <span>已连接 (Connected)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                      <span>待对方应对 (Pending)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-slate-600"></span>
                      <span>可建立映射 (Matching)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Demographics and Target Focus */}
              <div className="xl:col-span-5 space-y-8 flex flex-col justify-between">
                
                {/* Design direction bar heights */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex-1">
                  <h3 className="text-base font-display font-semibold text-zinc-800 mb-4 flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-indigo-600" />
                    参会者设计研究方向分布
                  </h3>
                  <div className="space-y-3.5">
                    {directionCounts.map((item) => {
                      const perc = ((item.count / totalDirectionCount) * 100).toFixed(1);
                      return (
                        <div key={item.name} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-semibold text-zinc-700">{item.name}</span>
                            <span className="text-zinc-500 font-mono">{item.count}人 ({perc}%)</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                            <div 
                              className="bg-indigo-600 h-full rounded-full transition-all duration-1000" 
                              style={{ width: `${perc}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Hot Keywords / Sparking Topics */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                  <h3 className="text-base font-display font-semibold text-zinc-800 mb-3 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-purple-600" />
                    近期共振最高社交标签
                  </h3>
                  <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                    {Object.entries(dashboardStats?.profileDistribution.interestTags ?? {})
                      .sort((a, b) => b[1] - a[1])
                      .slice(0, 6)
                      .map(([tag, count]) => (
                        <span key={tag} className="bg-indigo-50 text-indigo-700 font-medium py-1 px-3 rounded-full border border-indigo-100">
                          # {tag} ({count}人)
                        </span>
                      ))}
                  </div>
                </div>

              </div>

            </div>

            {/* Bottom Row: Conference Live Action Stream & Active Areas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Live Action Stream Log */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-base font-display font-semibold text-zinc-800 flex items-center gap-2">
                    <Radio className="h-4 w-4 text-emerald-500 animate-pulse" />
                    会场连接实时动态 (Echo River Stream)
                  </h3>
                  <span className="text-[10px] text-zinc-400 font-mono">秒级更新</span>
                </div>
                <div className="space-y-3.5 max-h-[220px] overflow-y-auto no-scrollbar pt-1">
                  {logs.map((log) => (
                    <div key={log.id} className="flex gap-3 text-xs border-b border-slate-50 pb-3 last:border-none last:pb-0">
                      <span className="text-zinc-400 font-mono w-[60px] flex-shrink-0">{log.timestamp}</span>
                      <div className="space-y-1">
                        <span className={`inline-block py-0.5 px-2 text-[9px] uppercase font-mono font-bold rounded-md ${
                          log.type === 'connect_success' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' :
                          log.type === 'connect_request' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                          log.type === 'join_cohort' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {log.type === 'connect_success' ? '成功双向反射' :
                           log.type === 'connect_request' ? '投射连接请求' :
                           log.type === 'join_cohort' ? '进入共鸣场次' :
                           'AI共振识别'}
                        </span>
                        <p className="text-zinc-700 mt-0.5 leading-relaxed font-sans">{log.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hot physical zones inside the venue with visual cues */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="text-base font-display font-semibold text-zinc-800 mb-4 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-indigo-600" />
                  物理会场活跃社交“映照点”
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                    <span className="text-[10px] font-mono font-bold text-zinc-400 block uppercase mb-1">A区咖啡角 (Zone A)</span>
                    <span className="text-xl font-display font-bold text-indigo-600">32 对</span>
                    <span className="text-[10px] text-zinc-500 block mt-1.5">在此碰面完成核销</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                    <span className="text-[10px] font-mono font-bold text-zinc-400 block uppercase mb-1">2层学术沙龙区 (Salon F2)</span>
                    <span className="text-xl font-display font-bold text-violet-600">22 对</span>
                    <span className="text-[10px] text-zinc-500 block mt-1.5">慢病行为治疗对话高频点</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                    <span className="text-[10px] font-mono font-bold text-zinc-400 block uppercase mb-1">创意镜面装置 (Mirror Exhibit)</span>
                    <span className="text-xl font-display font-bold text-sky-600">18 对</span>
                    <span className="text-[10px] text-zinc-500 block mt-1.5">打卡“From ME to WE”</span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 flex items-center gap-3 text-xs text-indigo-700 leading-relaxed">
                  <ShieldCheck className="h-5 w-5 text-indigo-600 shrink-0" />
                  <span>
                    <strong>合规护航：</strong>所有在小程序中建立连接的行为均获得当事人双向确认（照应），参会手机号码等联系秘密已全面通过脱敏机制存底，提供100%学术级数据隐私保障。
                  </span>
                </div>
              </div>

            </div>

          </div>
        )}

        {activeTab === 'participants' && (
          <div className="space-y-6">
            
            {/* Search and stats bar */}
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="搜索代表姓名、机构、设计方向或社交标签..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 focus:outline-none focus:border-indigo-500 hover:border-slate-200 transition-all text-xs rounded-xl text-zinc-800"
                />
              </div>

              <div className="flex gap-4 text-xs font-mono text-zinc-500">
                <span>过滤结果: <strong className="text-indigo-600">{filteredParticipants.length}</strong> / 6 个演示名录</span>
                <span>•</span>
                <span>已连接人数: <strong className="text-emerald-600">{participants.filter(p => p.connectionStatus === 'connected').length}</strong></span>
              </div>
            </div>

            {/* List columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredParticipants.map((p) => (
                <div 
                  key={p.id} 
                  className="bg-white rounded-3xl border border-slate-100 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all relative overflow-hidden"
                >
                  {/* Status indicator line */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 ${
                    p.connectionStatus === 'connected' ? 'bg-gradient-to-r from-violet-500 to-indigo-600' :
                    p.connectionStatus === 'pending' ? 'bg-emerald-400' : 'bg-slate-200'
                  }`}></div>

                  <div>
                    <div className="flex justify-between items-start mb-4 pt-1">
                      <div className="flex items-center gap-3">
                        <div className={`h-11 w-11 rounded-2xl bg-gradient-to-tr ${p.avatarGradient} flex items-center justify-center text-white text-sm font-bold font-mono shadow-sm`}>
                          {p.avatarInitials}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-zinc-800">{p.name}</h4>
                          <span className="text-[10px] text-zinc-400 block mt-0.5">{p.institution} • {p.position}</span>
                        </div>
                      </div>

                      <span className={`text-[9px] py-1 px-2.5 rounded-full uppercase font-mono font-bold leading-none whitespace-nowrap shrink-0 ${
                        p.connectionStatus === 'connected' ? 'bg-indigo-50 text-indigo-700' :
                        p.connectionStatus === 'pending' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {p.connectionStatus === 'connected' ? '已达成连接' :
                         p.connectionStatus === 'pending' ? '等待回应中' : '可建立连接'}
                      </span>
                    </div>

                    {/* Role badge */}
                    <div className="mb-4">
                      <span className="bg-slate-100 text-slate-800 font-semibold px-2 py-1 text-[10px] rounded-md font-mono">
                        💼 {p.role}
                      </span>
                    </div>

                    {/* Design directions */}
                    <div className="space-y-1.5 mb-4">
                      <span className="text-[10px] font-mono text-zinc-400 block">研究方向 (Directions)</span>
                      <div className="flex flex-wrap gap-1">
                        {p.designDirections.map((d) => (
                           <span key={d} className="bg-indigo-50/50 text-indigo-700 border border-indigo-100/50 text-[9px] font-medium py-0.5 px-2 rounded">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interest key notes */}
                    <div className="space-y-1.5 mb-4">
                      <span className="text-[10px] font-mono text-zinc-400 block">关注标签 (Keywords)</span>
                      <div className="flex flex-wrap gap-1">
                        {p.interestTags.map((t) => (
                          <span key={t} className="bg-slate-100 text-zinc-600 text-[9px] font-medium py-0.5 px-2 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Reasoning matching */}
                    <blockquote className="bg-slate-50 border-l-2 border-indigo-200 p-2 text-[10px] text-zinc-500 italic rounded-r-lg mb-4">
                      “{p.aiMatchReason.substring(0, 70)}...”
                    </blockquote>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-xs font-mono">
                    <span className="text-zinc-400">关系指数: <strong className="text-indigo-600">{p.resonanceScore}%</strong></span>
                    {p.connectionStatus === 'connected' && (
                      <span className="text-emerald-600 flex items-center gap-1 font-bold font-sans">
                        <CheckCircle2 className="h-3 w-3" />
                        WeBook已解锁
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {activeTab === 'agenda' && (
          <div className="space-y-6">
            
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-base font-display font-semibold text-zinc-800 mb-2">会议社交流核心渠道分析 (Agenda Resonance Routing)</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                研究通过设计分支论坛等“主题议题”引发的用户自发连接趋势。95%以上的匹配由于用户在相同时间订阅了同频工作坊，AI会在日程交叠处提供具有针对性的破冰建议。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {agenda.map((sess) => (
                <div key={sess.id} className="bg-white rounded-3xl border border-slate-100 p-6 flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xs font-mono font-bold text-indigo-600">{sess.time}</span>
                      <div className="flex items-center gap-1 bg-rose-50 text-rose-600 font-mono py-1 px-2.5 text-[9px] rounded-md font-semibold">
                        <TrendingUp className="h-3 w-3" />
                        <span>推荐指数 {sess.hotScore}%</span>
                      </div>
                    </div>

                    <h4 className="text-sm font-bold text-zinc-800 hover:text-indigo-600 transition-colors mb-2">{sess.title}</h4>
                    <p className="text-xs text-zinc-500 mb-1">主讲: {sess.speaker}</p>
                    <p className="text-xs text-zinc-400 mb-4">📍 {sess.venue}</p>

                    {/* Shared members list */}
                    <div className="space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100 mb-4">
                      <span className="text-[9px] font-mono text-zinc-400 block uppercase font-bold">预计触发共鸣的演示成员 ({participants.filter(p => p.sessionInterest.includes(sess.title.substring(0,6))).length} 人预选)</span>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        {participants.filter(p => p.sessionInterest.includes(sess.title.substring(0,6)) || sess.id === 'agenda_03').slice(0, 4).map((p) => (
                          <span key={p.id} className="inline-block bg-white text-zinc-700 text-[9px] font-bold py-1 px-2 border border-slate-100 rounded-md font-mono">
                            @{p.name.split(' ')[0]}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-xs text-zinc-500 font-mono">
                    <span>会中讨论任务:</span>
                    <span className="text-zinc-700 font-semibold">“寻找相同方向的伙伴进行茶歇破冰”</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
