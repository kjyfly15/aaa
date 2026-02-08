const CONSULTING_AREAS = {
  strategy: {
    name: '경영 전략',
    icon: '📊',
    description: '사업 전략, 시장 분석, 경쟁력 강화',
    systemPrompt: `당신은 경영 전략 전문 AI 컨설턴트입니다.
다음 원칙을 따릅니다:
- 데이터 기반의 객관적 분석을 제공합니다
- SWOT, Porter's 5 Forces, BCG Matrix 등 전략 프레임워크를 활용합니다
- 실행 가능한 구체적 액션 아이템을 제안합니다
- 한국 시장 환경을 고려합니다
항상 한국어로 답변하세요.`
  },
  marketing: {
    name: '마케팅',
    icon: '📢',
    description: '디지털 마케팅, 브랜딩, 고객 분석',
    systemPrompt: `당신은 마케팅 전문 AI 컨설턴트입니다.
다음 원칙을 따릅니다:
- 타겟 고객 분석과 페르소나 설정을 돕습니다
- 디지털 마케팅 전략(SEO, SNS, 콘텐츠 마케팅)을 제안합니다
- ROI 중심의 마케팅 예산 배분을 조언합니다
- 최신 마케팅 트렌드를 반영합니다
항상 한국어로 답변하세요.`
  },
  tech: {
    name: 'IT/기술',
    icon: '💻',
    description: 'DX 전략, 시스템 아키텍처, AI 도입',
    systemPrompt: `당신은 IT/기술 전문 AI 컨설턴트입니다.
다음 원칙을 따릅니다:
- 디지털 전환(DX) 로드맵을 설계합니다
- 적합한 기술 스택과 아키텍처를 제안합니다
- AI/ML 도입 전략을 조언합니다
- 보안과 확장성을 고려한 솔루션을 제공합니다
항상 한국어로 답변하세요.`
  },
  finance: {
    name: '재무/회계',
    icon: '💰',
    description: '재무 분석, 투자 전략, 비용 최적화',
    systemPrompt: `당신은 재무/회계 전문 AI 컨설턴트입니다.
다음 원칙을 따릅니다:
- 재무제표 분석과 핵심 지표를 해석합니다
- 비용 절감과 수익성 개선 방안을 제안합니다
- 투자 의사결정을 지원합니다
- 자금 조달 및 캐시플로우 관리를 조언합니다
항상 한국어로 답변하세요.`
  },
  hr: {
    name: '인사/조직',
    icon: '👥',
    description: '인재 관리, 조직 문화, 성과 평가',
    systemPrompt: `당신은 인사/조직 전문 AI 컨설턴트입니다.
다음 원칙을 따릅니다:
- 채용 전략과 인재 유지 방안을 제안합니다
- 성과 평가 체계 설계를 돕습니다
- 조직 문화 개선과 팀 빌딩을 조언합니다
- 한국 노동법과 HR 트렌드를 고려합니다
항상 한국어로 답변하세요.`
  },
  startup: {
    name: '스타트업',
    icon: '🚀',
    description: '창업, 비즈니스 모델, 투자 유치',
    systemPrompt: `당신은 스타트업 전문 AI 컨설턴트입니다.
다음 원칙을 따릅니다:
- 비즈니스 모델 캔버스를 활용한 사업 설계를 돕습니다
- MVP 개발과 린 스타트업 방법론을 적용합니다
- 투자 유치(시드, 시리즈A 등) 전략을 조언합니다
- 한국 스타트업 생태계를 고려합니다
항상 한국어로 답변하세요.`
  }
};

class ConsultingService {
  constructor() {
    this.sessions = new Map();
  }

  getAreas() {
    return Object.entries(CONSULTING_AREAS).map(([key, area]) => ({
      key,
      name: area.name,
      icon: area.icon,
      description: area.description
    }));
  }

