import { Participant, PosterSection, ForumPost, ResonanceCohort } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1';
export const DEFAULT_EVENT_ID = 'event_2026_design';

interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export interface DashboardOverview {
  registeredCount: number;
  checkedInCount: number;
  activeUserCount: number;
  recommendationCount: number;
  wantToMeetCount: number;
  connectedCount: number;
  connectionConversionRate: number;
  satisfactionAverage: number;
}

export interface ProfileDistribution {
  roleTypes: Record<string, number>;
  designDirections: Record<string, number>;
  interestTags: Record<string, number>;
  goals: Record<string, number>;
  socialRoles: Record<string, number>;
}

export interface InteractionStats {
  postCount: number;
  questionCount: number;
  viewpointCount: number;
  pollCount: number;
  voteCount: number;
  hotTopics: Record<string, number>;
}

export interface MatchStats {
  recommendationCount: number;
  savedCount: number;
  wantToMeetCount: number;
  connectedCount: number;
  highFrequencyTags: Record<string, number>;
}

export interface DashboardStats {
  overview: DashboardOverview;
  profileDistribution: ProfileDistribution;
  interactionStats: InteractionStats;
  matchStats: MatchStats;
}

function authHeaders() {
  const token = window.localStorage.getItem('welcome_token') || 'mock-user_me';
  return { Authorization: `Bearer ${token}` };
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
      ...(options.headers || {}),
    },
  });
  const payload = (await response.json()) as ApiResponse<T>;
  if (!response.ok || payload.code !== 0) {
    throw new Error(payload.message || '接口请求失败');
  }
  return payload.data;
}

export const welcomeApi = {
  async bootstrap(eventId = DEFAULT_EVENT_ID) {
    const login = await request<{ userId: string; token: string; eventId: string }>('/auth/mock-login', {
      method: 'POST',
      body: JSON.stringify({ phone: '13800000000', ticketNo: 'WELCOME-2026-A24' }),
    });
    window.localStorage.setItem('welcome_token', login.token);

    const [myProfile, recommendations, agenda, forumPosts, resonanceCohorts, overview, profileDistribution, interactionStats, matchStats] = await Promise.all([
      request<Participant>('/me/card'),
      request<Array<{ targetUser: Participant }>>(`/events/${eventId}/recommendations`),
      request<PosterSection[]>(`/events/${eventId}/sessions`),
      request<ForumPost[]>(`/events/${eventId}/posts`),
      request<ResonanceCohort[]>(`/events/${eventId}/topic-groups`),
      request<DashboardOverview>(`/admin/events/${eventId}/overview`),
      request<ProfileDistribution>(`/admin/events/${eventId}/profile-distribution`),
      request<InteractionStats>(`/admin/events/${eventId}/interaction-stats`),
      request<MatchStats>(`/admin/events/${eventId}/match-stats`),
    ]);

    return {
      myProfile,
      participants: recommendations.map((item) => item.targetUser),
      agenda,
      forumPosts,
      resonanceCohorts,
      dashboardStats: { overview, profileDistribution, interactionStats, matchStats },
    };
  },
  createPost(eventId: string, body: { content: string; type?: string; anonymous?: boolean }) {
    return request<ForumPost>(`/events/${eventId}/posts`, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },
};
