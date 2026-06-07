import React, { useState } from 'react';
import { 
  Flame, MessageSquare, QrCode, ThumbsUp, Bookmark, MessageSquare as MessageSquareIcon, SendHorizontal, 
  RefreshCw, Check, Send, AlertTriangle, HelpCircle, X, Clock, Eye 
} from 'lucide-react';
import { HeatmapArea, ForumPost, ExhibitItem } from '../types';

interface LiveTabProps {
  heatmapAreas: HeatmapArea[];
  setHeatmapAreas: React.Dispatch<React.SetStateAction<HeatmapArea[]>>;
  forumPosts: ForumPost[];
  setForumPosts: React.Dispatch<React.SetStateAction<ForumPost[]>>;
  exhibitItems: ExhibitItem[];
  setExhibitItems: React.Dispatch<React.SetStateAction<ExhibitItem[]>>;
  onTriggerToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onAddLog: (message: string, type: 'connect_request' | 'connect_success' | 'explore_match' | 'join_cohort') => void;

  // Lifted States for Exhibits and Forums
  selectedExhibitId: string | null;
  setSelectedExhibitId: (id: string | null) => void;
  showScanner: boolean;
  setShowScanner: (b: boolean) => void;
  exhibitCommentText: string;
  setExhibitCommentText: (t: string) => void;
  exhibitCommentIsQuestion: boolean;
  setExhibitCommentIsQuestion: (b: boolean) => void;
  forumCategoryFilter: 'all' | 'bullet' | 'viewpoint' | 'question' | 'comment';
  setForumCategoryFilter: (filter: 'all' | 'bullet' | 'viewpoint' | 'question' | 'comment') => void;
  newPostText: string;
  setNewPostText: (t: string) => void;
  newPostCategory: 'bullet' | 'viewpoint' | 'question' | 'comment';
  setNewPostCategory: (cat: 'bullet' | 'viewpoint' | 'question' | 'comment') => void;
  isPostingAnonymous: boolean;
  setIsPostingAnonymous: (b: boolean) => void;
  openReplyPostId: string | null;
  setOpenReplyPostId: (id: string | null) => void;
  replyText: string;
  setReplyText: (t: string) => void;

  // Handlers
  handleLikePost: (postId: string) => void;
  handleCreatePost: () => void;
  handleCreateReply: (postId: string) => void;
  handleLikeExhibit: (id: string, title: string) => void;
  handleBookmarkExhibit: (id: string, title: string) => void;
  handleCreateExhibitComment: (exId: string) => void;
}

