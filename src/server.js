const express = require('express');
const path = require('path');
const { ConsultingService } = require('./services/consulting');
const { createApiRouter } = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// Initialize consulting service
const consultingService = new ConsultingService();

// API routes
app.use('/api', createApiRouter(consultingService));

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`AI 컨설팅 서버가 http://localhost:${PORT} 에서 실행 중입니다`);
});

module.exports = app;
