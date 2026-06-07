import { Router } from 'express';
import { apiController, asyncRoute } from '../controllers/api.controller.js';
import { mockAuth } from '../middleware/mockAuth.js';

export const apiRouter = Router();

apiRouter.use(mockAuth);

apiRouter.post('/auth/mock-login', asyncRoute(apiController.mockLogin));
apiRouter.get('/events/:eventId', asyncRoute(apiController.getEvent));
apiRouter.get('/me', asyncRoute(apiController.getMe));
apiRouter.put('/me/profile', asyncRoute(apiController.updateProfile));
apiRouter.put('/me/attendee-profile', asyncRoute(apiController.updateAttendeeProfile));
apiRouter.get('/me/card', asyncRoute(apiController.getCard));
apiRouter.get('/events/:eventId/sessions', asyncRoute(apiController.getSessions));
apiRouter.get('/events/:eventId/recommendations', asyncRoute(apiController.getRecommendations));
apiRouter.post('/events/:eventId/recommendations/generate', asyncRoute(apiController.generateRecommendations));
apiRouter.patch('/recommendations/:id/status', asyncRoute(apiController.updateRecommendationStatus));
apiRouter.get('/events/:eventId/connections', asyncRoute(apiController.getConnections));
apiRouter.patch('/connections/:id/status', asyncRoute(apiController.updateConnectionStatus));
apiRouter.get('/events/:eventId/posts', asyncRoute(apiController.getPosts));
apiRouter.post('/events/:eventId/posts', asyncRoute(apiController.createPost));
apiRouter.get('/events/:eventId/polls', asyncRoute(apiController.getPolls));
apiRouter.post('/polls/:pollId/votes', asyncRoute(apiController.votePoll));
apiRouter.get('/events/:eventId/topic-groups', asyncRoute(apiController.getTopicGroups));
apiRouter.post('/topic-groups/:groupId/join', asyncRoute(apiController.joinTopicGroup));
apiRouter.get('/topic-groups/:groupId/messages', asyncRoute(apiController.getGroupMessages));
apiRouter.post('/topic-groups/:groupId/messages', asyncRoute(apiController.createGroupMessage));
apiRouter.get('/admin/events/:eventId/overview', asyncRoute(apiController.adminOverview));
apiRouter.get('/admin/events/:eventId/profile-distribution', asyncRoute(apiController.adminProfileDistribution));
apiRouter.get('/admin/events/:eventId/interaction-stats', asyncRoute(apiController.adminInteractionStats));
apiRouter.get('/admin/events/:eventId/match-stats', asyncRoute(apiController.adminMatchStats));
apiRouter.get('/admin/events/:eventId/export', asyncRoute(apiController.adminExport));