export default function LiveTab({
  heatmapAreas,
  setHeatmapAreas,
  forumPosts,
  setForumPosts,
  exhibitItems,
  setExhibitItems,
  onTriggerToast,
  onAddLog,
  selectedExhibitId,
  setSelectedExhibitId,
  showScanner,
  setShowScanner,
  exhibitCommentText,
  setExhibitCommentText,
  exhibitCommentIsQuestion,
  setExhibitCommentIsQuestion,
  forumCategoryFilter,
  setForumCategoryFilter,
  newPostText,
  setNewPostText,
  newPostCategory,
  setNewPostCategory,
  isPostingAnonymous,
  setIsPostingAnonymous,
  openReplyPostId,
  setOpenReplyPostId,
  replyText,
  setReplyText,
  handleLikePost,
  handleCreatePost,
  handleCreateReply,
  handleLikeExhibit,
  handleBookmarkExhibit,
  handleCreateExhibitComment
}: LiveTabProps) {
  const [liveSubTab, setLiveSubTab] = useState<'pulse' | 'forum' | 'exhibit'>('pulse');
  const [userPollVote, setUserPollVote] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-full relative">
      {/* Smartphone scanner overlays if active */}
      {showScanner && (
        <div className="absolute inset-0 bg-black/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 text-center text-white">
          <div className="relative w-48 h-48 border-2 border-dashed border-emerald-400 rounded-3xl p-1 overflow-hidden flex items-center justify-center">
            <div className="absolute left-0 right-0 h-0.5 bg-emerald-400 animate-[bounce_2s_infinite]"></div>
            <QrCode className="h-24 w-24 text-emerald-400 stroke-1" />
          </div>
          <h3 className="text-sm font-display font-semibold mt-6 text-emerald-500 animate-pulse">
            正在捕捉展位学术二维码...
          </h3>
          <p className="text-[10px] text-zinc-400 mt-2 max-w-[200px] leading-relaxed">
            请朝向前沿体验装置 B1/B3 侧旁的二维码。系统将无缝投射本案的交互档案与学术对位会话。
          </p>
          
          <button 
            onClick={() => {
              setShowScanner(false);
              setSelectedExhibitId('exhibit_01');
              onTriggerToast('🟢 对位扫描成功！已解锁《触觉皮肤：多维感知镜》前沿设计详情。', 'success');
              onAddLog('扫码解锁展品：您通过现场扫码，同步了 B3 展商《多维感知镜》的创意档案。', 'explore_match');
            }}
            className="mt-6 text-[10px] bg-white/10 hover:bg-white/15 px-4 py-1.5 rounded-xl font-mono text-zinc-200 cursor-pointer border border-white/5"
          >
            [ 虚拟扫码通过 ]
          </button>
        </div>
      )}

      {/* Top switch selector */}
      <div className="px-5 pt-4 pb-2 shrink-0">
        <div className="flex bg-zinc-100 p-1 rounded-2xl gap-0.5 select-none">
          {(['pulse', 'forum', 'exhibit'] as const).map(tab => (
            <button
              key={tab}
              id={`live-subtab-${tab}`}
              onClick={() => setLiveSubTab(tab)}
              className={`flex-1 text-[10px] font-bold py-1.5 rounded-xl transition-all cursor-pointer ${
                liveSubTab === tab 
                  ? 'bg-white shadow-xs text-indigo-700' 
                  : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              {tab === 'pulse' && '⚡ 会场人流'}
              {tab === 'forum' && '💬 实时交流'}
              {tab === 'exhibit' && '📦 展品互动'}
            </button>
          ))}
        </div>
      </div>

      {/* SUB-SECTION A: HEATMAP AREAS */}
      {liveSubTab === 'pulse' && (
        <div className="flex-1 p-5 space-y-4 overflow-y-auto no-scrollbar pb-10">
          <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 rounded-3xl p-4 text-white border border-white/5 shadow-md">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[9px] font-mono bg-white/10 px-2 py-0.5 rounded tracking-wider uppercase font-semibold">
                匿名人群密度
              </span>
              <div className="flex items-center gap-1.5 text-xs text-indigo-300">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping"></span>
                <span className="font-mono text-[9px] font-bold">实时人流量</span>
              </div>
            </div>
            <h3 className="text-xs font-semibold">会场人流量实时看板</h3>
            <p className="text-[9.5px] text-zinc-300 mt-1 leading-relaxed">
              系统利用现场无感知蓝牙定位低功耗信标检测，客流量数据完全匿名以保护您的隐私，帮助您找到舒适或者热闹的研究方向碰头区。
            </p>
            
            {/* Simulator shuffle button */}
            <button
              id="pulse-shuffle-trigger"
              onClick={() => {
                setHeatmapAreas(prev => prev.map(area => {
                  const delta = Math.floor(Math.random() * 9) - 4; // +-4
                  let newLive = Math.max(5, Math.min(area.capacity, area.liveCount + delta));
                  let idx = Math.round((newLive / area.capacity) * 100);
                  let status: 'Peak' | 'Active' | 'Spacious' | 'Cooldown' = 'Active';
                  if (idx >= 80) status = 'Peak';
                  else if (idx >= 45) status = 'Active';
                  else if (idx >= 20) status = 'Cooldown';
                  else status = 'Spacious';
                  return {
                    ...area,
                    liveCount: newLive,
                    densityIndex: idx,
                    status,
                    recentPulseTime: '刚刚'
                  };
                }));
                onTriggerToast('⚡ 实时客流低功耗蓝牙信标已同步，现场热度全网更新！', 'success');
              }}
              className="mt-3.5 w-full bg-white/10 hover:bg-white/15 text-white text-[9.5px] font-bold py-1.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all text-center border border-white/5 active:scale-95 cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" />
              点击更新人流量状态，每10min自动更新一次
            </button>
          </div>

          {/* Area cards list */}
          <div className="space-y-3">
            {heatmapAreas.map((area) => {
              const isPeak = area.status === 'Peak';
              const isActive = area.status === 'Active';
              
              return (
                <div 
                  key={area.id}
                  className="bg-white rounded-3xl p-4 border border-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[8px] font-mono text-zinc-400 block tracking-wide">{area.location}</span>
                      <h4 className="text-xs font-bold text-zinc-805 flex items-center gap-1 mt-0.5">
                        {area.name}
                        <span className={`h-2 w-2 rounded-full ${
                          isPeak ? 'bg-rose-500 animate-pulse' : isActive ? 'bg-indigo-500' : 'bg-slate-300'
                        }`} />
                      </h4>
                    </div>
                    
                    <div className="text-right">
                      <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold ${
                        isPeak 
                          ? 'bg-rose-100 text-rose-805' 
                          : isActive 
                            ? 'bg-indigo-50 text-indigo-705' 
                            : 'bg-zinc-100 text-zinc-650'
                      }`}>
                        {isPeak ? '🌋 拥挤' : isActive ? '⚡ 活跃' : '🍃 闲适'}
                      </span>
                    </div>
                  </div>

                  <p className="text-[9.5px] text-zinc-500 leading-relaxed bg-zinc-50 p-2.5 rounded-2xl border border-zinc-100 mb-2.5 font-sans">
                    {area.description}
                  </p>

                  {/* Visual density percentage bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[8.5px] font-mono text-zinc-400">
                      <span>估测占用比: {area.densityIndex}%</span>
                      <span>{area.liveCount} / {area.capacity} 人</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          isPeak 
                            ? 'bg-gradient-to-r from-orange-500 to-rose-600' 
                            : isActive 
                              ? 'bg-gradient-to-r from-violet-500 to-indigo-600' 
                              : 'bg-zinc-400'
                        }`}
                        style={{ width: `${area.densityIndex}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-SECTION B: LIVE DISCUSSION FORUM BOARD + POLL */}
      {liveSubTab === 'forum' && (
        <div className="flex-1 p-5 space-y-4 overflow-y-auto no-scrollbar pb-10">
          
          {/* CUSTOM LIVE POLL */}
          <div className="bg-white rounded-3xl p-4 border border-zinc-100 space-y-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.05)]" id="forum-live-poll">
            <div className="flex justify-between items-center pb-1.5 border-b border-zinc-50">
              <span className="text-[10px] font-bold text-rose-600 flex items-center gap-1 font-mono uppercase">
                <Flame className="h-3.5 w-3.5 text-rose-500 animate-pulse" />
                现场学术互动微投选
              </span>
              <span className="text-[8.5px] text-zinc-400">已投 248 票</span>
            </div>
            <p className="text-[10px] text-zinc-800 font-bold leading-relaxed">
              你认为居家无感知慢性病管理中，最大的服务核心摩擦点在哪里？
            </p>
            <div className="space-y-2 text-[9.5px]">
              {[
                { key: 'A', text: '传感器在复杂日常生活场景拾取的时空迟滞', percent: 32 },
                { key: 'B', text: '老龄群体的长效自主依从意愿与心理衰减', percent: 54 },
                { key: 'C', text: '对敏感生物数据的微追踪收集引发的隐私不安', percent: 14 }
              ].map(opt => (
                <button
                  key={opt.key}
                  onClick={() => {
                    if (userPollVote) {
                      onTriggerToast('🗳️ 您已经投掷过学术神圣一票了哦！', 'info');
                      return;
                    }
                    setUserPollVote(opt.key);
                    onTriggerToast(`🗳️ 投选成功！您选中了对位方向 ${opt.key}，会场大屏百分比即刻刷新。`, 'success');
                  }}
                  className={`w-full p-2.5 border rounded-2xl text-left transition-all relative overflow-hidden flex justify-between items-center ${
                    userPollVote === opt.key 
                      ? 'border-indigo-600 bg-indigo-50/20 font-bold text-indigo-900' 
                      : 'border-zinc-100 hover:bg-zinc-50 bg-white text-zinc-700'
                  }`}
                >
                  {/* Visual percentage progress bg */}
                  {userPollVote && (
                    <div 
                      className={`absolute top-0 left-0 bottom-0 z-0 bg-indigo-100/30 transition-all duration-700`}
                      style={{ width: `${opt.percent + (userPollVote === opt.key ? 1 : 0)}%` }}
                    />
                  )}
                  <span className="z-10 flex-1 pr-3">{opt.key}. {opt.text}</span>
                  {userPollVote && (
                    <span className="z-10 font-bold font-mono text-indigo-700 text-xs shrink-0">
                      {opt.percent + (userPollVote === opt.key ? 1 : 0)}%
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Categories switcher inside forum */}
          <div className="flex bg-zinc-100 p-1 rounded-2xl gap-0.5 select-none shrink-0" id="forum-filter">
            {(['all', 'viewpoint', 'question'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setForumCategoryFilter(cat)}
                className={`flex-1 text-[9.5px] font-bold py-1.5 rounded-xl transition-all cursor-pointer ${
                  forumCategoryFilter === cat 
                    ? 'bg-white shadow-3xs text-indigo-605' 
                    : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                {cat === 'all' && '💬 全部'}
                {cat === 'viewpoint' && '💡 观点'}
                {cat === 'question' && '❓ 提问'}
              </button>
            ))}
          </div>

          {/* Post creation block */}
          <div className="bg-white rounded-3xl p-3.5 border border-zinc-100 space-y-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
            <span className="text-[10px] font-bold font-mono text-indigo-900 flex items-center gap-1">
              🔮 快速发表观点或提问
            </span>
            
            <textarea
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
              placeholder="对慢病老龄依从性、具身交互或目前展位作品有灵感？发表您的观点或提问吧，系统会自动对位分发。"
              className="w-full h-14 bg-zinc-50 outline-none border border-zinc-100 rounded-xl p-2.5 text-[10.5px] text-zinc-700 placeholder:text-zinc-400 focus:bg-white focus:border-indigo-200 transition-all font-sans"
            />

            <div className="flex justify-between items-center text-[9.5px] pt-0.5">
              <div className="flex gap-1.5">
                {(['viewpoint', 'question'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setNewPostCategory(cat)}
                    className={`px-2 py-0.5 rounded border font-medium cursor-pointer text-[8px] ${
                      newPostCategory === cat 
                        ? 'bg-zinc-900 border-zinc-900 text-white font-bold' 
                        : 'bg-white border-zinc-200 text-zinc-500'
                    }`}
                  >
                    {cat === 'viewpoint' && '💡 观点'}
                    {cat === 'question' && '❓ 提问'}
                  </button>
                ))}
              </div>

              <label className="flex items-center gap-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isPostingAnonymous}
                  onChange={(e) => setIsPostingAnonymous(e.target.checked)}
                  className="h-3 w-3 accent-indigo-600 rounded"
                />
                <span className="text-zinc-500 text-[9px] font-medium">匿名发表</span>
              </label>
            </div>

            <button
              onClick={handleCreatePost}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold py-1.5 rounded-xl flex items-center justify-center gap-1 transition-all shadow-3xs cursor-pointer active:scale-95"
            >
              <SendHorizontal className="h-3.5 w-3.5" />
              一键发表
            </button>
          </div>

          {/* Posts list */}
          <div className="space-y-3.5">
            {forumPosts
              .filter(p => forumCategoryFilter === 'all' || p.category === forumCategoryFilter)
              .map(post => (
                <div 
                  key={post.id}
                  className={`bg-white rounded-3xl p-4 border transition-all shadow-[0_4px_20px_rgba(0,0,0,0.05)] ${
                    post.isPinned ? 'bg-indigo-50/20 border-indigo-200/50' : 'border-zinc-100'
                  }`}
                >
                  {post.isPinned && (
                    <span className="inline-flex items-center gap-1 bg-indigo-150 text-indigo-805 text-[7.5px] px-2 py-0.2 rounded font-bold mb-2 font-mono uppercase tracking-wide">
                      📌 置顶研讨主轴
                    </span>
                  )}

                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`h-7 w-7 rounded-lg bg-gradient-to-tr ${post.authorGradient} text-white text-[9px] font-bold flex items-center justify-center font-mono`}>
                        {post.authorName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-[10px] font-bold text-zinc-800 flex items-center gap-1">
                          {post.authorName}
                          {post.authorRole && (
                            <span className="text-[7.5px] bg-slate-150 text-zinc-500 px-1 py-0.1 rounded font-normal font-sansScale">
                              {post.authorRole}
                            </span>
                          )}
                        </h4>
                        <span className="text-[8.5px] text-zinc-400 block">{post.timestamp}</span>
                      </div>
                    </div>

                    <span className="text-[8.5px] font-mono text-zinc-400 font-bold uppercase">
                      {post.category === 'bullet' && '⭐ 弹幕'}
                      {post.category === 'question' && '❓ 提问'}
                      {post.category === 'viewpoint' && '💡 观点'}
                    </span>
                  </div>

                  <p className="text-[10.5px] text-zinc-700 leading-relaxed font-sans mb-3 text-justify">
                    {post.content}
                  </p>

                  <div className="flex items-center justify-between border-t border-zinc-50 pt-2 flex-row-reverse text-[9.5px]">
                    <button
                      onClick={() => setOpenReplyPostId(openReplyPostId === post.id ? null : post.id)}
                      className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer font-bold font-mono"
                    >
                      <MessageSquare className="h-3 w-3" />
                      <span>查看探讨 ({post.repliesList.length})</span>
                    </button>

                    <button
                      onClick={() => handleLikePost(post.id)}
                      className="flex items-center gap-1 text-zinc-550 hover:text-indigo-650 cursor-pointer"
                    >
                      <ThumbsUp className="h-3 w-3 stroke-[2.5]" />
                      <span>点赞 ({post.likes})</span>
                    </button>
                  </div>

                  {/* Reply container inside post card */}
                  {openReplyPostId === post.id && (
                    <div className="mt-2.5 pt-2.5 border-t border-dashed border-zinc-100 space-y-2">
                      {post.repliesList.map(rep => (
                        <div key={rep.id} className="bg-zinc-50 p-2.5 rounded-2xl text-[9.5px] leading-relaxed">
                          <div className="flex justify-between font-bold text-zinc-800">
                            <span>{rep.authorName}</span>
                            <span className="text-[8px] text-zinc-400 font-normal">{rep.timestamp}</span>
                          </div>
                          <p className="text-zinc-600 mt-0.5">{rep.content}</p>
                        </div>
                      ))}

                      <div className="flex gap-1.5 pt-1">
                        <input
                          type="text"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="学术探讨点评，打字回射..."
                          className="flex-1 bg-zinc-50 border border-zinc-100 rounded-lg px-2 text-[9.5px] outline-none focus:bg-white focus:border-indigo-200"
                        />
                        <button
                          onClick={() => handleCreateReply(post.id)}
                          className="bg-zinc-900 hover:bg-zinc-800 text-white text-[9.5px] font-bold px-3 py-1 rounded-lg cursor-pointer"
                        >
                          回复
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}

      {/* SUB-SECTION C: EXHIBIT GALLERY */}
      {liveSubTab === 'exhibit' && (
        <div className="flex-1 flex flex-col min-h-0">
          {selectedExhibitId ? (
            /* DETAIL EXHIBIT VIEW */
            (() => {
              const item = exhibitItems.find(ex => ex.id === selectedExhibitId);
              if (!item) return null;

              return (
                <div className="flex-1 p-5 space-y-4 overflow-y-auto no-scrollbar pb-10">
                  <button 
                    onClick={() => setSelectedExhibitId(null)}
                    className="text-indigo-600 font-bold flex items-center gap-0.5 hover:underline text-[9.5px] mb-1 cursor-pointer font-mono"
                  >
                    ← 返回展台作品目录
                  </button>

                  <div className={`relative h-28 rounded-3xl bg-gradient-to-br ${item.imageUrl} p-4.5 text-white flex flex-col justify-end overflow-hidden shadow-sm`}>
                    <div className="absolute top-3 right-3 p-1 px-2 bg-white/15 rounded text-[7.5px] font-mono border border-white/5">
                      QR SCANNED
                    </div>
                    <h3 className="text-xs font-bold leading-none text-white mb-1">{item.title}</h3>
                    <p className="text-[8.5px] text-zinc-200 font-mono">{item.creator}</p>
                  </div>

                  <div className="bg-white rounded-3xl p-3.5 border border-zinc-100 space-y-1 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                    <span className="text-[8px] text-zinc-400 font-mono block tracking-wider uppercase">学术作者背景</span>
                    <h4 className="text-[10px] font-bold text-zinc-800">{item.creator}</h4>
                    <p className="text-[9.5px] text-zinc-500 leading-normal">{item.creatorProfile}</p>
                  </div>

                  <div className="bg-white rounded-3xl p-3.5 border border-zinc-100 space-y-1 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                    <span className="text-[8px] text-zinc-400 font-mono block tracking-wider uppercase">💡 设计核心概念 (Philosophy)</span>
                    <p className="text-[10px] text-indigo-950 leading-relaxed font-serif bg-indigo-50/40 p-2.5 rounded-2xl border border-indigo-100/20 italic">
                      {item.concept}
                    </p>
                  </div>

                  <div className="bg-white rounded-3xl p-3.5 border border-zinc-100 space-y-1 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                    <span className="text-[8px] text-zinc-400 font-mono block tracking-wider uppercase">📝 装置与交互服务链路</span>
                    <p className="text-[9.5px] text-zinc-600 leading-relaxed font-sans">{item.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center select-none">
                    <button
                      onClick={() => handleLikeExhibit(item.id, item.title)}
                      className="bg-white hover:bg-zinc-50 p-3 rounded-2xl border border-zinc-100 text-[9.5px] font-bold text-zinc-700 flex flex-col items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer"
                    >
                      <ThumbsUp className="h-4 w-4 text-rose-500 fill-rose-50" />
                      <span>点赞惊叹 ({item.likes})</span>
                    </button>

                    <button
                      onClick={() => handleBookmarkExhibit(item.id, item.title)}
                      className="bg-white hover:bg-zinc-50 p-4 rounded-2xl border border-zinc-100 text-[9.5px] font-bold text-zinc-700 flex flex-col items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer"
                    >
                      <Bookmark className="h-4 w-4 text-amber-500 fill-amber-50" />
                      <span>收录学术库 ({item.bookmarks})</span>
                    </button>
                  </div>

                  {/* Critique forum and interactive comment box */}
                  <div className="bg-white rounded-3xl p-3.5 border border-zinc-100 space-y-3 shadow-[0_4px_20px_rgba(0,0,0,0.05)] mb-2">
                    <span className="text-[9.5px] font-bold font-mono text-zinc-400 block pb-1 border-b border-zinc-50 uppercase">
                      学者对位评价交流区
                    </span>

                    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                      {item.comments.map(c => (
                        <div key={c.id} className="bg-zinc-50/70 p-2 rounded-2xl border border-zinc-100/30 text-[9.5px] leading-relaxed">
                          <div className="flex justify-between font-bold text-zinc-800">
                            <span className="flex items-center gap-1">
                              {c.author}
                              {c.isQuestion && (
                                <span className="bg-amber-100 text-amber-800 font-bold px-1 rounded text-[7px]">
                                  提问专家
                                </span>
                              )}
                            </span>
                            <span className="text-[8px] text-zinc-400 font-normal">{c.timestamp}</span>
                          </div>
                          <p className="text-zinc-650 mt-0.5 leading-snug">{c.content}</p>
                        </div>
                      ))}
                    </div>

                    {/* Critique submit */}
                    <div className="space-y-1.5 pt-1.5 border-t border-dashed border-zinc-100">
                      <input
                        type="text"
                        value={exhibitCommentText}
                        onChange={(e) => setExhibitCommentText(e.target.value)}
                        placeholder="向该设计师写下意见或学术询问..."
                        className="w-full bg-zinc-50 outline-none border border-zinc-100 rounded-xl p-2 text-[10px] focus:bg-white focus:border-indigo-200"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleCreateExhibitComment(item.id);
                          }
                        }}
                      />

                      <div className="flex justify-between items-center text-[9.5px] pt-1">
                        <label className="flex items-center gap-1 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={exhibitCommentIsQuestion}
                            onChange={(e) => setExhibitCommentIsQuestion(e.target.checked)}
                            className="h-3 w-3 accent-indigo-600 rounded"
                          />
                          <span className="text-zinc-500 font-medium text-[8.5px]">标记为学术提问</span>
                        </label>

                        <button
                          onClick={() => handleCreateExhibitComment(item.id)}
                          className="bg-zinc-900 hover:bg-zinc-800 text-white py-1 px-3.5 rounded-lg text-[9px] font-bold font-mono transition-all cursor-pointer"
                        >
                          提交探讨
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()
          ) : (
            /* GALLERY LIST VIEW MODE */
            <div className="flex-1 p-5 space-y-4 overflow-y-auto no-scrollbar pb-10">
              {/* QR Scan quick launch slider */}
              <div className="bg-gradient-to-tr from-emerald-500/5 to-teal-500/10 border border-emerald-500/20 rounded-3xl p-4 flex items-center justify-between shadow-3xs hover:border-emerald-555 transition-all">
                <div className="space-y-0.5 pr-2">
                  <h4 className="text-xs font-bold text-teal-900 flex items-center gap-1">
                    <QrCode className="h-4 w-4 text-emerald-600 inline" />
                    扫码参与展品互动
                  </h4>
                  <p className="text-[10px] text-zinc-500 font-sans leading-normal">
                    扫描作品立架上的二维码或近场碰触NFC加载装置介绍，在线与设计学者写留言。
                  </p>
                </div>
                <button
                  id="scanner-launch-button"
                  onClick={() => setShowScanner(true)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 px-3.5 rounded-xl text-[10px] transition-all tracking-wide shadow-xs shrink-0 cursor-pointer active:scale-95"
                >
                  去扫码
                </button>
              </div>

              {/* Exhibit catalog cards mapping */}
              <div className="space-y-3">
                <span className="text-[8.5px] font-mono font-bold uppercase text-zinc-400 tracking-wider block">
                  ✦ 前沿服务与大健康实体触点装置 ({exhibitItems.length})
                </span>

                {exhibitItems.map(item => (
                  <div
                    key={item.id}
                    id={`exhibit-card-${item.id}`}
                    onClick={() => setSelectedExhibitId(item.id)}
                    className="bg-white rounded-3xl p-4 border border-zinc-100 hover:border-indigo-120 transition-all cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col"
                  >
                    <div className="flex justify-between items-start mb-1.5">
                      <div>
                        <span className="text-[8px] text-zinc-450 block font-mono">B3 前沿展馆 ➔</span>
                        <h4 className="text-xs font-bold text-zinc-800 mt-0.5">{item.title}</h4>
                      </div>
                      <span className="text-[8.5px] bg-indigo-50 border border-indigo-100/30 px-1.5 py-0.2 rounded text-indigo-705 font-mono font-bold leading-none shrink-0 text-center">
                        查看详情 ({item.comments.length})
                      </span>
                    </div>

                    <p className="text-[10px] text-zinc-500 line-clamp-2 leading-relaxed bg-zinc-50/50 p-2.5 rounded-2xl mb-1 border border-zinc-100/30 font-sans">
                      {item.creator} • “{item.concept.substring(0, 50)}...”
                    </p>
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
