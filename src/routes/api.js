const express = require('express');
const { v4: uuidv4 } = require('uuid');

function createApiRouter(consultingService) {
  const router = express.Router();

  // 과목 목록
  router.get('/subjects', (req, res) => {
    res.json({ subjects: consultingService.getSubjects() });
  });

  // 학교급 목록
  router.get('/levels', (req, res) => {
    res.json({ levels: consultingService.getGradeLevels() });
  });

  // 난이도 목록
  router.get('/difficulties', (req, res) => {
    res.json({ difficulties: consultingService.getDifficulties() });
  });

  // 과목별 단원 목록
  router.get('/topics/:subject/:level', (req, res) => {
    const topics = consultingService.getTopics(req.params.subject, req.params.level);
    res.json({ topics });
  });

  // 교재 추천
  router.post('/textbooks', (req, res) => {
    const { subject, level, difficulty } = req.body;
    if (!subject || !level || !difficulty) {
      return res.status(400).json({ error: '과목, 학교급, 난이도를 모두 선택해주세요.' });
    }
    const textbooks = consultingService.getTextbooks(subject, level, difficulty);
    res.json({ textbooks, subject, level, difficulty });
  });

  // 시험지 생성
  router.post('/exam', (req, res) => {
    const { subject, level, difficulty, questionCount } = req.body;
    if (!subject || !level || !difficulty) {
      return res.status(400).json({ error: '과목, 학교급, 난이도를 모두 선택해주세요.' });
    }
    const exam = consultingService.generateExam(subject, level, difficulty, questionCount || 10);
    if (exam.error) {
      return res.status(400).json({ error: exam.error });
    }
    res.json(exam);
  });

  // 교재 생성
  router.post('/material', (req, res) => {
    const { subject, level, difficulty, topics } = req.body;
    if (!subject || !level || !difficulty) {
      return res.status(400).json({ error: '과목, 학교급, 난이도를 모두 선택해주세요.' });
    }
    const material = consultingService.generateStudyMaterial(subject, level, difficulty, topics);
    if (material.error) {
      return res.status(400).json({ error: material.error });
    }
    res.json(material);
  });

  // 상담 세션 생성
  router.post('/sessions', (req, res) => {
    const { subject, level } = req.body;
    if (!subject || !level) {
      return res.status(400).json({ error: '과목과 학교급을 선택해주세요.' });
    }
    const sessionId = uuidv4();
    const session = consultingService.createSession(sessionId, subject, level);
    res.json({
      sessionId: session.id,
      subject: session.subject,
      level: session.level,
      subjectName: session.subjectInfo.name,
      subjectIcon: session.subjectInfo.icon,
      levelName: session.levelInfo.name
    });
  });

  // 상담 메시지 전송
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
    consultingService.addMessage(sessionId, 'user', message);
    const response = consultingService.generateConsultingResponse(session, message);
    consultingService.addMessage(sessionId, 'assistant', response);
    res.json({ response, messageCount: session.messages.length });
  });

  // 세션 조회
  router.get('/sessions/:sessionId', (req, res) => {
    const session = consultingService.getSession(req.params.sessionId);
    if (!session) {
      return res.status(404).json({ error: '세션을 찾을 수 없습니다.' });
    }
    res.json({
      id: session.id,
      subject: session.subject,
      level: session.level,
      messages: session.messages,
      createdAt: session.createdAt
    });
  });

  return router;
}

module.exports = { createApiRouter };
