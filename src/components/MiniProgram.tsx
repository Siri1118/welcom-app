/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Compass, Sparkles, MapPin, Calendar, ArrowRight, Search, 
  Check, Clock, ChevronRight, X, Bookmark, Send, CheckCircle2, 
  AlertTriangle, Radio, HelpCircle, Network, Flame, MessageSquare, 
  QrCode, Users, FileText, SendHorizontal, ThumbsUp, Heart, ExternalLink, RefreshCw,
  Home, Ticket, Share2, Award, Shield, Bell, Copy
} from 'lucide-react';
import { Participant, PosterSection, HeatmapArea, ForumPost, ExhibitItem, ResonanceCohort } from '../types';
import HomeTab from './HomeTab';
import ConnectTab from './ConnectTab';
import LiveTab from './LiveTab';
import MeTab from './MeTab';
import { DEFAULT_EVENT_ID, welcomeApi } from '../services/api';

interface MiniProgramProps {
  participants: Participant[];
  myProfile: Participant;
  isLoading: boolean;
  isEmpty: boolean;
  networkError: boolean;
  onUpdateParticipantStatus: (id: string, status: 'none' | 'pending' | 'connected' | 'rejected', meetDetails?: any) => void;
  onAddLog: (message: string, type: 'connect_request' | 'connect_success' | 'explore_match' | 'join_cohort') => void;
  onTriggerToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  
  // Shared States from App.tsx
  heatmapAreas: HeatmapArea[];
  setHeatmapAreas: React.Dispatch<React.SetStateAction<HeatmapArea[]>>;
  forumPosts: ForumPost[];
  setForumPosts: React.Dispatch<React.SetStateAction<ForumPost[]>>;
  exhibitItems: ExhibitItem[];
  setExhibitItems: React.Dispatch<React.SetStateAction<ExhibitItem[]>>;
  resonanceCohorts: ResonanceCohort[];
  setResonanceCohorts: React.Dispatch<React.SetStateAction<ResonanceCohort[]>>;
}

