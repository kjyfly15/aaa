// 과목/학교급/난이도별 시험 문제 뱅크
const EXAM_BANK = {
  math: {
    elementary: {
      easy: [
        { q: '25 + 37 = ?', type: 'short', answer: '62', points: 5 },
        { q: '100 - 48 = ?', type: 'short', answer: '52', points: 5 },
        { q: '다음 중 짝수가 아닌 것은?', type: 'choice', choices: ['4', '8', '11', '16'], answer: 2, points: 5 },
        { q: '3 × 7 = ?', type: 'short', answer: '21', points: 5 },
        { q: '삼각형의 변은 몇 개인가요?', type: 'short', answer: '3', points: 5 },
        { q: '56 ÷ 8 = ?', type: 'short', answer: '7', points: 5 },
        { q: '1m는 몇 cm인가요?', type: 'short', answer: '100', points: 5 },
        { q: '다음 중 가장 큰 수는?', type: 'choice', choices: ['199', '210', '189', '205'], answer: 1, points: 5 },
        { q: '6 × 9 = ?', type: 'short', answer: '54', points: 5 },
        { q: '1시간은 몇 분인가요?', type: 'short', answer: '60', points: 5 },
      ],
      medium: [
        { q: '3/4 + 1/4 = ?', type: 'short', answer: '1', points: 5 },
        { q: '직사각형의 넓이를 구하는 공식은?', type: 'choice', choices: ['가로+세로', '가로×세로', '가로×세로×2', '(가로+세로)×2'], answer: 1, points: 5 },
        { q: '252를 4로 나눈 몫은?', type: 'short', answer: '63', points: 5 },
        { q: '2/5를 소수로 나타내면?', type: 'short', answer: '0.4', points: 5 },
        { q: '정육면체의 면은 몇 개인가요?', type: 'short', answer: '6', points: 5 },
        { q: '1km = (  )m', type: 'short', answer: '1000', points: 5 },
        { q: '다음 분수 중 가장 큰 것은?', type: 'choice', choices: ['1/3', '2/5', '1/2', '3/8'], answer: 2, points: 5 },
        { q: '원의 둘레를 구하는 공식에서 사용하는 값은?', type: 'choice', choices: ['루트2', '파이(π)', '1/2', '자연수 e'], answer: 1, points: 5 },
        { q: '48의 약수의 개수는?', type: 'short', answer: '10', points: 5 },
        { q: '평행사변형의 넓이 = 밑변 × ( )', type: 'short', answer: '높이', points: 5 },
      ],
      hard: [
        { q: '12와 18의 최소공배수는?', type: 'short', answer: '36', points: 5 },
        { q: '어떤 수에 15를 더하면 72가 됩니다. 어떤 수는?', type: 'short', answer: '57', points: 5 },
        { q: '원기둥의 부피 공식은?', type: 'choice', choices: ['π×r²×h', 'π×r×h', '2πr²', 'π×r²'], answer: 0, points: 10 },
        { q: '3.5 × 2.4 = ?', type: 'short', answer: '8.4', points: 5 },
        { q: '비율 3:5에서 전체가 40일 때, 3에 해당하는 값은?', type: 'short', answer: '15', points: 10 },
        { q: '삼각형 세 각의 합은 몇 도인가요?', type: 'short', answer: '180', points: 5 },
        { q: '72의 소인수분해를 하면?', type: 'choice', choices: ['2³×3²', '2²×3³', '2⁴×3', '2×3⁴'], answer: 0, points: 10 },
        { q: '정가 8000원인 물건을 25% 할인하면 가격은?', type: 'short', answer: '6000', points: 10 },
      ],
      top: [
        { q: 'A 학교 학생 300명 중 60%가 남학생입니다. 남학생 중 25%가 안경을 쓴다면, 안경 쓴 남학생은 몇 명?', type: 'short', answer: '45', points: 10 },
        { q: '정삼각형의 한 변의 길이가 6cm일 때, 넓이는? (√3 = 1.73으로 계산)', type: 'short', answer: '15.57', points: 10 },
        { q: '1부터 100까지 자연수 중 3의 배수이면서 5의 배수인 수의 개수는?', type: 'short', answer: '6', points: 10 },
        { q: '어떤 수의 2/3가 48일 때, 그 수의 3/4은?', type: 'short', answer: '54', points: 10 },
        { q: '속력 60km/h로 2시간 30분 동안 이동한 거리는?', type: 'short', answer: '150', points: 10 },
      ]
    },
    middle: {
      easy: [
        { q: '-3 + 7 = ?', type: 'short', answer: '4', points: 5 },
        { q: '일차방정식 2x + 6 = 0의 해는?', type: 'short', answer: '-3', points: 5 },
        { q: '다음 중 무리수는?', type: 'choice', choices: ['0.5', '√2', '3/4', '-2'], answer: 1, points: 5 },
        { q: '(-2)³ = ?', type: 'short', answer: '-8', points: 5 },
        { q: '좌표평면에서 원점의 좌표는?', type: 'short', answer: '(0,0)', points: 5 },
        { q: 'x + y = 10, x - y = 4일 때, x = ?', type: 'short', answer: '7', points: 10 },
        { q: '삼각형의 외각의 크기는 이웃하지 않는 두 내각의 합과 같다. (O/X)', type: 'short', answer: 'O', points: 5 },
        { q: '원주율 π의 값은 약 얼마인가?', type: 'choice', choices: ['3.14', '2.72', '1.62', '1.41'], answer: 0, points: 5 },
      ],
      medium: [
        { q: '이차방정식 x² - 5x + 6 = 0의 두 근의 합은?', type: 'short', answer: '5', points: 10 },
        { q: 'y = 2x + 1의 기울기는?', type: 'short', answer: '2', points: 5 },
        { q: '피타고라스 정리에서 직각삼각형의 빗변의 길이가 5, 한 변이 3일 때 나머지 변은?', type: 'short', answer: '4', points: 10 },
        { q: '√50을 간단히 하면?', type: 'choice', choices: ['5√2', '2√5', '√25×2', '10√5'], answer: 0, points: 5 },
        { q: '확률: 주사위 2개를 던져 합이 7이 나올 확률은?', type: 'choice', choices: ['1/6', '5/36', '1/4', '7/36'], answer: 0, points: 10 },
        { q: '원의 넓이 공식은?', type: 'choice', choices: ['2πr', 'πr²', 'πd', '2πr²'], answer: 1, points: 5 },
      ],
      hard: [
        { q: 'x² + 4x - 5 = 0을 인수분해하면?', type: 'choice', choices: ['(x+5)(x-1)', '(x-5)(x+1)', '(x+5)(x+1)', '(x-5)(x-1)'], answer: 0, points: 10 },
        { q: '두 점 (1,2)와 (4,6) 사이의 거리는?', type: 'short', answer: '5', points: 10 },
        { q: '이차함수 y = x² - 4x + 3의 꼭짓점의 x좌표는?', type: 'short', answer: '2', points: 10 },
        { q: '중심이 원점이고 반지름이 5인 원의 방정식은?', type: 'choice', choices: ['x²+y²=5', 'x²+y²=25', 'x²+y²=10', '(x-5)²+(y-5)²=25'], answer: 1, points: 10 },
        { q: '등차수열 2, 5, 8, 11, ...의 20번째 항은?', type: 'short', answer: '59', points: 10 },
      ],
      top: [
        { q: 'x² + y² = 25인 원과 직선 y = x + 1의 교점의 개수는?', type: 'short', answer: '2', points: 10 },
        { q: '이차부등식 x² - 4x + 3 < 0의 해는?', type: 'choice', choices: ['1 < x < 3', 'x < 1 또는 x > 3', '-3 < x < -1', 'x < -1'], answer: 0, points: 10 },
        { q: '정팔면체의 면의 개수는?', type: 'short', answer: '8', points: 10 },
        { q: '삼차방정식 x³ - 6x² + 11x - 6 = 0의 세 근의 곱은?', type: 'short', answer: '6', points: 15 },
      ]
    },
    high: {
      easy: [
        { q: 'lim(x→2) (x² - 4)/(x - 2) = ?', type: 'short', answer: '4', points: 10 },
        { q: 'sin 30° = ?', type: 'choice', choices: ['1/2', '√2/2', '√3/2', '1'], answer: 0, points: 5 },
        { q: 'log₂8 = ?', type: 'short', answer: '3', points: 5 },
        { q: '함수 f(x) = 3x²의 도함수 f\'(x)는?', type: 'short', answer: '6x', points: 10 },
        { q: '등비수열 2, 6, 18, ...의 공비는?', type: 'short', answer: '3', points: 5 },
      ],
      medium: [
        { q: '∫(0→1) 2x dx = ?', type: 'short', answer: '1', points: 10 },
        { q: 'cos 60° + sin 30° = ?', type: 'short', answer: '1', points: 10 },
        { q: '함수 f(x) = x³ - 3x의 극값을 갖는 x의 값은?', type: 'choice', choices: ['x = ±1', 'x = ±3', 'x = 0, 3', 'x = 0'], answer: 0, points: 10 },
        { q: '5P3 = ?', type: 'short', answer: '60', points: 10 },
        { q: '행렬 [[1,2],[3,4]]의 행렬식(det)은?', type: 'short', answer: '-2', points: 10 },
      ],
      hard: [
        { q: '∫(0→π) sin x dx = ?', type: 'short', answer: '2', points: 10 },
        { q: 'lim(n→∞) (1 + 1/n)ⁿ 의 값은?', type: 'choice', choices: ['1', 'π', 'e', '∞'], answer: 2, points: 10 },
        { q: '곡선 y = x² - 2x와 직선 y = x로 둘러싸인 넓이는?', type: 'short', answer: '4.5', points: 15 },
        { q: '벡터 a = (1,2,3), b = (4,5,6)의 내적 a·b = ?', type: 'short', answer: '32', points: 10 },
      ],
      top: [
        { q: 'f(x) = e^(x²)일 때, f\'(0) = ?', type: 'short', answer: '0', points: 10 },
        { q: '∫(1→e) (ln x)/x dx = ?', type: 'short', answer: '0.5', points: 15 },
        { q: '급수 Σ(n=1→∞) 1/2ⁿ 의 합은?', type: 'short', answer: '1', points: 15 },
        { q: '확률변수 X가 정규분포 N(50, 5²)를 따를 때, P(45 ≤ X ≤ 55)는 약?', type: 'choice', choices: ['약 68.3%', '약 95.4%', '약 50%', '약 99.7%'], answer: 0, points: 15 },
      ]
    }
  },
  korean: {
    elementary: {
      easy: [
        { q: '다음 중 받침이 있는 글자는?', type: 'choice', choices: ['나', '달', '기', '소'], answer: 1, points: 5 },
        { q: '다음 문장에서 주어를 찾으세요: "고양이가 생선을 먹는다"', type: 'short', answer: '고양이가', points: 5 },
        { q: '"기쁘다"의 반대말은?', type: 'short', answer: '슬프다', points: 5 },
        { q: '다음 중 의성어는?', type: 'choice', choices: ['멍멍', '빨갛다', '크다', '예쁘다'], answer: 0, points: 5 },
        { q: '"학교에 가다"에서 조사를 찾으면?', type: 'short', answer: '에', points: 5 },
      ],
      medium: [
        { q: '다음 중 꾸며주는 말(관형어)은? "새빨간 사과가 맛있다"', type: 'short', answer: '새빨간', points: 5 },
        { q: '"어머니께서 진지를 드셨다"에서 높임말로 바뀐 단어를 모두 고르세요.', type: 'choice', choices: ['어머니-께서-진지-드셨다', '어머니-진지', '께서-드셨다', '께서-진지-드셨다'], answer: 3, points: 10 },
        { q: '다음 속담의 뜻은? "소 잃고 외양간 고친다"', type: 'choice', choices: ['미리 대비하라', '일이 지나간 후 뒤늦게 대비한다', '노력하면 성공한다', '작은 것도 소중히 여기라'], answer: 1, points: 10 },
      ],
      hard: [
        { q: '시에서 "반복법"이 사용된 예를 고르세요.', type: 'choice', choices: ['"산이 높고 물이 깊다"', '"가자 가자 어서 가자"', '"바람이 분다"', '"꽃이 예쁘다"'], answer: 1, points: 10 },
        { q: '"견물생심"의 뜻을 쓰세요.', type: 'short', answer: '물건을 보면 욕심이 생긴다', points: 10 },
      ],
      top: [
        { q: '다음 글의 종류는? "어제 체험학습에서 도자기를 만들었다. 처음에는 어려웠지만..."', type: 'choice', choices: ['설명문', '논설문', '일기(체험문)', '동화'], answer: 2, points: 10 },
      ]
    },
    middle: {
      easy: [
        { q: '다음 중 명사가 아닌 것은?', type: 'choice', choices: ['하늘', '예쁘다', '학교', '친구'], answer: 1, points: 5 },
        { q: '소설의 3요소는?', type: 'choice', choices: ['주제, 구성, 문체', '인물, 사건, 배경', '서론, 본론, 결론', '갈등, 위기, 결말'], answer: 1, points: 5 },
        { q: '"봄이 오면 꽃이 핀다"에서 종속절을 찾으세요.', type: 'short', answer: '봄이 오면', points: 10 },
      ],
      medium: [
        { q: '다음 중 비유법의 종류가 다른 하나는?', type: 'choice', choices: ['"내 마음은 호수"', '"인생은 여행이다"', '"구름같은 머리카락"', '"꽃처럼 예쁘다"'], answer: 3, points: 10 },
        { q: '한글 맞춤법에 맞는 것은?', type: 'choice', choices: ['왠지', ', 웬지', '왠 지', '웬 지'], answer: 0, points: 5 },
      ],
      hard: [
        { q: '다음 작품의 갈래는? 윤동주 "서시"', type: 'choice', choices: ['수필', '소설', '시', '희곡'], answer: 2, points: 5 },
        { q: '논설문에서 "주장을 뒷받침하는 구체적 사례"를 무엇이라 하는가?', type: 'short', answer: '논거(근거)', points: 10 },
      ],
      top: [
        { q: '"춘향전"의 주제의식과 사회적 맥락을 서술하세요.', type: 'essay', answer: '신분 차별에 대한 저항과 사랑의 가치', points: 20 },
      ]
    },
    high: {
      easy: [
        { q: '음운 변동 중 "국물 → [궁물]"은 어떤 현상인가?', type: 'choice', choices: ['비음화', '구개음화', '된소리되기', '음운 축약'], answer: 0, points: 5 },
        { q: '수능 국어에서 비문학 지문의 독해 순서로 적절한 것은?', type: 'choice', choices: ['주제파악→구조파악→세부내용', '세부내용→주제파악→구조파악', '구조파악→세부내용→주제파악', '전부 동시에'], answer: 0, points: 10 },
      ],
      medium: [
        { q: '"현대시에서 화자의 정서와 태도"를 파악하는 핵심 요소 2가지는?', type: 'short', answer: '시어(이미지)와 어조', points: 10 },
        { q: '다음 중 형태소의 종류가 다른 것은?', type: 'choice', choices: ['"먹-"', '"-었-"', '"사람"', '"-다"'], answer: 2, points: 10 },
      ],
      hard: [
        { q: '김소월의 "진달래꽃"에 나타난 화자의 태도를 분석하세요.', type: 'essay', answer: '이별의 상황에서 체념과 수용의 자세, 역설적 사랑 표현', points: 20 },
      ],
      top: [
        { q: '현진건의 "운수 좋은 날"에서 아이러니 기법의 효과를 서술하세요.', type: 'essay', answer: '제목과 결말의 대조를 통한 비극성 극대화, 식민지 시대 하층민의 비애', points: 25 },
      ]
    }
  },
  english: {
    elementary: {
      easy: [
        { q: 'What color is the sky? The sky is _____.', type: 'short', answer: 'blue', points: 5 },
        { q: '"Apple"의 첫 글자의 발음은?', type: 'choice', choices: ['애', '에', '아', '오'], answer: 0, points: 5 },
        { q: 'How many days are there in a week?', type: 'short', answer: '7', points: 5 },
        { q: '다음 중 "큰"의 영어 단어는?', type: 'choice', choices: ['small', 'big', 'long', 'short'], answer: 1, points: 5 },
      ],
      medium: [
        { q: 'She ___ a student. (be동사를 넣으세요)', type: 'short', answer: 'is', points: 5 },
        { q: 'I have two ___. (foot의 복수형)', type: 'short', answer: 'feet', points: 10 },
        { q: '"I like pizza"를 부정문으로 바꾸세요.', type: 'short', answer: "I don't like pizza", points: 10 },
      ],
      hard: [
        { q: 'Which sentence is correct?', type: 'choice', choices: ['She don\'t like apples', 'She doesn\'t like apples', 'She not like apples', 'She isn\'t like apples'], answer: 1, points: 10 },
        { q: '"그녀는 매일 학교에 간다"를 영어로 쓰세요.', type: 'short', answer: 'She goes to school every day', points: 10 },
      ],
      top: [
        { q: 'Read and answer: "Tom woke up late. He missed the bus. He ran to school." How did Tom go to school?', type: 'short', answer: 'He ran', points: 10 },
      ]
    },
    middle: {
      easy: [
        { q: 'I ___ (go) to school yesterday.', type: 'short', answer: 'went', points: 5 },
        { q: '다음 중 과거형이 잘못된 것은?', type: 'choice', choices: ['go-went', 'eat-ate', 'run-runned', 'see-saw'], answer: 2, points: 5 },
        { q: '"more beautiful"과 같은 비교급 형태를 가지는 이유는?', type: 'choice', choices: ['2음절 이상이므로', '불규칙이므로', '부사이므로', '최상급이므로'], answer: 0, points: 10 },
      ],
      medium: [
        { q: 'If it rains tomorrow, I ___ (stay) at home.', type: 'short', answer: 'will stay', points: 10 },
        { q: '다음 문장을 수동태로 바꾸세요: "She wrote the letter."', type: 'short', answer: 'The letter was written by her', points: 10 },
        { q: '관계대명사 who/which/that 중 사물에 쓰는 것은?', type: 'short', answer: 'which', points: 5 },
      ],
      hard: [
        { q: '"Had I known, I would have helped."이 문장의 문법 구조는?', type: 'choice', choices: ['가정법 과거', '가정법 과거완료', '단순 과거', '현재완료'], answer: 1, points: 10 },
        { q: '다음 빈칸: "Not only ___ he smart, but he is also kind."', type: 'short', answer: 'is', points: 10 },
      ],
      top: [
        { q: '다음 영작: "만약 내가 새라면, 하늘을 날 텐데."', type: 'short', answer: 'If I were a bird, I would fly in the sky', points: 15 },
      ]
    },
    high: {
      easy: [
        { q: 'The book ___ I bought yesterday is interesting. (관계대명사)', type: 'short', answer: 'which/that', points: 5 },
        { q: '수능 영어 빈칸추론에서 가장 중요한 전략은?', type: 'choice', choices: ['문맥 파악', '단어 암기', '속독', '문법 분석'], answer: 0, points: 5 },
      ],
      medium: [
        { q: '"It goes without saying that..."의 의미는?', type: 'choice', choices: ['말할 것도 없이', '말하지 않고 가다', '말없이 떠나다', '할 말이 없다'], answer: 0, points: 10 },
        { q: '다음 문장의 어법상 틀린 부분을 찾으세요: "Each of the students have their own book."', type: 'short', answer: 'have → has', points: 10 },
      ],
      hard: [
        { q: '다음 글의 요지를 고르세요: "Despite technological advances, human connection remains the cornerstone of happiness..."', type: 'choice', choices: ['기술이 행복을 가져온다', '인간관계가 행복의 핵심이다', '기술 발전을 멈춰야 한다', '행복은 측정할 수 없다'], answer: 1, points: 10 },
      ],
      top: [
        { q: '다음 빈칸에 들어갈 가장 적절한 표현은? "The paradox of choice suggests that having too many options can lead to ___."', type: 'choice', choices: ['satisfaction', 'decision paralysis', 'happiness', 'productivity'], answer: 1, points: 15 },
      ]
    }
  },
  science: {
    elementary: {
      easy: [
        { q: '물이 끓는 온도는 몇 ℃인가요?', type: 'short', answer: '100', points: 5 },
        { q: '식물이 광합성을 할 때 필요한 것이 아닌 것은?', type: 'choice', choices: ['빛', '물', '이산화탄소', '소금'], answer: 3, points: 5 },
        { q: '태양계에서 지구 바로 바깥쪽 행성은?', type: 'short', answer: '화성', points: 5 },
      ],
      medium: [
        { q: '물의 세 가지 상태를 모두 쓰세요.', type: 'short', answer: '고체, 액체, 기체', points: 10 },
        { q: '전기 회로에서 전류가 흐르려면 반드시 필요한 것은?', type: 'choice', choices: ['닫힌 회로', '열린 회로', '자석', '온도'], answer: 0, points: 5 },
      ],
      hard: [
        { q: '광합성의 화학식에서 생성물 2가지는?', type: 'short', answer: '포도당(산소)', points: 10 },
        { q: '지구의 자전 방향과 공전 방향은?', type: 'choice', choices: ['둘 다 시계 방향', '둘 다 반시계 방향(서→동)', '자전은 시계, 공전은 반시계', '자전은 반시계, 공전은 시계'], answer: 1, points: 10 },
      ],
      top: [
        { q: '먹이사슬에서 생산자가 사라지면 어떤 일이 일어나는지 논리적으로 서술하세요.', type: 'essay', answer: '1차 소비자 감소 → 2차 소비자 감소 → 생태계 붕괴', points: 15 },
      ]
    },
    middle: {
      easy: [
        { q: '원소 기호 O는 무엇을 나타내는가?', type: 'short', answer: '산소', points: 5 },
        { q: '속력의 단위는?', type: 'choice', choices: ['m/s', 'kg', 'N', 'J'], answer: 0, points: 5 },
        { q: '세포의 에너지 공장이라 불리는 소기관은?', type: 'short', answer: '미토콘드리아', points: 5 },
      ],
      medium: [
        { q: '옴의 법칙 공식은? (V, I, R 사용)', type: 'short', answer: 'V=IR', points: 10 },
        { q: '광합성과 호흡의 관계를 설명한 것으로 옳은 것은?', type: 'choice', choices: ['같은 과정이다', '서로 반대 과정이다', '광합성만 일어난다', '호흡만 일어난다'], answer: 1, points: 10 },
      ],
      hard: [
        { q: '밀도 = 질량 ÷ 부피. 질량 150g, 부피 50cm³인 물체의 밀도는?', type: 'short', answer: '3g/cm³', points: 10 },
        { q: '지구 내부 구조를 바깥에서 안쪽 순서로 쓰세요.', type: 'short', answer: '지각, 맨틀, 외핵, 내핵', points: 10 },
      ],
      top: [
        { q: '뉴턴의 운동 제3법칙(작용-반작용)을 일상 예시와 함께 설명하세요.', type: 'essay', answer: '모든 작용에는 크기가 같고 방향이 반대인 반작용이 있다', points: 15 },
      ]
    },
    high: {
      easy: [
        { q: '가속도의 단위는?', type: 'choice', choices: ['m/s', 'm/s²', 'N', 'kg·m/s'], answer: 1, points: 5 },
        { q: '몰(mol)은 약 몇 개의 입자를 나타내는가?', type: 'short', answer: '6.02×10²³', points: 5 },
      ],
      medium: [
        { q: 'F = ma에서 질량 2kg 물체에 10N의 힘을 가하면 가속도는?', type: 'short', answer: '5m/s²', points: 10 },
        { q: 'DNA의 염기 쌍 결합 규칙: A-T, G-( )', type: 'short', answer: 'C', points: 5 },
      ],
      hard: [
        { q: '열역학 제1법칙을 수식으로 표현하세요.', type: 'short', answer: 'ΔU = Q - W', points: 10 },
        { q: '산화-환원 반응에서 전자를 잃는 것은?', type: 'choice', choices: ['산화', '환원', '중화', '치환'], answer: 0, points: 5 },
      ],
      top: [
        { q: '보어의 수소 원자 모형에서 전자가 n=3에서 n=1로 전이할 때 방출되는 빛의 계열은?', type: 'choice', choices: ['라이먼 계열', '발머 계열', '파셴 계열', '브라켓 계열'], answer: 0, points: 15 },
      ]
    }
  },
  social: {
    elementary: {
      easy: [
        { q: '우리나라의 수도는?', type: 'short', answer: '서울', points: 5 },
        { q: '대한민국의 국기 이름은?', type: 'short', answer: '태극기', points: 5 },
        { q: '다음 중 공공기관이 아닌 것은?', type: 'choice', choices: ['소방서', '경찰서', '편의점', '도서관'], answer: 2, points: 5 },
      ],
      medium: [
        { q: '삼권분립에서 법을 만드는 기관은?', type: 'choice', choices: ['행정부', '입법부(국회)', '사법부', '감사원'], answer: 1, points: 10 },
        { q: '경제에서 "수요"와 "공급"이 만나는 점을 무엇이라 하나요?', type: 'short', answer: '균형(점)', points: 10 },
      ],
      hard: [
        { q: '6.25 전쟁이 발발한 연도는?', type: 'short', answer: '1950', points: 5 },
        { q: '세계 인권 선언이 채택된 기구는?', type: 'short', answer: '유엔(UN)', points: 10 },
      ],
      top: [
        { q: '민주주의와 권위주의 체제의 차이를 3가지 관점에서 비교하세요.', type: 'essay', answer: '권력분립, 언론자유, 국민주권', points: 15 },
      ]
    },
    middle: {
      easy: [
        { q: '고조선을 건국한 인물은?', type: 'short', answer: '단군왕검', points: 5 },
        { q: '인권의 특성이 아닌 것은?', type: 'choice', choices: ['보편성', '천부성', '불가침성', '선택성'], answer: 3, points: 5 },
      ],
      medium: [
        { q: '조선을 건국한 인물과 연도는?', type: 'short', answer: '이성계, 1392년', points: 10 },
        { q: '시장 경제에서 "보이지 않는 손"을 주장한 경제학자는?', type: 'short', answer: '아담 스미스', points: 10 },
      ],
      hard: [
        { q: '일제강점기 3.1 운동의 의의를 서술하세요.', type: 'essay', answer: '독립의지 표명, 대한민국 임시정부 수립 계기, 비폭력 독립운동', points: 15 },
      ],
      top: [
        { q: '동학농민운동과 갑오개혁의 관계를 분석하세요.', type: 'essay', answer: '동학농민운동이 갑오개혁의 직접적 계기, 근대화와 반봉건의 관계', points: 20 },
      ]
    },
    high: {
      easy: [
        { q: '대한민국 헌법 제1조 1항의 내용은?', type: 'short', answer: '대한민국은 민주공화국이다', points: 5 },
        { q: 'GDP는 무엇의 약자인가?', type: 'short', answer: '국내총생산', points: 5 },
      ],
      medium: [
        { q: '사회계약론을 주장한 사상가 3인은?', type: 'short', answer: '홉스, 로크, 루소', points: 10 },
        { q: '인플레이션의 원인 2가지를 쓰세요.', type: 'short', answer: '수요 증가, 비용 상승', points: 10 },
      ],
      hard: [
        { q: '롤스의 정의론에서 "무지의 베일" 개념을 설명하세요.', type: 'essay', answer: '자신의 사회적 위치를 모르는 상태에서 공정한 원칙 선택', points: 15 },
      ],
      top: [
        { q: '한국의 수출주도 성장 모델의 장단점을 세계경제 흐름과 연관지어 분석하세요.', type: 'essay', answer: '급속 성장 vs 대외 의존도, 글로벌 경기 변동 취약성', points: 20 },
      ]
    }
  }
};

module.exports = { EXAM_BANK };