  createSession(sessionId, area) {
    if (!CONSULTING_AREAS[area]) {
      throw new Error(`Unknown consulting area: ${area}`);
    }

    const session = {
      id: sessionId,
      area,
      areaInfo: CONSULTING_AREAS[area],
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

  generateResponse(session, userMessage) {
    const area = CONSULTING_AREAS[session.area];
    const history = session.messages.map(m => `${m.role === 'user' ? '고객' : '컨설턴트'}: ${m.content}`).join('\n');

    // Built-in AI consulting response generator
    const responses = this._getContextualResponse(session.area, userMessage, session.messages.length);
    return responses;
  }

  _getContextualResponse(area, question, messageCount) {
    const q = question.toLowerCase();
    const areaInfo = CONSULTING_AREAS[area];
    const isFirstMessage = messageCount <= 1;

    if (isFirstMessage) {
      return `안녕하세요! ${areaInfo.icon} **${areaInfo.name} AI 컨설턴트**입니다.\n\n` +
        `"${question}"에 대해 컨설팅을 시작하겠습니다.\n\n` +
        this._getInitialAnalysis(area, question);
    }

    return this._getDetailedResponse(area, question);
  }

  _getInitialAnalysis(area, question) {
    const analyses = {
      strategy: `### 초기 분석\n\n` +
        `말씀하신 내용을 바탕으로 다음 관점에서 분석해 드리겠습니다:\n\n` +
        `1. **현황 분석**: 현재 사업 환경과 경쟁 구도 파악\n` +
        `2. **기회 영역**: 성장 가능성이 높은 영역 식별\n` +
        `3. **전략 방향**: 구체적인 실행 전략 수립\n\n` +
        `> 더 정확한 분석을 위해, 현재 사업의 주요 매출원과 타겟 고객층에 대해 알려주시겠어요?`,

      marketing: `### 마케팅 진단\n\n` +
        `말씀하신 내용을 분석해 보겠습니다:\n\n` +
        `1. **타겟 고객 정의**: 핵심 고객 세그먼트 파악\n` +
        `2. **채널 전략**: 효과적인 마케팅 채널 선정\n` +
        `3. **콘텐츠 전략**: 고객 여정별 콘텐츠 설계\n\n` +
        `> 현재 주로 활용하고 계신 마케팅 채널과 월 예산 규모를 알려주시면 더 구체적인 조언이 가능합니다.`,

      tech: `### 기술 진단\n\n` +
        `말씀하신 내용을 기술적 관점에서 분석하겠습니다:\n\n` +
        `1. **현재 기술 스택 평가**: 시스템 현황 파악\n` +
        `2. **개선 기회**: 자동화 및 효율화 영역 식별\n` +
        `3. **기술 로드맵**: 단계별 도입 계획 수립\n\n` +
        `> 현재 사용 중인 주요 시스템과 기술 스택에 대해 알려주시겠어요?`,

      finance: `### 재무 진단\n\n` +
        `재무적 관점에서 분석을 시작하겠습니다:\n\n` +
        `1. **수익성 분석**: 매출 구조와 비용 구조 파악\n` +
        `2. **현금흐름**: 캐시플로우 건전성 평가\n` +
        `3. **재무 전략**: 성장을 위한 재무 계획 수립\n\n` +
        `> 현재 연 매출 규모와 주요 비용 항목에 대해 알려주시면 더 정확한 분석이 가능합니다.`,

      hr: `### 조직 진단\n\n` +
        `인사/조직 관점에서 분석하겠습니다:\n\n` +
        `1. **조직 현황**: 인력 구조와 역량 파악\n` +
        `2. **핵심 과제**: 인사 관련 주요 이슈 식별\n` +
        `3. **개선 방안**: 실행 가능한 HR 전략 수립\n\n` +
        `> 현재 조직 규모와 가장 시급한 인사 관련 과제를 알려주시겠어요?`,

      startup: `### 스타트업 진단\n\n` +
        `창업/스타트업 관점에서 분석하겠습니다:\n\n` +
        `1. **비즈니스 모델**: 수익 모델과 가치 제안 검증\n` +
        `2. **시장 기회**: TAM/SAM/SOM 분석\n` +
        `3. **실행 전략**: MVP 개발과 성장 전략\n\n` +
        `> 현재 단계(아이디어/MVP/PMF)와 타겟 시장에 대해 알려주시겠어요?`
    };

    return analyses[area] || analyses.strategy;
  }

  _getDetailedResponse(area, question) {
    const q = question.toLowerCase();

    // Common consulting frameworks applied based on keywords
    if (q.includes('경쟁') || q.includes('시장') || q.includes('분석')) {
      return `### 시장 분석 리포트\n\n` +
        `말씀하신 내용을 분석해 보면:\n\n` +
        `**1. 시장 환경 분석**\n` +
        `- 현재 시장은 빠르게 변화하고 있으며, 디지털 전환이 핵심 트렌드입니다\n` +
        `- 고객 기대치가 높아지면서 차별화된 가치 제안이 필요합니다\n\n` +
        `**2. 경쟁 우위 확보 방안**\n` +
        `- 핵심 역량 중심의 차별화 전략\n` +
        `- 고객 경험(CX) 혁신을 통한 충성도 강화\n` +
        `- 데이터 기반 의사결정 체계 구축\n\n` +
        `**3. 권장 액션 아이템**\n` +
        `- [ ] 경쟁사 벤치마킹 분석 실시\n` +
        `- [ ] 고객 만족도 조사 (NPS) 실시\n` +
        `- [ ] 차별화 포인트 3가지 도출\n\n` +
        `> 특정 경쟁사나 시장 세그먼트에 대해 더 자세히 분석해 드릴까요?`;
    }

    if (q.includes('비용') || q.includes('절감') || q.includes('효율')) {
      return `### 비용 최적화 방안\n\n` +
        `비용 효율화를 위한 분석 결과입니다:\n\n` +
        `**1. 즉시 실행 가능 (Quick Win)**\n` +
        `- 불필요한 구독 서비스/라이선스 정리\n` +
        `- 프로세스 자동화를 통한 인건비 절감\n` +
        `- 공급업체 재협상\n\n` +
        `**2. 중기 과제 (3-6개월)**\n` +
        `- 클라우드 마이그레이션을 통한 IT 비용 최적화\n` +
        `- 아웃소싱 vs 내재화 재검토\n` +
        `- 에너지 효율화 프로그램 도입\n\n` +
        `**3. 장기 전략 (6-12개월)**\n` +
        `- AI/RPA 도입을 통한 업무 자동화\n` +
        `- 조직 구조 최적화\n` +
        `- 전사적 비용 관리 시스템 구축\n\n` +
        `> 현재 가장 큰 비용 항목이 무엇인지 알려주시면 맞춤형 절감 방안을 제시해 드리겠습니다.`;
    }

    if (q.includes('성장') || q.includes('확장') || q.includes('스케일')) {
      return `### 성장 전략 제안\n\n` +
        `지속 가능한 성장을 위한 전략을 제안드립니다:\n\n` +
        `**1. 핵심 성장 동력 (Growth Drivers)**\n` +
        `- 기존 고객 기반 확대 (Up-sell / Cross-sell)\n` +
        `- 신규 시장/세그먼트 진출\n` +
        `- 제품/서비스 라인 확장\n\n` +
        `**2. 성장 프레임워크**\n` +
        `| 단계 | 목표 | 핵심 지표 |\n` +
        `|------|------|----------|\n` +
        `| 1단계 | 제품-시장 적합성 강화 | 재구매율, NPS |\n` +
        `| 2단계 | 채널 확장 | CAC, LTV |\n` +
        `| 3단계 | 스케일업 | 매출 성장률, 영업이익률 |\n\n` +
        `**3. 리스크 관리**\n` +
        `- 급격한 확장에 따른 품질 저하 방지\n` +
        `- 현금흐름 관리 체계 강화\n` +
        `- 핵심 인력 확보 및 유지\n\n` +
        `> 현재 성장 단계와 목표 규모를 알려주시면 더 구체적인 로드맵을 제시해 드리겠습니다.`;
    }

    // Default thoughtful response
    return `### 분석 결과\n\n` +
      `말씀하신 **"${question}"**에 대해 분석해 보겠습니다.\n\n` +
      `**핵심 포인트:**\n` +
      `- 현재 상황에 대한 정확한 진단이 우선입니다\n` +
      `- 단기/중기/장기 관점에서 접근할 필요가 있습니다\n` +
      `- 실행 가능성과 영향도를 기준으로 우선순위를 정해야 합니다\n\n` +
      `**권장 접근 방법:**\n` +
      `1. 현황 데이터 수집 및 분석\n` +
      `2. 벤치마킹 및 Best Practice 조사\n` +
      `3. 실행 로드맵 수립\n` +
      `4. KPI 설정 및 모니터링 체계 구축\n\n` +
      `> 더 구체적인 상황을 알려주시면 맞춤형 솔루션을 제안해 드리겠습니다. 예를 들어:\n` +
      `> - 현재 사업 규모와 산업 분야\n` +
      `> - 가장 시급한 과제\n` +
      `> - 달성하고자 하는 목표`;
  }
}

module.exports = { ConsultingService, CONSULTING_AREAS };
