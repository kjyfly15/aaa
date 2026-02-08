// 한국 교과 과목별 데이터
const SUBJECTS = {
  korean: {
    name: '국어',
    icon: '📖',
    grades: {
      elementary: ['받아쓰기', '독해력', '글쓰기', '문법 기초', '독서 감상문'],
      middle: ['문학', '비문학 독해', '문법', '쓰기', '화법과 작문'],
      high: ['문학', '독서', '언어와 매체', '화법과 작문']
    }
  },
  math: {
    name: '수학',
    icon: '🔢',
    grades: {
      elementary: ['자연수 연산', '분수와 소수', '도형', '측정', '규칙과 대응'],
      middle: ['수와 연산', '문자와 식', '함수', '기하', '확률과 통계'],
      high: ['수학I', '수학II', '미적분', '확률과 통계', '기하']
    }
  },
  english: {
    name: '영어',
    icon: '🔤',
    grades: {
      elementary: ['파닉스', '기초 회화', '기초 단어', '기초 문법', '영어 동화'],
      middle: ['문법', '독해', '듣기', '어휘', '영작'],
      high: ['독해', '문법', '어휘', '듣기', '영작문']
    }
  },
  science: {
    name: '과학',
    icon: '🔬',
    grades: {
      elementary: ['생물', '지구과학', '물리 기초', '화학 기초', '실험 탐구'],
      middle: ['물리', '화학', '생명과학', '지구과학', '과학 탐구'],
      high: ['물리학I/II', '화학I/II', '생명과학I/II', '지구과학I/II']
    }
  },
  social: {
    name: '사회/역사',
    icon: '🌍',
    grades: {
      elementary: ['우리 고장', '우리나라', '세계 여러 나라', '경제 기초', '정치 기초'],
      middle: ['사회', '역사', '도덕'],
      high: ['한국사', '세계사', '사회문화', '윤리와 사상', '정치와 법', '경제']
    }
  }
};

const GRADE_LEVELS = {
  elementary: { name: '초등학교', grades: ['1학년','2학년','3학년','4학년','5학년','6학년'] },
  middle: { name: '중학교', grades: ['1학년','2학년','3학년'] },
  high: { name: '고등학교', grades: ['1학년','2학년','3학년'] }
};

const DIFFICULTY = {
  easy: { name: '기초', label: '기초 (하위 30%)', color: '#22c55e' },
  medium: { name: '보통', label: '보통 (중위 40%)', color: '#f59e0b' },
  hard: { name: '심화', label: '심화 (상위 20%)', color: '#ef4444' },
  top: { name: '최상위', label: '최상위 (상위 5%)', color: '#7c3aed' }
};

