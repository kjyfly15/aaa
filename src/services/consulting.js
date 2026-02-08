const { SUBJECTS, GRADE_LEVELS, DIFFICULTY, TEXTBOOK_DB } = require('../data/curriculum');
const { EXAM_BANK } = require('../data/examQuestions');

class ConsultingService {
  constructor() {
    this.sessions = new Map();
  }

  // === 과목/학년 정보 ===
  getSubjects() {
    return Object.entries(SUBJECTS).map(([key, s]) => ({
      key, name: s.name, icon: s.icon
    }));
  }

  getGradeLevels() {
    return GRADE_LEVELS;
  }

  getDifficulties() {
    return DIFFICULTY;
  }

  getTopics(subject, level) {
    const subj = SUBJECTS[subject];
    if (!subj) return [];
    return subj.grades[level] || [];
  }

  // === 교재 추천 ===
  getTextbooks(subject, level, difficulty) {
    const db = TEXTBOOK_DB[subject];
    if (!db) return [];
    const levelBooks = db[level];
    if (!levelBooks) return [];
    return levelBooks[difficulty] || [];
  }

  // === 시험지 생성 ===
  generateExam(subject, level, difficulty, questionCount) {
    const bank = EXAM_BANK[subject];
    if (!bank) return { error: '해당 과목의 문제가 없습니다.' };
    const levelBank = bank[level];
    if (!levelBank) return { error: '해당 학교급의 문제가 없습니다.' };
    const questions = levelBank[difficulty];
    if (!questions || questions.length === 0) return { error: '해당 난이도의 문제가 없습니다.' };

    const count = Math.min(questionCount || 10, questions.length);
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, count);

    const totalPoints = selected.reduce((sum, q) => sum + q.points, 0);

