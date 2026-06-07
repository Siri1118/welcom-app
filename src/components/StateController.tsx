/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, RefreshCw, AlertTriangle, Database, Trash2, ArrowRightLeft, Radio, Network } from 'lucide-react';
import { Participant } from '../types';

interface StateControllerProps {
  isLoading: boolean;
  isEmpty: boolean;
  triggerLoading: () => void;
  toggleEmptyState: () => void;
  triggerNetworkError: () => void;
  resetAllConnections: () => void;
  viewMode: 'mini-program' | 'organizer-dashboard';
  setViewMode: (mode: 'mini-program' | 'organizer-dashboard') => void;
  totalConnections: number;
  pendingInvitations: number;
}

export default function StateController({
  isLoading,
  isEmpty,
  triggerLoading,
  toggleEmptyState,
  triggerNetworkError,
  resetAllConnections,
  viewMode,
  setViewMode,
  totalConnections,
  pendingInvitations,
}: StateControllerProps) {
  return (
    <div className="glass-panel-dark rounded-3xl p-6 text-white h-full relative overflow-hidden flex flex-col justify-between">
      {/* Background soft glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div>
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-xs uppercase tracking-widest font-mono text-zinc-400">WEIcoME Interactive Engine</span>
        </div>

        <h2 className="text-2xl font-display font-medium tracking-tight mb-2">原型测试控制台</h2>
        <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
          点击下方指令，模拟微信小程序多变的触达环境。在同一会场下体验 AI 镜像算法的反馈机制。
        </p>

        {/* Core Switch */}
        <div className="mb-8">
          <label className="text-xs text-zinc-400 block mb-2.5 font-mono">演示视图切换 (Dual-View Matrix)</label>
          <div className="grid grid-cols-2 p-1 bg-zinc-950/80 rounded-xl border border-zinc-800">
            <button
              onClick={() => setViewMode('mini-program')}
              className={`py-2 px-3 text-xs rounded-lg font-medium transition-all ${
                viewMode === 'mini-program'
                  ? 'bg-violet-600 text-white shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              📱 移动端小程序
            </button>
            <button
              onClick={() => setViewMode('organizer-dashboard')}
              className={`py-2 px-3 text-xs rounded-lg font-medium transition-all ${
                viewMode === 'organizer-dashboard'
                  ? 'bg-violet-600 text-white shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              📊 主办方数据看版
            </button>
          </div>
        </div>

        {/* Simulation Buttons */}
        <div className="space-y-3.5 mb-8">
          <label className="text-xs text-zinc-400 block font-mono">交互状态模拟 (State Injectors)</label>

          {/* Loading */}
          <button
            onClick={triggerLoading}
            disabled={isLoading}
            className="w-full flex items-center justify-between py-2.5 px-3.5 bg-white/5 hover:bg-white/10 active:bg-white/15 disabled:opacity-40 rounded-xl border border-white/5 hover:border-white/10 transition-all text-left text-xs text-white"
          >
            <div className="flex items-center gap-2.5">
              <RefreshCw className={`h-4 w-4 text-violet-400 ${isLoading ? 'animate-spin' : ''}`} />
              <div>
                <span className="font-medium text-zinc-200">模拟加载状态 (API Loading)</span>
                <span className="block text-[10px] text-zinc-400 mt-0.5">模拟一键请求服务器镜像及AI算法推荐</span>
              </div>
            </div>
            <span className="text-[9px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-500 py-0.5 px-1.5 rounded">1.5s</span>
          </button>

          {/* Empty State */}
          <button
            onClick={toggleEmptyState}
            className={`w-full flex items-center justify-between py-2.5 px-3.5 rounded-xl border transition-all text-left text-xs ${
              isEmpty
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 hover:bg-amber-500/15'
                : 'bg-white/5 border-white/5 hover:border-white/10 text-white'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Database className={`h-4 w-4 ${isEmpty ? 'text-amber-400' : 'text-emerald-400'}`} />
              <div>
                <span className="font-medium text-zinc-200">{isEmpty ? '恢复数据集' : '模拟空状态 (Empty State)'}</span>
                <span className="block text-[10px] text-zinc-400 mt-0.5">清空推荐与关系数据以展示空白兜底页</span>
              </div>
            </div>
            <span className={`text-[9px] font-mono py-0.5 px-1.5 rounded ${isEmpty ? 'bg-amber-950 text-amber-400' : 'bg-zinc-900 text-zinc-500'}`}>
              {isEmpty ? 'Active' : 'Empty'}
            </span>
          </button>

          {/* Network Error Toast */}
          <button
            onClick={triggerNetworkError}
            className="w-full flex items-center justify-between py-2.5 px-3.5 bg-white/5 hover:bg-white/10 active:bg-white/15 rounded-xl border border-white/5 hover:border-white/10 transition-all text-left text-xs text-white"
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-4 w-4 text-red-400" />
              <div>
                <span className="font-medium text-zinc-200">网络错误仿真 (Network Toast)</span>
                <span className="block text-[10px] text-zinc-400 mt-0.5">模拟高网络延迟或掉线时的镜面防丢提示</span>
              </div>
            </div>
          </button>

          {/* Reset All */}
          <button
            onClick={resetAllConnections}
            className="w-full flex items-center justify-between py-2.5 px-3.5 bg-white/5 hover:bg-red-500/10 active:bg-red-500/15 rounded-xl border border-white/5 hover:border-red-500/20 transition-all text-left text-xs text-white"
          >
            <div className="flex items-center gap-2.5">
              <Trash2 className="h-4 w-4 text-zinc-400 hover:text-red-400" />
              <div>
                <span className="font-medium text-zinc-200">重置连接记录 (Reset)</span>
                <span className="block text-[10px] text-zinc-400 mt-0.5">还原所有人到未建立、待照应状态以重新演示</span>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Stats Board */}
      <div className="bg-zinc-950/70 border border-zinc-800 rounded-2xl p-4 font-mono text-xs">
        <div className="flex items-center gap-2 text-violet-400 font-bold uppercase tracking-wider text-[10px] mb-3 border-b border-zinc-800 pb-2">
          <Radio className="h-3 w-3 animate-pulse" />
          <span>实时镜像监测数据</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-zinc-500 block text-[10px]">双向共振 (Connected)</span>
            <span className="text-white text-base font-semibold">{totalConnections} 人次</span>
          </div>
          <div>
            <span className="text-zinc-500 block text-[10px]">待应对 (Pending Reciprocal)</span>
            <span className="text-violet-300 text-base font-semibold">{pendingInvitations} 人次</span>
          </div>
        </div>
        <div className="mt-3 text-[10px] text-zinc-500 flex items-center gap-1.5 border-t border-zinc-900 pt-2.5">
          <Network className="h-3 w-3 text-sky-400" />
          <span>ME-WE 镜像聚点模型已自动对齐</span>
        </div>
      </div>
    </div>
  );
}