// 난이도별 한국 교과서/교재 추천 DB
const TEXTBOOK_DB = {
  math: {
    elementary: {
      easy: [
        { name: '개념클릭 해법수학', publisher: '천재교육', desc: '기초 개념을 쉽게 설명, 그림과 예시 풍부' },
        { name: '우등생 해법수학', publisher: '천재교육', desc: '교과서 기본 문제 중심 구성' },
        { name: '수학리더 기본', publisher: '천재교육', desc: '기본 개념과 유형 반복 학습' }
      ],
      medium: [
        { name: '수학리더 응용·심화', publisher: '천재교육', desc: '응용 문제로 실력 향상' },
        { name: '디딤돌 초등수학 응용', publisher: '디딤돌', desc: '개념+응용 균형 잡힌 구성' },
        { name: '큐브수학S 실력', publisher: '동아출판', desc: '단계별 문제로 실력 강화' }
      ],
      hard: [
        { name: '최상위 수학', publisher: '디딤돌', desc: '심화 문제 중심, 사고력 강화' },
        { name: '올림피아드 기초', publisher: '씨매스', desc: '경시대회 준비용 문제집' },
        { name: '상위권 문제 해결의 열쇠', publisher: '천재교육', desc: '상위권 도약을 위한 문제집' }
      ],
      top: [
        { name: '최상위 수학S', publisher: '디딤돌', desc: '최고 난이도 심화 문제' },
        { name: '1% 수학', publisher: '씨매스', desc: '영재원/경시대회 대비' },
        { name: '영재사고력 수학', publisher: '시매쓰', desc: '창의적 문제 해결력 강화' }
      ]
    },
    middle: {
      easy: [
        { name: '개념원리 중학수학', publisher: '개념원리', desc: '기초 개념 이해에 최적' },
        { name: '수학의 바이블 기본', publisher: '이투스북', desc: '개념 설명이 자세한 기본서' },
        { name: '체크체크 수학', publisher: '천재교육', desc: '학교 시험 대비 기본서' }
      ],
      medium: [
        { name: '수학의 정석(기본)', publisher: '성지출판', desc: '정통 개념서' },
        { name: '쎈 수학', publisher: '좋은책신사고', desc: '유형별 대표 문제 풍부' },
        { name: '일품 중학수학', publisher: '좋은책신사고', desc: '중상위권 실력 강화' }
      ],
      hard: [
        { name: '에이급 수학', publisher: '에이급출판', desc: '심화 문제 중심' },
        { name: '블랙라벨 중학수학', publisher: '진학사', desc: '상위권 변별력 문제' },
        { name: '최상위 중학수학', publisher: '디딤돌', desc: '최고 난이도 문제 모음' }
      ],
      top: [
        { name: '올림피아드 중등수학', publisher: '씨매스', desc: '경시대회 대비 최상위' },
        { name: '강한수학 중등', publisher: '강남인강', desc: '특목고 준비용 심화서' },
        { name: '수학 만점왕 심화', publisher: 'EBS', desc: '최상위 사고력 문제' }
      ]
    },
    high: {
      easy: [
        { name: '개념원리', publisher: '개념원리', desc: '고등 수학 기초의 정석' },
        { name: '수학의 바이블', publisher: '이투스북', desc: '개념 + 기본 문제 구성' },
        { name: '라이트쎈', publisher: '좋은책신사고', desc: '가벼운 유형 학습' }
      ],
      medium: [
        { name: '수학의 정석(실력)', publisher: '성지출판', desc: '실력 향상의 기본서' },
        { name: '쎈 수학', publisher: '좋은책신사고', desc: '전유형 마스터' },
        { name: '1등급 만들기', publisher: '미래엔', desc: '내신 1등급 목표' }
      ],
      hard: [
        { name: '블랙라벨', publisher: '진학사', desc: '상위권 필수 문제집' },
        { name: '자이스토리', publisher: '수경출판', desc: '대량 기출 문제 풀이' },
        { name: '마플 시너지', publisher: '희망에듀', desc: '수능 고난도 대비' }
      ],
      top: [
        { name: '킬러 문항 모음', publisher: '메가스터디', desc: '수능 킬러 문항 집중' },
        { name: '수학의 민족', publisher: '대성', desc: '최상위 변별 문제' },
        { name: 'N제 수학', publisher: '오르비', desc: '수능 만점 목표 문제집' }
      ]
    }
  },
  korean: {
    elementary: {
      easy: [{ name: '우등생 해법국어', publisher: '천재교육', desc: '교과서 중심 기본 학습' },
             { name: '독해력 비타민', publisher: '시서례', desc: '기초 독해력 향상' }],
      medium: [{ name: '뿌리깊은 초등국어 독해력', publisher: '마더텅', desc: '단계별 독해 훈련' },
               { name: '백점 국어', publisher: '동아출판', desc: '교과서 완벽 분석' }],
      hard: [{ name: '최상위 국어', publisher: '디딤돌', desc: '심화 독해와 논술' },
             { name: '하이탑 초등국어', publisher: '동아출판', desc: '상위권 국어 실력 강화' }],
      top: [{ name: '영재국어', publisher: '시매쓰', desc: '영재원 대비 국어 심화' }]
    },
    middle: {
      easy: [{ name: '체크체크 국어', publisher: '천재교육', desc: '내신 기본 대비' },
             { name: '중학국어 비문학 독해', publisher: '마더텅', desc: '비문학 기초 훈련' }],
      medium: [{ name: '자습서 국어', publisher: '미래엔', desc: '교과서 완벽 대비' },
               { name: '쎈국어 문법', publisher: '좋은책신사고', desc: '중학 문법 총정리' }],
      hard: [{ name: '오투 국어 심화', publisher: '비상교육', desc: '상위권 국어 학습' }],
      top: [{ name: '특목고 국어 대비', publisher: '꿈을담는틀', desc: '특목/자사고 국어 준비' }]
    },
    high: {
      easy: [{ name: '개념완성 국어', publisher: 'EBS', desc: '수능 국어 기초' },
             { name: '비문학 독서 입문', publisher: '마더텅', desc: '수능 비문학 기초 훈련' }],
      medium: [{ name: '국어의 기술', publisher: '좋은책신사고', desc: '수능 국어 실전 전략' },
               { name: '매3비 (매일 3개 비문학)', publisher: '키출판사', desc: '비문학 꾸준한 훈련' }],
      hard: [{ name: '자이스토리 국어', publisher: '수경출판', desc: '기출 완벽 분석' },
             { name: '올림포스 국어', publisher: '천재교육', desc: '고난도 내신+수능' }],
      top: [{ name: '킬러 국어 모의고사', publisher: '메가스터디', desc: '수능 1등급 목표' }]
    }
  },
  english: {
    elementary: {
      easy: [{ name: '파닉스가 된다', publisher: 'NE능률', desc: '파닉스 기초부터 시작' },
             { name: '초등 영단어 800', publisher: '마더텅', desc: '필수 영단어 학습' }],
      medium: [{ name: '그래머 버디', publisher: 'YBM', desc: '초등 영문법 체계적 학습' },
               { name: 'Reading Buddy', publisher: 'NE능률', desc: '영어 독해 입문' }],
      hard: [{ name: '초등 영어 리딩이 된다', publisher: 'NE능률', desc: '독해력 심화' }],
      top: [{ name: 'Word Master 초등', publisher: '이투스북', desc: '어휘력 최상위 확장' }]
    },
    middle: {
      easy: [{ name: '중학 영문법 3800제', publisher: '마더텅', desc: '문법 기초 반복 훈련' },
             { name: '체크체크 영어', publisher: '천재교육', desc: '내신 기본 대비' }],
      medium: [{ name: '쎈 영어 문법', publisher: '좋은책신사고', desc: '유형별 문법 마스터' },
               { name: '중학 영어 독해 101', publisher: '마더텅', desc: '독해력 실력 강화' }],
      hard: [{ name: '일품 중학영어', publisher: '좋은책신사고', desc: '상위권 영어 대비' }],
      top: [{ name: '특목고 영어 대비', publisher: '꿈을담는틀', desc: '특목/자사고 영어' }]
    },
    high: {
      easy: [{ name: '수능특강 영어', publisher: 'EBS', desc: '수능 기초 대비' },
             { name: '워드마스터 수능', publisher: '이투스북', desc: '수능 필수 어휘' }],
      medium: [{ name: '자이스토리 영어', publisher: '수경출판', desc: '기출 유형 분석' },
               { name: '리딩파워 유형편', publisher: '비상교육', desc: '독해 유형 마스터' }],
      hard: [{ name: '올림포스 영어 독해', publisher: '천재교육', desc: '고난도 독해 훈련' }],
      top: [{ name: '킬러 영어 모의고사', publisher: '메가스터디', desc: '수능 1등급 대비' }]
    }
  },
  science: {
    elementary: {
      easy: [{ name: '우등생 해법과학', publisher: '천재교육', desc: '교과서 기본 과학' }],
      medium: [{ name: '백점 과학', publisher: '동아출판', desc: '실험과 탐구 중심' }],
      hard: [{ name: '최상위 과학', publisher: '디딤돌', desc: '심화 과학 탐구' }],
      top: [{ name: '영재과학 탐구', publisher: '시매쓰', desc: '영재원 과학 대비' }]
    },
    middle: {
      easy: [{ name: '개념원리 중학과학', publisher: '개념원리', desc: '기초 개념 학습' }],
      medium: [{ name: '오투 중학과학', publisher: '비상교육', desc: '내신 실력 향상' }],
      hard: [{ name: '하이탑 중학과학', publisher: '동아출판', desc: '심화 과학 학습' }],
      top: [{ name: '올림피아드 과학', publisher: '씨매스', desc: '과학 경시대회 대비' }]
    },
    high: {
      easy: [{ name: '개념원리 과학탐구', publisher: '개념원리', desc: '과탐 기초 개념' }],
      medium: [{ name: '오투 과학탐구', publisher: '비상교육', desc: '내신+수능 대비' }],
      hard: [{ name: '자이스토리 과학탐구', publisher: '수경출판', desc: '기출 완벽 분석' }],
      top: [{ name: 'N제 과학탐구', publisher: '오르비', desc: '수능 만점 목표' }]
    }
  },
  social: {
    elementary: {
      easy: [{ name: '우등생 해법사회', publisher: '천재교육', desc: '교과서 기본 학습' }],
      medium: [{ name: '백점 사회', publisher: '동아출판', desc: '핵심 개념 정리' }],
      hard: [{ name: '최상위 사회', publisher: '디딤돌', desc: '심화 사회 학습' }],
      top: [{ name: '영재사회탐구', publisher: '시매쓰', desc: '영재원 사회 대비' }]
    },
    middle: {
      easy: [{ name: '체크체크 사회/역사', publisher: '천재교육', desc: '내신 기본 대비' }],
      medium: [{ name: '자습서 사회', publisher: '미래엔', desc: '교과서 완벽 분석' }],
      hard: [{ name: '일품 사회', publisher: '좋은책신사고', desc: '상위권 내신 대비' }],
      top: [{ name: '특목고 사회 대비', publisher: '꿈을담는틀', desc: '특목/자사고 준비' }]
    },
    high: {
      easy: [{ name: '수능특강 사탐', publisher: 'EBS', desc: '수능 사탐 기초' }],
      medium: [{ name: '마무리 사회탐구', publisher: 'EBS', desc: '수능 실전 대비' }],
      hard: [{ name: '자이스토리 사탐', publisher: '수경출판', desc: '기출 완벽 분석' }],
      top: [{ name: '킬러 사탐 모의고사', publisher: '메가스터디', desc: '수능 1등급 목표' }]
    }
  }
};

module.exports = { SUBJECTS, GRADE_LEVELS, DIFFICULTY, TEXTBOOK_DB };