    return {
      subject: SUBJECTS[subject].name,
      subjectIcon: SUBJECTS[subject].icon,
      level: GRADE_LEVELS[level].name,
      difficulty: DIFFICULTY[difficulty].name,
      difficultyLabel: DIFFICULTY[difficulty].label,
      questionCount: selected.length,
      totalPoints,
      questions: selected.map((q, i) => ({
        number: i + 1,
        question: q.q,
        type: q.type,
        choices: q.choices || null,
        points: q.points
      })),
      answerKey: selected.map((q, i) => ({
        number: i + 1,
        answer: q.type === 'choice' ? q.choices[q.answer] : q.answer,
        points: q.points
      }))
    };
  }

  // === 교재 생성 ===
  generateStudyMaterial(subject, level, difficulty, topics) {
    const subj = SUBJECTS[subject];
    if (!subj) return { error: '과목을 찾을 수 없습니다.' };
    const levelInfo = GRADE_LEVELS[level];
    if (!levelInfo) return { error: '학교급을 찾을 수 없습니다.' };
    const diffInfo = DIFFICULTY[difficulty];

    const selectedTopics = topics && topics.length > 0
      ? topics
      : (subj.grades[level] || []).slice(0, 3);

    const material = {
      title: `${subj.icon} ${levelInfo.name} ${subj.name} - ${diffInfo.name} 학습 교재`,
      subject: subj.name,
      level: levelInfo.name,
      difficulty: diffInfo.name,
      createdAt: new Date().toISOString(),
      chapters: selectedTopics.map((topic, idx) => this._generateChapter(subject, level, difficulty, topic, idx + 1))
    };

    return material;
  }

  _generateChapter(subject, level, difficulty, topic, chapterNum) {
    const chapter = {
      number: chapterNum,
      title: topic,
      sections: []
    };

    // 1. 개념 설명 섹션
    chapter.sections.push({
      type: 'concept',
      title: `${topic} - 핵심 개념`,
      content: this._getConceptContent(subject, level, difficulty, topic)
    });

    // 2. 핵심 정리 섹션
    chapter.sections.push({
      type: 'summary',
      title: '핵심 정리',
      content: this._getSummaryContent(subject, level, topic)
    });

    // 3. 예제 섹션
    chapter.sections.push({
      type: 'examples',
      title: '대표 예제',
      content: this._getExampleContent(subject, level, difficulty, topic)
    });

    // 4. 연습 문제 섹션
    chapter.sections.push({
      type: 'practice',
      title: '연습 문제',
      content: this._getPracticeContent(subject, level, difficulty)
    });

    // 5. 학습 팁
    chapter.sections.push({
      type: 'tips',
      title: '학습 팁',
      content: this._getStudyTips(subject, level, difficulty, topic)
    });

    return chapter;
  }

  _getConceptContent(subject, level, difficulty, topic) {
    const contents = {
      math: {
        elementary: `## ${topic}\n\n이 단원에서는 **${topic}**의 기본 개념을 배웁니다.\n\n### 학습 목표\n- ${topic}의 기본 원리를 이해합니다\n- 실생활에서 ${topic}이 어떻게 사용되는지 알아봅니다\n- 단계별로 문제를 풀 수 있습니다\n\n### 개념 설명\n${topic}은(는) 수학의 기초가 되는 중요한 개념입니다. 차근차근 하나씩 배워봅시다.`,
        middle: `## ${topic}\n\n### 학습 목표\n- ${topic}의 정의와 성질을 이해합니다\n- ${topic} 관련 공식을 유도하고 적용합니다\n- 다양한 유형의 문제를 해결합니다\n\n### 핵심 개념\n${topic}은(는) 중학교 수학에서 핵심적인 단원입니다. 고등학교 수학의 기초가 되므로 확실히 이해해야 합니다.`,
        high: `## ${topic}\n\n### 학습 목표\n- ${topic}의 정의, 정리, 성질을 엄밀하게 이해합니다\n- 증명 과정을 따라가고 응용합니다\n- 수능 및 내신 고난도 문제에 대비합니다\n\n### 핵심 개념\n${topic}은(는) 대학수학능력시험에서 자주 출제되는 중요 단원입니다.`
      }
    };

    const subjectContent = contents[subject] || contents.math;
    return subjectContent[level] || subjectContent.elementary;
  }

  _getSummaryContent(subject, level, topic) {
    return `### ${topic} 핵심 요약\n\n` +
      `| 구분 | 내용 |\n|------|------|\n` +
      `| 핵심 개념 | ${topic}의 정의와 원리 |\n` +
      `| 필수 공식 | 단원별 주요 공식 정리 |\n` +
      `| 자주 나오는 유형 | 시험 빈출 문제 유형 |\n` +
      `| 실수하기 쉬운 점 | 주의사항 및 오답 노트 |`;
  }

  _getExampleContent(subject, level, difficulty, topic) {
    const bank = EXAM_BANK[subject];
    if (!bank || !bank[level] || !bank[level][difficulty]) {
      return `### 예제\n\n${topic} 관련 대표 문제를 풀어봅시다.\n\n(교재 생성 시 해당 단원의 예제가 포함됩니다)`;
    }

    const questions = bank[level][difficulty].slice(0, 2);
    let content = `### 대표 예제\n\n`;
    questions.forEach((q, i) => {
      content += `**예제 ${i + 1}.** ${q.q}\n`;
      if (q.choices) {
        q.choices.forEach((c, j) => { content += `  ${j + 1}) ${c}\n`; });
      }
      const ans = q.type === 'choice' ? q.choices[q.answer] : q.answer;
      content += `\n**풀이:** 정답은 **${ans}** 입니다.\n\n`;
    });
    return content;
  }

  _getPracticeContent(subject, level, difficulty) {
    const bank = EXAM_BANK[subject];
    if (!bank || !bank[level] || !bank[level][difficulty]) {
      return '### 연습 문제\n\n(해당 난이도의 연습 문제가 준비 중입니다)';
    }

    const questions = bank[level][difficulty].slice(0, 3);
    let content = '### 연습 문제\n\n';
    questions.forEach((q, i) => {
      content += `**${i + 1}.** ${q.q} (${q.points}점)\n`;
      if (q.choices) {
        q.choices.forEach((c, j) => { content += `  ${j + 1}) ${c}\n`; });
      }
      content += '\n';
    });
    return content;
  }

  _getStudyTips(subject, level, difficulty, topic) {
    const tips = {
      easy: [
        '매일 조금씩 꾸준히 학습하는 것이 중요합니다',
        '모르는 문제는 표시해두고 선생님께 질문하세요',
        '교과서 예제를 반복해서 풀어보세요',
        '오답노트를 작성하면 실력이 빠르게 향상됩니다'
      ],
      medium: [
        '개념을 완벽히 이해한 후 응용 문제에 도전하세요',
        '유형별로 정리하여 학습하면 효과적입니다',
        '시간을 정해놓고 문제를 풀어보는 연습을 하세요',
        '틀린 문제는 왜 틀렸는지 분석하세요'
      ],
      hard: [
        '기본기가 탄탄해야 심화 문제를 풀 수 있습니다',
        '풀이 과정을 논리적으로 서술하는 연습을 하세요',
        '다양한 접근 방법을 시도해보세요',
        '상위권 문제집을 활용하세요'
      ],
      top: [
        '창의적 사고력을 기르는 것이 핵심입니다',
        '문제의 출제 의도를 파악하세요',
        '경시대회/올림피아드 기출문제를 풀어보세요',
        '개념의 본질을 이해하고 확장하는 연습을 하세요'
      ]
    };

    const tipList = tips[difficulty] || tips.medium;
    return `### 학습 팁\n\n` + tipList.map(t => `- ${t}`).join('\n');
  }

  // === 상담 세션 ===
  createSession(sessionId, subject, level) {
    const session = {
      id: sessionId,
      subject,
      level,
      subjectInfo: SUBJECTS[subject],
      levelInfo: GRADE_LEVELS[level],
      messages: [],
      createdAt: new Date().toISOString()
    };
    this.sessions.set(sessionId, session);
    return session;
  }

  getSession(sessionId) {
    return this.sessions.get(sessionId) || null;
  }

  addMessage(sessionId, role, content) {
    const session = this.sessions.get(sessionId);
    if (!session) throw new Error('Session not found');
    session.messages.push({ role, content, timestamp: new Date().toISOString() });
    return session;
  }

  generateConsultingResponse(session, userMessage) {
    const { subject, level } = session;
    const q = userMessage.toLowerCase();
    const subj = SUBJECTS[subject];
    const isFirst = session.messages.length <= 1;

    if (isFirst) {
      return `안녕하세요! ${subj.icon} **${GRADE_LEVELS[level].name} ${subj.name} 학습 컨설턴트**입니다.\n\n` +
        `"${userMessage}"에 대해 상담을 시작하겠습니다.\n\n` +
        `### 학습 진단\n\n` +
        `효과적인 학습 상담을 위해 몇 가지 여쭤볼게요:\n\n` +
        `1. **현재 수준**: 학교 시험에서 보통 몇 점 정도 받나요?\n` +
        `2. **어려운 부분**: ${subj.name}에서 가장 어렵게 느끼는 단원은?\n` +
        `3. **목표**: 달성하고 싶은 구체적인 목표가 있나요?\n\n` +
        `> 위 질문에 답해주시면 맞춤형 학습 계획을 세워드리겠습니다!\n` +
        `> 또는 **시험지 생성**, **교재 추천**, **교재 만들기** 기능도 활용해보세요.`;
    }

    if (q.includes('계획') || q.includes('플랜') || q.includes('일정')) {
      return this._getStudyPlan(subject, level);
    }

    if (q.includes('성적') || q.includes('점수') || q.includes('올리')) {
      return this._getGradeUpStrategy(subject, level);
    }

    if (q.includes('어렵') || q.includes('모르') || q.includes('이해')) {
      return this._getDifficultyHelp(subject, level, userMessage);
    }

    if (q.includes('수능') || q.includes('입시') || q.includes('대학')) {
      return this._getExamStrategy(subject, level);
    }

    return `### ${subj.name} 학습 상담\n\n` +
      `**"${userMessage}"**에 대한 분석입니다.\n\n` +
      `**핵심 조언:**\n` +
      `- 현재 수준에 맞는 교재를 선택하는 것이 가장 중요합니다\n` +
      `- 매일 일정한 시간에 꾸준히 학습하세요\n` +
      `- 이해가 안 되는 부분은 기초로 돌아가서 복습하세요\n\n` +
      `**추천 학습 순서:**\n` +
      `1. 개념 이해 (교과서 + 개념서)\n` +
      `2. 기본 문제 풀이 (유형별 정리)\n` +
      `3. 응용/심화 문제 도전\n` +
      `4. 오답 정리 및 반복 학습\n\n` +
      `> 더 구체적인 상담을 원하시면:\n` +
      `> - "학습 계획을 세워주세요"\n` +
      `> - "성적을 올리고 싶어요"\n` +
      `> - "수능 대비 전략이 필요해요"\n` +
      `> 등으로 질문해 주세요!`;
  }

  _getStudyPlan(subject, level) {
    const subj = SUBJECTS[subject];
    const topics = subj.grades[level] || [];

    return `### ${GRADE_LEVELS[level].name} ${subj.name} 학습 계획\n\n` +
      `**주간 학습 계획표**\n\n` +
      `| 요일 | 학습 내용 | 시간 |\n|------|----------|------|\n` +
      `| 월 | 개념 학습 - 교과서/개념서 읽기 | 1~2시간 |\n` +
      `| 화 | 기본 문제 풀이 | 1~2시간 |\n` +
      `| 수 | 응용 문제 풀이 | 1~2시간 |\n` +
      `| 목 | 오답 정리 및 복습 | 1시간 |\n` +
      `| 금 | 심화 문제 도전 | 1~2시간 |\n` +
      `| 토 | 주간 테스트 (시험지 생성 활용!) | 1시간 |\n` +
      `| 일 | 부족한 부분 보충 학습 | 1시간 |\n\n` +
      `**학습할 단원 순서:**\n` +
      topics.map((t, i) => `${i + 1}. ${t}`).join('\n') +
      `\n\n> 각 단원은 2~3주 단위로 학습하는 것을 추천합니다.\n` +
      `> **시험지 생성** 기능으로 매주 자가 테스트를 해보세요!`;
  }

  _getGradeUpStrategy(subject, level) {
    return `### 성적 향상 전략\n\n` +
      `**1단계: 현재 수준 진단 (1주)**\n` +
      `- 기초 난이도 시험지를 풀어보세요\n` +
      `- 정답률 80% 미만인 단원을 표시하세요\n` +
      `- 약점 단원을 우선 학습 대상으로 선정하세요\n\n` +
      `**2단계: 기초 다지기 (2~4주)**\n` +
      `- "기초" 난이도 교재로 약점 단원 학습\n` +
      `- 교과서 예제를 3번 이상 반복 풀이\n` +
      `- 하루 30분 이상 꾸준히 학습\n\n` +
      `**3단계: 실력 강화 (4~8주)**\n` +
      `- "보통" 난이도로 레벨업\n` +
      `- 유형별 문제 정리\n` +
      `- 오답노트 필수 작성\n\n` +
      `**4단계: 시험 대비 (시험 2주 전)**\n` +
      `- "심화" 난이도 문제 도전\n` +
      `- 시험지 생성으로 실전 연습\n` +
      `- 시간 관리 연습 (시험 시간 맞춰 풀기)\n\n` +
      `> **핵심:** 기초부터 탄탄히! 난이도를 급하게 올리면 오히려 역효과입니다.`;
  }

  _getDifficultyHelp(subject, level, message) {
    const subj = SUBJECTS[subject];
    const topics = subj.grades[level] || [];

    return `### 어려운 부분 극복 가이드\n\n` +
      `${subj.name}이 어렵게 느껴지시는군요. 걱정 마세요!\n\n` +
      `**즉시 할 수 있는 것들:**\n` +
      `1. "기초" 난이도 **교재 추천**을 받아보세요\n` +
      `2. 해당 단원의 기초 **시험지를 생성**해서 어디서 막히는지 확인하세요\n` +
      `3. 막히는 단원의 기초 **교재를 만들어** 차근차근 학습하세요\n\n` +
      `**효과적인 학습법:**\n` +
      `- 한 단원을 작은 조각으로 나눠 학습하세요\n` +
      `- 이해가 안 되면 이전 학년 내용으로 돌아가세요\n` +
      `- 개념 → 예제 → 기본문제 → 응용문제 순서로 진행하세요\n` +
      `- 하루에 30분이라도 매일 하는 것이 중요합니다\n\n` +
      `**${GRADE_LEVELS[level].name} ${subj.name} 단원:**\n` +
      topics.map((t, i) => `- ${t}`).join('\n') +
      `\n\n> 어떤 단원이 가장 어려운지 알려주시면 맞춤 도움을 드리겠습니다!`;
  }

  _getExamStrategy(subject, level) {
    if (level !== 'high') {
      return `### 상위 학교 입시 전략\n\n` +
        `**현재 할 수 있는 준비:**\n` +
        `1. 내신 성적 관리가 가장 중요합니다\n` +
        `2. 기본기를 탄탄히 하세요\n` +
        `3. "심화" 난이도까지 도전해보세요\n` +
        `4. 독서와 다양한 경험도 중요합니다\n\n` +
        `> 꾸준한 학습이 가장 좋은 입시 전략입니다!`;
    }

    return `### 수능 대비 전략\n\n` +
      `**시기별 전략:**\n\n` +
      `| 시기 | 학습 내용 | 교재 난이도 |\n|------|----------|------------|\n` +
      `| 고1~고2 | 개념 완성, 내신 대비 | 기초 → 보통 |\n` +
      `| 고3 상반기 | 유형 정리, 기출 분석 | 보통 → 심화 |\n` +
      `| 고3 여름 | 취약점 보완, 모의고사 | 심화 |\n` +
      `| 고3 가을 | 실전 연습, 파이널 | 최상위 |\n\n` +
      `**수능 필승 전략:**\n` +
      `1. **EBS 연계 교재** 반드시 학습\n` +
      `2. **기출문제** 최근 10개년 반복 풀이\n` +
      `3. **오답노트**로 약점 관리\n` +
      `4. **시간 관리** 연습 (실전처럼!)\n` +
      `5. **컨디션 관리** 규칙적인 생활\n\n` +
      `> 시험지 생성 기능으로 매주 모의 테스트를 해보세요!`;
  }
}

module.exports = { ConsultingService };
