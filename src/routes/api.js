const express = require('express');
const { v4: uuidv4 } = require('uuid');

function createApiRouter(consultingService) {
  const router = express.Router();

  // Get available consulting areas
  router.get('/areas', (req, res) => {
    res.json({ areas: consultingService.getAreas() });
  });

  // Create a new consulting session
  router.post('/sessions', (req, res) => {
    const { area } = req.body;
    if (!area) {
      return res.status(400).json({ error: '컨설팅 분야를 선택해주세요.' });
    }

    try {
      const sessionId = uuidv4();
      const session = consultingService.createSession(sessionId, area);
      res.json({
        sessionId: session.id,
        area: session.area,
        areaName: session.areaInfo.name,
        areaIcon: session.areaInfo.icon
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // Send a message in a consulting session
  router.post('/sessions/:sessionId/messages', (req, res) => {
    const { sessionId } = req.params;
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: '메시지를 입력해주세요.' });
    }

    const session = consultingService.getSession(sessionId);
    if (!session) {
      return res.status(404).json({ error: '세션을 찾을 수 없습니다.' });
    }

    // Add user message
    consultingService.addMessage(sessionId, 'user', message);

    // Generate AI consulting response
    const response = consultingService.generateResponse(session, message);

    // Add assistant response
    consultingService.addMessage(sessionId, 'assistant', response);

    res.json({
      response,
      messageCount: session.messages.length
    });
  });

  // Get session history
  router.get('/sessions/:sessionId', (req, res) => {
    const session = consultingService.getSession(req.params.sessionId);
    if (!session) {
      return res.status(404).json({ error: '세션을 찾을 수 없습니다.' });
    }

    res.json({
      id: session.id,
      area: session.area,
      areaName: session.areaInfo.name,
      messages: session.messages,
      createdAt: session.createdAt
    });
  });

  return router;
}

module.exports = { createApiRouter };
