import { NextFunction, Response } from 'express';
import { AuthedRequest } from '../middleware/mockAuth.js';
import { dataService, RecommendationStatus } from '../services/data.service.js';
import { fail, ok } from '../utils/response.js';

const getUserId = (req: AuthedRequest) => req.userId || 'user_me';

export const apiController = {
  mockLogin(req: AuthedRequest, res: Response) {
    return ok(res, dataService.mockLogin(req.body || {}));
  },
  getEvent(req: AuthedRequest, res: Response) {
    const event = dataService.getEvent(req.params.eventId);
    if (!event) return fail(res, 404, '会议不存在', 40401);
    return ok(res, event);
  },
  getMe(req: AuthedRequest, res: Response) {
    return ok(res, dataService.getMe(getUserId(req)));
  },
  updateProfile(req: AuthedRequest, res: Response) {
    return ok(res, dataService.updateProfile(getUserId(req), req.body || {}));
  },
  updateAttendeeProfile(req: AuthedRequest, res: Response) {
    return ok(res, dataService.updateAttendeeProfile(getUserId(req), req.body || {}));
  },
  getCard(req: AuthedRequest, res: Response) {
    return ok(res, dataService.getCard(getUserId(req)));
  },
  getSessions(req: AuthedRequest, res: Response) {
    return ok(res, dataService.getSessions(req.params.eventId));
  },
  getRecommendations(req: AuthedRequest, res: Response) {
    return ok(res, dataService.getRecommendations(getUserId(req), req.params.eventId));
  },
  generateRecommendations(req: AuthedRequest, res: Response) {
    return ok(res, dataService.generateRecommendations(getUserId(req), req.params.eventId));
  },
  updateRecommendationStatus(req: AuthedRequest, res: Response) {
    return ok(res, dataService.updateRecommendationStatus(req.params.id, req.body.status as RecommendationStatus));
  },
  getConnections(req: AuthedRequest, res: Response) {
    return ok(res, dataService.getConnections(getUserId(req), req.params.eventId));
  },
  updateConnectionStatus(req: AuthedRequest, res: Response) {
    return ok(res, dataService.updateConnectionStatus(req.params.id, req.body.status as RecommendationStatus));
  },
  getPosts(req: AuthedRequest, res: Response) {
    return ok(res, dataService.getPosts(req.params.eventId));
  },
  createPost(req: AuthedRequest, res: Response) {
    if (!req.body?.content) return fail(res, 400, '内容不能为空', 40001);
    return ok(res, dataService.createPost(getUserId(req), req.params.eventId, req.body));
  },
  getPolls(req: AuthedRequest, res: Response) {
    return ok(res, dataService.getPolls(req.params.eventId));
  },
  votePoll(req: AuthedRequest, res: Response) {
    if (!req.body?.optionKey) return fail(res, 400, '请选择投票选项', 40002);
    return ok(res, dataService.votePoll(getUserId(req), req.params.pollId, req.body.optionKey));
  },
  getTopicGroups(req: AuthedRequest, res: Response) {
    return ok(res, dataService.getTopicGroups(req.params.eventId));
  },
  joinTopicGroup(req: AuthedRequest, res: Response) {
    return ok(res, dataService.joinTopicGroup(getUserId(req), req.params.groupId));
  },
  getGroupMessages(req: AuthedRequest, res: Response) {
    return ok(res, dataService.getGroupMessages(req.params.groupId));
  },
  createGroupMessage(req: AuthedRequest, res: Response) {
    if (!req.body?.content) return fail(res, 400, '消息不能为空', 40003);
    return ok(res, dataService.createGroupMessage(getUserId(req), req.params.groupId, req.body.content));
  },
  adminOverview(req: AuthedRequest, res: Response) {
    return ok(res, dataService.overview(req.params.eventId));
  },
  adminProfileDistribution(req: AuthedRequest, res: Response) {
    return ok(res, dataService.profileDistribution(req.params.eventId));
  },
  adminInteractionStats(req: AuthedRequest, res: Response) {
    return ok(res, dataService.interactionStats(req.params.eventId));
  },
  adminMatchStats(req: AuthedRequest, res: Response) {
    return ok(res, dataService.matchStats(req.params.eventId));
  },
  adminExport(req: AuthedRequest, res: Response) {
    return ok(res, dataService.exportEvent(req.params.eventId));
  },
};

export function asyncRoute(
  handler: (req: AuthedRequest, res: Response, next: NextFunction) => unknown,
) {
  return (req: AuthedRequest, res: Response, next: NextFunction) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}