export default function MiniProgram({
  participants,
  myProfile,
  isLoading,
  isEmpty,
  networkError,
  onUpdateParticipantStatus,
  onAddLog,
  onTriggerToast,
  heatmapAreas,
  setHeatmapAreas,
  forumPosts,
  setForumPosts,
  exhibitItems,
  setExhibitItems,
  resonanceCohorts,
  setResonanceCohorts
}: MiniProgramProps) {
  // Navigation: One of the 4 One-Level bottom tabs
  const [activeTab, setActiveTab] = useState<'home' | 'connect' | 'live' | 'me'>('home');
  const [homeSubTab, setHomeSubTab] = useState<'mirror' | 'schedule' | 'ticket'>('mirror');
  const [connectSubTab, setConnectSubTab] = useState<'explore' | 'feed'>('explore');
  const [liveSubTab, setLiveSubTab] = useState<'pulse' | 'forum' | 'exhibit'>('pulse');
  const [meSubTab, setMeSubTab] = useState<'contacts' | 'cohorts'>('contacts');

  // Interactive Poll Voting state
  const [userPollVote, setUserPollVote] = useState<string | null>(null);
  const [pollVotes, setPollVotes] = useState({
    A: 42,
    B: 28,
    C: 15,
  });

  const [selectedTag, setSelectedTag] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Forum States
  const [forumCategoryFilter, setForumCategoryFilter] = useState<'all' | 'bullet' | 'viewpoint' | 'question' | 'comment'>('all');
  const [newPostText, setNewPostText] = useState<string>('');
  const [newPostCategory, setNewPostCategory] = useState<'bullet' | 'viewpoint' | 'question' | 'comment'>('viewpoint');
  const [isPostingAnonymous, setIsPostingAnonymous] = useState<boolean>(false);
  const [openReplyPostId, setOpenReplyPostId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState<string>('');

  // Exhibit States
  const [selectedExhibitId, setSelectedExhibitId] = useState<string | null>(null);
  const [showScanner, setShowScanner] = useState<boolean>(false);
  const [exhibitCommentText, setExhibitCommentText] = useState<string>('');
  const [exhibitCommentIsQuestion, setExhibitCommentIsQuestion] = useState<boolean>(false);

  // Cohort States
  const [selectedCohortId, setSelectedCohortId] = useState<string | null>(null);
  const [cohortChatMsgText, setCohortChatMsgText] = useState<string>('');

  // Navigation stack
  const [selectedUser, setSelectedUser] = useState<Participant | null>(null);
  
  // Connection Modal state
  const [showConnectModal, setShowConnectModal] = useState<boolean>(false);
  const [meetTime, setMeetTime] = useState<string>('15:30 下午茶歇');
  const [meetLoc, setMeetLoc] = useState<string>('2层学术沙龙区');
  const [meetPurpose, setMeetPurpose] = useState<string>('同方向交流');
  const [meetMemo, setMeetMemo] = useState<string>('');

  // Local bookmark states
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['user_chen']);

  // Filter tag selections for explore screen
  const filterTags = ['全部', '服务设计', '交互设计', 'AI 健康', '用户研究', '体验设计', '品牌设计'];

  // Match profiles depending on tag and query
  const displayRecommendedList = useMemo(() => {
    if (isEmpty) return [];
    return participants.filter(p => {
      const matchTag = selectedTag === '全部' || p.designDirections.includes(selectedTag) || p.interestTags.includes(selectedTag);
      const matchQuery = !searchQuery || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.role.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.institution.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.designDirections.some(d => d.toLowerCase().includes(searchQuery.toLowerCase())) || 
        p.interestTags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchTag && matchQuery;
    });
  }, [participants, selectedTag, searchQuery, isEmpty]);

  // Home page top recommendations (always show best matching scores, e.g., > 90)
  const homeRecommendations = useMemo(() => {
    if (isEmpty) return [];
    return participants
      .filter(p => p.resonanceScore >= 90)
      .sort((a, b) => b.resonanceScore - a.resonanceScore)
      .slice(0, 3);
  }, [participants, isEmpty]);

  // My bookings/bookmarks list
  const savedAttendees = useMemo(() => {
    return participants.filter(p => bookmarkedIds.includes(p.id));
  }, [participants, bookmarkedIds]);

  // Toggle bookmark function
  const handleToggleBookmark = (id: string, name: string) => {
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(prev => prev.filter(item => item !== id));
      onTriggerToast(`已从镜像暂存区移除 ${name}`, 'info');
    } else {
      setBookmarkedIds(prev => [...prev, id]);
      onTriggerToast(`⭐ ${name} 的镜像卡片已暂存`, 'success');
    }
  };

  // Submit connecting request
  const handleSubmitConnection = () => {
    if (!selectedUser) return;
    
    onUpdateParticipantStatus(selectedUser.id, 'pending', {
      time: meetTime,
      location: meetLoc,
      purpose: meetPurpose,
      memo: meetMemo
    });

    onAddLog(`您向【${selectedUser.name}】投射了连接愿望。选择契合点：${meetPurpose}，预约场所：${meetLoc}`, 'connect_request');
    onTriggerToast(`✨ 镜像已投射！等待【${selectedUser.name}】的照应。`, 'success');
    
    // Close modal, reset states, update current detail view
    setShowConnectModal(false);
    setSelectedUser(prev => prev ? { ...prev, connectionStatus: 'pending' } : null);
    
    // Reset forms
    setMeetMemo('');
  };

  // Approve/Accept incoming connection (Zhou Mei 'pending')
  const handleApproveIncoming = () => {
    onUpdateParticipantStatus('user_zhou', 'connected');
    onAddLog(`双方完成对称投射！李思丝 与 行业从业者【周美兰】建立了互照双向连接线。`, 'connect_success');
    onTriggerToast(`🤝 镜像完成双向反射！已在 WE 镜像解锁微信号联系通道。`, 'success');
  };

  // Decline/Reject incoming connection
  const handleDeclineIncoming = () => {
    onUpdateParticipantStatus('user_zhou', 'rejected');
    onTriggerToast(`已暂缓与该成员在会中的进一步连接。`, 'info');
  };

  // Interactive functions for the four REQUESTED core features:
  
  // 1. Forums likes and postings
  const handleLikePost = (postId: string) => {
    setForumPosts(prev => prev.map(p => {
      if (p.id === postId) {
        onTriggerToast('👍 已为您投射赞同共振！', 'success');
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    }));
  };

  const handleCreatePost = async () => {
    if (!newPostText.trim()) {
      onTriggerToast('💬 请先输入您想发表的内容', 'error');
      return;
    }

    const currentAuthorName = isPostingAnonymous ? '匿名代表' : '设计师李思丝 (我)';
    const currentAuthorGradient = isPostingAnonymous ? 'from-slate-400 to-slate-500' : 'from-violet-500 to-indigo-600';
    const currentAuthorRole = isPostingAnonymous ? '学术隐士' : '青年设计师';

    try {
      const newPost = await welcomeApi.createPost(DEFAULT_EVENT_ID, {
        content: newPostText,
        type: newPostCategory,
        anonymous: isPostingAnonymous,
      });
      setForumPosts(prev => [newPost, ...prev]);
      onAddLog(`【${currentAuthorName}】在交流大厅上架了新${newPostCategory === 'question' ? '提问' : '论点'}：${newPostText.substring(0, 30)}...`, 'join_cohort');
      onTriggerToast('✨ 发表完成！您的观点已广播于学术脉冲大厅。', 'success');
      setNewPostText('');
      setIsPostingAnonymous(false);
    } catch (error) {
      const fallbackPost: ForumPost = {
        id: `post_${Date.now()}`,
        authorName: currentAuthorName,
        authorGradient: currentAuthorGradient,
        authorRole: currentAuthorRole,
        content: newPostText,
        category: newPostCategory,
        likes: 0,
        repliesList: [],
        timestamp: '刚刚'
      };
      setForumPosts(prev => [fallbackPost, ...prev]);
      onTriggerToast(`后端暂不可用，已先保存在本地演示列表：${error instanceof Error ? error.message : '未知错误'}`, 'error');
      setNewPostText('');
      setIsPostingAnonymous(false);
    }
  };

  const handleCreateReply = (postId: string) => {
    if (!replyText.trim()) {
      onTriggerToast('💬 评论内容不能为空哦', 'error');
      return;
    }

    setForumPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const newReply = {
          id: `reply_${Date.now()}`,
          authorName: '设计师李思丝 (我)',
          content: replyText,
          timestamp: '刚刚'
        };
        onTriggerToast('✉️ 留言回复成功！', 'success');
        return {
          ...p,
          repliesList: [...p.repliesList, newReply]
        };
      }
      return p;
    }));

    setReplyText('');
    setOpenReplyPostId(null);
  };

  // 2. Exhibits feedback (likes, bookmarks, comments)
  const handleLikeExhibit = (id: string, title: string) => {
    setExhibitItems(prev => prev.map(ex => {
      if (ex.id === id) {
        onTriggerToast(`💖 赞同了该作品的设计哲学！`, 'success');
        return { ...ex, likes: ex.likes + 1 };
      }
      return ex;
    }));
  };

  const handleBookmarkExhibit = (id: string, title: string) => {
    setExhibitItems(prev => prev.map(ex => {
      if (ex.id === id) {
        onTriggerToast(`⭐️ 作品已经安全收录至您的会后共创灵感库！`, 'success');
        return { ...ex, bookmarks: ex.bookmarks + 1 };
      }
      return ex;
    }));
  };

  const handleCreateExhibitComment = (exId: string) => {
    if (!exhibitCommentText.trim()) {
      onTriggerToast('💬 请说点关于这个作品的学术感想吧', 'error');
      return;
    }

    setExhibitItems(prev => prev.map(ex => {
      if (ex.id === exId) {
        const newComment = {
          id: `ec_${Date.now()}`,
          author: '李思丝 (青年设计师)',
          content: exhibitCommentText,
          timestamp: '刚刚',
          isQuestion: exhibitCommentIsQuestion
        };
        onTriggerToast(`📝 ${exhibitCommentIsQuestion ? '提出问题' : '发表感想'}成功！展商会第一时间收到。`, 'success');
        return {
          ...ex,
          comments: [...ex.comments, newComment]
        };
      }
      return ex;
    }));

    onAddLog(`【李思丝】对展厅作品发表了学术热评：“${exhibitCommentText.substring(0, 30)}...”`, 'explore_match');
    setExhibitCommentText('');
    setExhibitCommentIsQuestion(false);
  };

  // 3. Cohorts Live Chats sending
  const handleSendCohortMessage = (cohortId: string) => {
    if (!cohortChatMsgText.trim()) return;

    setResonanceCohorts(prev => prev.map(ch => {
      if (ch.id === cohortId) {
        const newMsg = {
          id: `cm_${Date.now()}`,
          senderName: '李思丝 (我)',
          senderGradient: 'from-violet-500 to-indigo-600',
          message: cohortChatMsgText,
          timestamp: '刚刚'
        };
        return {
          ...ch,
          activeMessages: [...ch.activeMessages, newMsg]
        };
      }
      return ch;
    }));

    onAddLog(`您在群【${resonanceCohorts.find(c => c.id === cohortId)?.name.substring(2, 10)}...】发表了专业交流见解。`, 'join_cohort');
    setCohortChatMsgText('');
  };

  return (
    <div className="w-full max-w-[420px] mx-auto h-[840px] bg-slate-900 rounded-[50px] p-3.5 shadow-2xl border-4 border-slate-950 relative overflow-hidden flex flex-col">
      
      {/* Smartphone Hardware Notch overlay */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-950 rounded-b-2xl z-50 flex items-center justify-center">
        <div className="w-12 h-1 bg-zinc-800 rounded-full mb-1"></div>
      </div>

      {/* Internal View Container */}
      <div className="flex-1 bg-[#fbfbfe] rounded-[38px] overflow-hidden relative flex flex-col">
        
        {/* Phone Status Top bar */}
        <div className="bg-transparent h-[44px] px-[16px] flex justify-between items-center z-40 select-none w-full">
          <span className="font-medium text-zinc-900 text-[13px] font-sans antialiased tracking-normal leading-none">
            9:41
          </span>
          <div className="flex items-center gap-[4px]">
            {/* Cellular Signal Bars (11pt small icon) */}
            <div className="flex items-end gap-[1.5px] h-[11px] mb-[0.2px]">
              <div className="w-[2px] h-[3.5px] bg-zinc-900 rounded-[0.4px]"></div>
              <div className="w-[2px] h-[6px] bg-zinc-900 rounded-[0.4px]"></div>
              <div className="w-[2px] h-[8.5px] bg-zinc-900 rounded-[0.4px]"></div>
              <div className="w-[2px] h-[11px] bg-zinc-900 rounded-[0.4px]"></div>
            </div>
            
            {/* Wi-Fi Icon (11pt small icon: 14.5px width, 11px height) */}
            <svg className="w-[14.5px] h-[11px] text-zinc-900" viewBox="0 0 13 10" fill="currentColor">
              <path d="M6.5 1.7C4.6 1.7 2.8 2.4 1.4 3.6L0.5 2.7C2.2 1.2 4.3 0.4 6.5 0.4C8.7 0.4 10.8 1.2 12.5 2.7l-0.9 0.9C10.2 2.4 8.4 1.7 6.5 1.7z" />
              <path d="M6.5 4.3c-1.2 0-2.3 0.5-3.1 1.2l0.9 0.9c0.6-0.5 1.4-0.8 2.2-0.8s1.6 0.3 2.2 0.8l0.9-0.9C8.8 4.8 7.7 4.3 6.5 4.3z" />
              <path d="M6.5 6.9a1.5 1.5 0 0 0-1.1 2.5l1.1 1.1l1.1-1.1c.1-.1.2-.2.2-.4a1.5 1.5 0 0 0-1.3-2.1z" />
            </svg>

            {/* Battery Indicator (Exactly 18x8 pt) */}
            <div className="relative flex items-center h-4">
              <div className="w-[18px] h-[8px] rounded-[2.2px] border border-zinc-900 p-[0.8px] flex items-center">
                <div className="h-full w-[80%] bg-zinc-900 rounded-[0.8px]"></div>
              </div>
              <div className="w-[1px] h-[3px] rounded-r-[0.5px] bg-zinc-900 ml-[0.5px]"></div>
            </div>
          </div>
        </div>

        {/* Global Network Offline Banner */}
        {networkError && (
          <div className="bg-amber-500 text-white text-[10px] px-4 py-1 flex items-center justify-center gap-1.5 z-40 animate-pulse">
            <AlertTriangle className="h-3 w-3 shrink-0" />
            <span>离线模式 (Offline Mirror): 当前正在本地缓存记录</span>
          </div>
        )}

        {/* App Title Header */}
        <header className="bg-white/80 backdrop-blur px-5 py-3.5 border-b border-zinc-100 flex justify-between items-center z-30 shadow-xs">
          <div>
            <h1 className="text-xl font-display font-medium tracking-tight bg-gradient-to-r from-indigo-700 via-indigo-900 to-indigo-950 bg-clip-text text-transparent">
              WEIcoME
            </h1>
            <p className="text-[9px] text-zinc-400 font-sans tracking-wide">以 AI 为镜，看见关系的可能</p>
          </div>

          {/* Slogan Pill */}
          <div className="flex items-center gap-1 py-1 px-3 bg-indigo-50 border border-indigo-100/50 rounded-full text-[9px] text-indigo-700 font-mono font-medium">
            <Radio className="h-2.5 w-2.5 text-indigo-600 animate-pulse" />
            <span>1,240 参会代表</span>
          </div>
        </header>

        {/* Main Body with Transition Support */}
        <div className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col">
          
          {/* Loading Indicator Overlay */}
          <AnimatePresence>
            {isLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/94 backdrop-blur-md z-45 flex flex-col items-center justify-center p-8 text-center"
              >
                <div className="relative mb-6">
                  <div className="h-16 w-16 rounded-full border-2 border-indigo-100 flex items-center justify-center animate-spin border-t-indigo-600"></div>
                  <Sparkles className="h-6 w-6 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <h3 className="text-sm font-display font-semibold text-zinc-900 mb-2">正在重构您的社交镜像网...</h3>
                <p className="text-[11px] text-zinc-500 max-w-[220px] leading-relaxed">
                  系统正基于您的「服务设计」身份、议题、兴趣标签，为您照映可连接的高价值学者与共创伙伴。
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* EMPTY STATE */}
          <AnimatePresence>
            {isEmpty && activeTab !== 'me' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50/50"
              >
                <div className="p-4 bg-zinc-100 rounded-full mb-4 text-zinc-400">
                  <Network className="h-10 w-10 stroke-1" />
                </div>
                <h4 className="text-sm font-semibold text-zinc-800">未感应到同领镜像</h4>
                <p className="text-[11px] text-zinc-500 mt-2 max-w-[240px] leading-relaxed">
                  当前的推荐列表已被测试控制台清空。请点击下方“我的”，修补兴趣标签或参会角色，启动首个 ME 镜像原点！
                </p>
                <button 
                  onClick={() => setActiveTab('me')}
                  className="mt-5 text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-1.5 px-4 rounded-xl shadow-md transition-all flex items-center gap-1.5"
                >
                  去配置 ME 镜像
                  <ArrowRight className="h-3 w-3" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* PAGE SECTION 1: TODAY MIRROR (HOME) */}
          {activeTab === 'home' && !isEmpty && (
            <HomeTab
              myProfile={myProfile}
              homeRecommendations={homeRecommendations}
              onTriggerToast={onTriggerToast}
              onUpdateParticipantStatus={onUpdateParticipantStatus}
              onAddLog={onAddLog}
              setSelectedUser={setSelectedUser}
              setShowConnectModal={setShowConnectModal}
              setActiveTab={setActiveTab}
            />
          )}

          {/* PAGE SECTION 2: DISCOVERY & MATCHES (CONNECT) */}
          {activeTab === 'connect' && !isEmpty && (
            <ConnectTab
              participants={participants}
              bookmarkedIds={bookmarkedIds}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedTag={selectedTag}
              setSelectedTag={setSelectedTag}
              displayRecommendedList={displayRecommendedList}
              handleToggleBookmark={handleToggleBookmark}
              setSelectedUser={setSelectedUser}
              setShowConnectModal={setShowConnectModal}
              handleApproveIncoming={handleApproveIncoming}
              handleDeclineIncoming={handleDeclineIncoming}
              onTriggerToast={onTriggerToast}
            />
          )}

          {/* PAGE SECTION 3: VENUE LIVE DENSITY & DISCUSSION (LIVE) */}
          {activeTab === 'live' && !isEmpty && (
            <LiveTab
              heatmapAreas={heatmapAreas}
              setHeatmapAreas={setHeatmapAreas}
              forumPosts={forumPosts}
              setForumPosts={setForumPosts}
              exhibitItems={exhibitItems}
              setExhibitItems={setExhibitItems}
              onTriggerToast={onTriggerToast}
              onAddLog={onAddLog}
              selectedExhibitId={selectedExhibitId}
              setSelectedExhibitId={setSelectedExhibitId}
              showScanner={showScanner}
              setShowScanner={setShowScanner}
              exhibitCommentText={exhibitCommentText}
              setExhibitCommentText={setExhibitCommentText}
              exhibitCommentIsQuestion={exhibitCommentIsQuestion}
              setExhibitCommentIsQuestion={setExhibitCommentIsQuestion}
              forumCategoryFilter={forumCategoryFilter}
              setForumCategoryFilter={setForumCategoryFilter}
              newPostText={newPostText}
              setNewPostText={setNewPostText}
              newPostCategory={newPostCategory}
              setNewPostCategory={setNewPostCategory}
              isPostingAnonymous={isPostingAnonymous}
              setIsPostingAnonymous={setIsPostingAnonymous}
              openReplyPostId={openReplyPostId}
              setOpenReplyPostId={setOpenReplyPostId}
              replyText={replyText}
              setReplyText={setReplyText}
              handleLikePost={handleLikePost}
              handleCreatePost={handleCreatePost}
              handleCreateReply={handleCreateReply}
              handleLikeExhibit={handleLikeExhibit}
              handleBookmarkExhibit={handleBookmarkExhibit}
              handleCreateExhibitComment={handleCreateExhibitComment}
            />
          )}

          {/* PAGE SECTION 4: MY IDENTITY PORTRAIT (ME) */}
          {activeTab === 'me' && (
            <MeTab
              myProfile={myProfile}
              participants={participants}
              resonanceCohorts={resonanceCohorts}
              setResonanceCohorts={setResonanceCohorts}
              bookmarkedIds={bookmarkedIds}
              handleToggleBookmark={handleToggleBookmark}
              setSelectedUser={setSelectedUser}
              selectedCohortId={selectedCohortId}
              setSelectedCohortId={setSelectedCohortId}
              cohortChatMsgText={cohortChatMsgText}
              setCohortChatMsgText={setCohortChatMsgText}
              handleSendCohortMessage={handleSendCohortMessage}
              onTriggerToast={onTriggerToast}
              onAddLog={onAddLog}
            />
          )}

        </div>

        {/* BOTTOM NAVIGATION TABS */}
        <nav className="bg-white border-t border-zinc-100 px-2 py-2 shrink-0 flex justify-around items-center z-40 select-none">
          <button 
            id="nav-tab-home"
            onClick={() => { setActiveTab('home'); setSelectedUser(null); setSelectedCohortId(null); setSelectedExhibitId(null); }}
            className={`flex-1 flex flex-col items-center gap-0.5 transition-all text-xs font-semibold py-1 rounded-xl cursor-pointer ${
              activeTab === 'home' && !selectedUser ? 'text-indigo-650 font-bold bg-indigo-50/45 text-[10.5px]' : 'text-zinc-400 hover:text-zinc-700'
            }`}
          >
            <Home className="h-4.5 w-4.5" />
            <span className="text-[9.5px]">首页</span>
          </button>

          <button 
            id="nav-tab-connect"
            onClick={() => { setActiveTab('connect'); setSelectedUser(null); setSelectedCohortId(null); setSelectedExhibitId(null); }}
            className={`flex-1 flex flex-col items-center gap-0.5 transition-all text-xs font-semibold py-1 rounded-xl cursor-pointer ${
              activeTab === 'connect' && !selectedUser ? 'text-indigo-655 font-bold bg-indigo-50/45 text-[10.5px]' : 'text-zinc-400 hover:text-zinc-700'
            }`}
          >
            <Compass className="h-4.5 w-4.5" />
            <span className="text-[9.5px]">连接</span>
          </button>

          <button 
            id="nav-tab-live"
            onClick={() => { setActiveTab('live'); setSelectedUser(null); setSelectedCohortId(null); setSelectedExhibitId(null); }}
            className={`flex-1 flex flex-col items-center gap-0.5 transition-all text-xs font-semibold py-1 rounded-xl cursor-pointer ${
              activeTab === 'live' && !selectedUser ? 'text-indigo-655 font-bold bg-indigo-50/45 text-[10.5px]' : 'text-zinc-400 hover:text-zinc-700'
            }`}
          >
            <MapPin className="h-4.5 w-4.5" />
            <span className="text-[9.5px]">现场</span>
          </button>

          <button 
            id="nav-tab-me"
            onClick={() => { setActiveTab('me'); setSelectedUser(null); setSelectedCohortId(null); setSelectedExhibitId(null); }}
            className={`flex-1 flex flex-col items-center gap-0.5 transition-all text-xs font-semibold py-1 rounded-xl cursor-pointer ${
              activeTab === 'me' && !selectedUser ? 'text-indigo-655 font-bold bg-indigo-50/45 text-[10.5px]' : 'text-zinc-400 hover:text-zinc-700'
            }`}
          >
            <User className="h-4.5 w-4.5" />
            <span className="text-[9.5px]">我的</span>
          </button>
        </nav>

        {/* PAGE SCREEN 3: USER DETAIL PAGE (GLASS SLIDEOUT CARD OVERLAY) */}
        <AnimatePresence>
          {selectedUser && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 220 }}
              className="absolute inset-0 bg-[#f9f9fc] z-40 flex flex-col"
            >
              {/* Custom micro detail header */}
              <div className="bg-transparent px-5 py-3 flex justify-between items-center">
                <span className="text-[9px] text-zinc-400 font-mono uppercase font-bold"></span>
              </div>

              {/* Detail internal body */}
              <div className="flex-1 overflow-y-auto p-5 space-y-5 no-scrollbar pb-24">
                
                {/* Advanced Mirror identity badge glass style */}
                <div className="bg-white border border-zinc-100 rounded-3xl p-5 shadow-xs relative overflow-hidden card-mirror">
                  
                  {/* Glass reflective diagonal beam */}
                  <div className="absolute top-0 right-0 bg-indigo-500/10 h-16 w-16 rounded-full blur-2xl"></div>

                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-3">
                      <div className={`h-11 w-11 rounded-2xl bg-gradient-to-tr ${selectedUser.avatarGradient} text-white flex items-center justify-center font-bold text-base font-mono shadow-sm overflow-hidden`}>
                        {selectedUser.avatarUrl ? (
                          <img src={selectedUser.avatarUrl} alt={selectedUser.name} className="h-11 w-11 object-cover" referrerPolicy="no-referrer" />
                        ) : (
                          selectedUser.avatarInitials
                        )}
                      </div>
                      <div>
                        <span className="bg-indigo-50 text-indigo-700 text-[8px] font-bold px-2 py-0.5 rounded-sm font-mono tracking-wider uppercase block w-fit">
                          {selectedUser.role}
                        </span>
                        <h3 className="text-sm font-bold text-zinc-800 mt-1">{selectedUser.name}</h3>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <div className="bg-indigo-50 text-indigo-700 font-mono text-[9px] font-bold py-1 px-2.5 rounded-lg">
                        {selectedUser.resonanceScore}% 共振
                      </div>

                      <button 
                        onClick={() => handleToggleBookmark(selectedUser.id, selectedUser.name)}
                        className="p-1 px-2 hover:bg-slate-50 text-zinc-550 border border-zinc-100 rounded-md transition-colors flex items-center gap-1 mt-1 text-[9px] font-mono"
                      >
                        <Bookmark className={`h-3 w-3 ${bookmarkedIds.includes(selectedUser.id) ? 'fill-indigo-650 text-indigo-650' : ''}`} />
                        <span>{bookmarkedIds.includes(selectedUser.id) ? '已收藏' : '收藏'}</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-[11px] text-zinc-500 leading-normal font-sans border-b border-zinc-50 pb-3">
                    {selectedUser.institution} | {selectedUser.position}
                    <span className="block mt-1 text-zinc-400">📍 现居：{selectedUser.city}</span>
                  </p>

                  <div className="pt-3 space-y-2 text-[10px]">
                    <div>
                      <span className="text-zinc-400 font-bold block mb-1">研究方向:</span>
                      <div className="flex flex-wrap gap-1">
                        {selectedUser.designDirections.map(d => (
                          <span key={d} className="bg-indigo-50 text-indigo-805 font-semibold py-0.5 px-2 rounded-md">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-1">
                      <span className="text-zinc-400 font-bold block mb-1">关注标签:</span>
                      <div className="flex flex-wrap gap-1">
                        {selectedUser.interestTags.map(t => (
                          <span key={t} className="bg-slate-100 text-zinc-650 font-medium py-0.5 px-2 rounded-md">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Generative Alignment Box */}
                <div className="bg-gradient-to-tr from-indigo-900 via-indigo-950 to-indigo-900 text-white rounded-3xl p-5 shadow-md border border-white/5 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono tracking-wider uppercase text-indigo-300 font-bold">连接理由</span>
                    <Sparkles className="h-4 w-4 text-sky-400 animate-pulse fill-sky-200/10" />
                  </div>

                  <p className="text-[11px] text-slate-350 leading-relaxed font-sans">
                    {selectedUser.aiMatchReason}
                  </p>

                  {/* AI Suggested opening break task */}
                  <div className="bg-white/10 p-3.5 rounded-2xl border border-white/5 space-y-1.5">
                    <span className="text-[10px] text-indigo-300 font-bold block">💡 AI 建议开场话题:</span>
                    <p className="text-[10px] text-slate-200 font-serif leading-relaxed italic">
                      “{selectedUser.greetingBreakTopic}”
                    </p>
                  </div>
                </div>

                {/* Intersect Schedule Section */}
                <div className="bg-white rounded-3xl p-4.5 border border-zinc-100 space-y-3">
                  <span className="text-[10px] font-bold font-mono text-zinc-400 block pb-1 border-b border-slate-50 uppercase">
                    同场会议日程
                  </span>

                  <div className="flex gap-3 text-xs items-start">
                    <Calendar className="h-4 w-4 text-indigo-650 mt-0.5 shrink-0" />
                    <div>
                      <h5 className="font-bold text-zinc-800">{selectedUser.sessionInterest}</h5>
                      <p className="text-[10.5px] text-zinc-400 mt-1">系统已确认你们时间安排均在此段，可在物理会场当面探望破冰。</p>
                    </div>
                  </div>
                </div>

                {/* If already connected, unlock contact detail panel */}
                {selectedUser.connectionStatus === 'connected' && (
                  <div className="bg-emerald-500/5 border border-emerald-500/30 rounded-3xl p-4.5 space-y-2.5">
                    <div className="flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span className="text-[10px] font-bold text-emerald-800 font-mono uppercase">镜像双向解锁协议成功</span>
                    </div>
                    <p className="text-[11px] text-zinc-650 font-sans leading-relaxed">
                      你们已顺利照应！对方已解锁 WeBook 联系方式，随时可交换：
                    </p>
                    <div className="bg-white border border-emerald-100 p-2.5 rounded-xl flex items-center justify-between text-xs font-mono font-bold text-indigo-808">
                      <span>{selectedUser.exchangeContact}</span>
                      <span className="text-[8px] bg-emerald-100 text-emerald-800 py-0.5 px-1.5 rounded uppercase">可复制</span>
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom Action Footer */}
              <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-zinc-100 p-4 shrink-0 flex gap-3">
                <button
                  onClick={() => setSelectedUser(null)}
                  className="flex-1 py-3 px-4 bg-zinc-100 text-zinc-700 font-bold font-mono text-[11px] rounded-xl text-center active:bg-zinc-200 transition-all font-sans cursor-pointer"
                >
                  返回
                </button>

                <button
                  onClick={() => setShowConnectModal(true)}
                  disabled={selectedUser.connectionStatus === 'connected' || selectedUser.connectionStatus === 'pending'}
                  className={`flex-[2] py-3 text-[11px] font-bold text-white rounded-xl text-center transition-all shadow-md cursor-pointer ${
                    selectedUser.connectionStatus === 'connected' 
                      ? 'bg-emerald-600 border-none cursor-default shadow-none'
                      : selectedUser.connectionStatus === 'pending'
                        ? 'bg-amber-500/80 cursor-default shadow-none'
                        : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]'
                  }`}
                >
                  {selectedUser.connectionStatus === 'connected' 
                    ? '已互换镜签名片' 
                    : selectedUser.connectionStatus === 'pending'
                      ? '等待对方回应'
                      : '发起一次连接'}
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* PAGE SCREEN 4: HALF-MODAL POPUP (CONNECT MODAL SLIDEOUT) */}
        <AnimatePresence>
          {showConnectModal && selectedUser && (
            <div className="absolute inset-0 z-50">
              {/* Dark translucent background overlay backdrop blur */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowConnectModal(false)}
                className="absolute inset-0 bg-slate-955/60 backdrop-blur-xs cursor-pointer"
              ></motion.div>

              {/* Half-Modal panel sliding from bottom of the virtual mockup */}
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 22, stiffness: 200 }}
                className="absolute bottom-0 left-0 right-0 max-h-[82%] bg-white rounded-t-[32px] shadow-2xl flex flex-col z-50 overflow-hidden"
              >
                {/* Modal Header */}
                <div className="p-5 border-b border-zinc-100 flex justify-between items-center shrink-0 bg-slate-50/50">
                  <div>
                    <h3 className="text-xs font-bold text-zinc-905 font-display">发起一次连接</h3>
                    <p className="text-[9.5px] text-zinc-400 mt-1 font-sans">选择合适时间和碰头位置，让这一次真实相遇发生</p>
                  </div>
                  <button 
                    onClick={() => setShowConnectModal(false)}
                    className="p-1 px-1.5 hover:bg-slate-100 rounded text-zinc-400 hover:text-zinc-700 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Form Content */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
                  
                  {/* Visual target mini profile */}
                  <div className="flex items-center gap-2.5 p-2 bg-indigo-50/50 border border-indigo-100/30 rounded-2xl">
                    <div className="h-7 w-7 rounded-lg bg-indigo-650 text-white font-mono font-bold text-[10px] flex items-center justify-center overflow-hidden">
                      {selectedUser.avatarUrl ? (
                        <img src={selectedUser.avatarUrl} alt={selectedUser.name} className="h-7 w-7 object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        selectedUser.avatarInitials
                      )}
                    </div>
                    <div className="text-[10px]">
                      与 <strong className="text-zinc-800">{selectedUser.name}</strong> 建立对称镜像。关系指数: <strong className="text-indigo-600">{selectedUser.resonanceScore}%</strong>.
                    </div>
                  </div>

                  {/* Field 1: Time select */}
                  <div className="space-y-1.5">
                    <label className="text-[9.5px] font-mono font-bold uppercase text-zinc-400 block tracking-wide">📅 选择相遇时间</label>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      {['15:30 下午茶歇', '18:00 会后沙龙', '12:30 午餐时间', '明日早间沙龙'].map(t => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setMeetTime(t)}
                          className={`py-2 px-3 border rounded-xl text-left font-medium transition-all cursor-pointer ${
                            meetTime === t 
                              ? 'bg-indigo-50 border-indigo-500 text-indigo-700 font-bold' 
                              : 'bg-white border-zinc-200 text-zinc-650 hover:bg-zinc-50'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Field 2: Meeting Point Suggestion dropdown style */}
                  <div className="space-y-1.5">
                    <label className="text-[9.5px] font-mono font-bold uppercase text-zinc-400 block tracking-wide">📍 建议碰角坐标</label>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      {['2层学术沙龙区', 'A区咖啡角', '3层前沿脑沙龙', '创意镜面装置前'].map(loc => (
                        <button
                          key={loc}
                          type="button"
                          onClick={() => setMeetLoc(loc)}
                          className={`py-2 px-3 border rounded-xl text-left font-medium transition-all cursor-pointer ${
                            meetLoc === loc 
                              ? 'bg-indigo-50 border-indigo-500 text-indigo-700 font-bold' 
                              : 'bg-white border-zinc-200 text-zinc-650 hover:bg-zinc-50'
                          }`}
                        >
                          {loc}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Field 3: Purpose Chips select */}
                  <div className="space-y-1.5">
                    <label className="text-[9.5px] font-mono font-bold uppercase text-zinc-400 block tracking-wide">🎯 核心交流方向</label>
                    <div className="flex flex-wrap gap-2 text-[10px]">
                      {['同方向交流', '项目合作', '学术探讨', '会后保持联系'].map(purp => (
                        <button
                          key={purp}
                          type="button"
                          onClick={() => setMeetPurpose(purp)}
                          className={`py-1.5 px-3 border.5 rounded-lg font-semibold transition-all cursor-pointer ${
                            meetPurpose === purp 
                              ? 'bg-indigo-650 border-indigo-700 text-white shadow-xs font-bold' 
                              : 'bg-slate-50 border-zinc-200 text-zinc-650 hover:bg-zinc-100'
                          }`}
                        >
                          {purp}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Field 4: Text input for invitation note */}
                  <div className="space-y-1.5">
                    <label className="text-[9.5px] font-mono font-bold uppercase text-zinc-400 block tracking-wide">💬 自定义留言给对方</label>
                    <textarea
                      rows={2}
                      placeholder="写几句话打个招呼，或者直接选用 AI 建议话题... （选填）"
                      value={meetMemo}
                      onChange={(e) => setMeetMemo(e.target.value)}
                      className="w-full border border-zinc-200 rounded-xl p-3 text-[10px] text-zinc-700 focus:outline-none focus:border-indigo-600 placeholder-zinc-400 font-sans leading-relaxed"
                    ></textarea>
                    {/* Fast insert AI prompt button */}
                    <button
                      type="button"
                      onClick={() => setMeetMemo(`你好，看到 AI 帮我们发掘的共振点，十分关注你的研究。期待在 ${meetTime} 在 ${meetLoc} 交流，探讨 “行为设计应用” 的可能。`)}
                      className="text-[9px] text-indigo-650 font-semibold flex items-center gap-1 mt-1 hover:underline cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3 text-indigo-600" />
                      快速填入 AI 拟定优质问候语
                    </button>
                  </div>

                </div>

                {/* Submit button bar */}
                <div className="p-4 border-t border-zinc-100 shrink-0 bg-slate-50 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowConnectModal(false)}
                    className="flex-1 py-3 bg-zinc-250 text-zinc-700 font-bold font-mono text-[10.5px] rounded-xl transition-colors active:bg-zinc-350 cursor-pointer"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmitConnection}
                    className="flex-[2] py-3 bg-indigo-600 hover:bg-indigo-700 font-bold text-white text-[10.5px] rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer"
                  >
                    发送我的关系镜像
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
