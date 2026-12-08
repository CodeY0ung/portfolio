export type ProjectMedia = { type: 'image' | 'video'; src: string; label: string };
/** 기술 선정과 기각: 무엇을 골랐고, 무엇을 왜 버렸는지 */
export type Decision = { topic: string; chosen: string; rejected: string; reason: string };
export type Metric = { value: string; label: string };
export type Project = {
  slug: string; title: string; short: string; category: string; role: string; tech: string[];
  overview: string; contributions: string[]; architecture: string[]; architectureNote: string;
  issueTitle: string; issue: string; issueFoot: string; image: string; media: ProjectMedia[];
  /** main: 위쪽 큰 카드, more: '그 밖의 프로젝트', archived: 목록에서 숨김(상세 주소는 유지) */
  tier?: 'main' | 'more' | 'archived';
  period?: string; repo?: string; metrics?: Metric[]; decisions?: Decision[];
};

export const projects: Project[] = [
  {
    slug: 'issue-llm-eval',
    title: '이슈 분류 LLM 평가 체계',
    short: 'VS Code 공개 이슈로 시스템 프롬프트를 감이 아닌 근거로 고르는 LLM 서비스',
    category: 'AI · 개인 프로젝트',
    period: '2026.11 ~ 진행 중',
    role: '데이터 수집·검수 · 프롬프트 설계 · 평가 체계 · FastAPI 서비스',
    repo: 'https://github.com/CodeY0ung/development_department',
    tech: ['Python', 'FastAPI', 'LLM 평가', '프롬프트 엔지니어링', 'SQLite', 'Docker'],
    metrics: [
      { value: '1,144건', label: 'VS Code 공개 이슈 수집' },
      { value: '200건', label: '직접 검수한 정답셋 (5개 분류)' },
      { value: '113개', label: '평가한 프롬프트 조합' },
      { value: '4.42건/초', label: '동시 호출 32개 근처 처리량 정체' },
    ],
    overview:
      '개발팀에 들어오는 이슈를 분류하고, 정보가 충분한지 점수를 매기고, OS·증상을 추출하는 LLM 서비스입니다. 프롬프트를 바꿀 때마다 결과가 좋아 보였지만 어떤 지시가 효과를 냈는지 설명할 수 없었기 때문에, 시스템 프롬프트를 감이 아닌 근거로 고르는 평가 체계를 먼저 만들었습니다.',
    contributions: [
      'microsoft/vscode 공개 이슈 1,144건 수집, 결함·개선 요청·성능·접근성·보안 5개 분류 200건의 정답셋 직접 검수',
      '이슈 양식에 섞인 정답 누수 문구는 지우고 버전·OS·재현 단계 같은 본문의 사실은 보존',
      '규칙 기반 시스템 프롬프트를 기법 조각으로 나눠 분류 32 · 점수 17 · 추출 64, 총 113개 조합 평가 후 상위 조합만 버전업',
      '기법 없는 기준선 측정: 분류 정확도 33.0%, 점수 완전일치 29.0%, 추출 동시 정확도 62.5%',
      '동시 호출 수별 처리량을 실측해 32개 근처에서 초당 4.42건으로 정체되는 병목 확인',
    ],
    architecture: ['이슈 수집·정제', '정답셋 검수', '프롬프트 조합 생성', 'LLM 호출 (FastAPI)', '자동 채점·비교'],
    architectureNote:
      '수집한 이슈에서 정답 누수 문구를 제거한 뒤 검증셋과 평가셋으로 나눕니다. 시스템 프롬프트를 기법 조각(few-shot, CoT, 루브릭 등)의 켜고 끄기로 조합해 같은 데이터에 돌리고, Python 채점기가 정확도·완전일치·추출 정확도를 계산해 조합끼리 비교합니다. 조합 평가 후 버전업 결과 수치는 실험이 끝나는 대로 추가합니다.',
    issueTitle: 'few-shot 예시가 만든 과적합',
    issue:
      '검증셋 문항을 few-shot 예시로 그대로 쓰자 검증 점수만 오르고 평가셋에서는 오히려 떨어졌습니다. 예시가 정답을 알려 주는 셈이었기 때문에, few-shot 예시는 검증·평가셋과 별도로 작성하는 규칙으로 고정했습니다. 이후 규칙을 바꿀 때마다 라벨링 가이드와 대조해 다른 항목이 떨어지지 않았는지 회귀 확인합니다.',
    issueFoot:
      '품질과 비용을 같은 표에 놓고 고르는 것이 AI를 현업에 넣을 때 가장 먼저 필요한 판단이라고 생각합니다.',
    decisions: [
      { topic: '평가 방식', chosen: '모든 기법을 켜고 끄는 요인 설계', rejected: '버전을 하나씩 쌓는 방식', reason: '버전 간 효과가 섞여 어떤 기법이 효과를 냈는지 분리할 수 없음' },
      { topic: '분류의 CoT', chosen: '압축한 CoT 하나만 비교', rejected: '전체 CoT', reason: '앞선 측정에서 정확도 1%p를 위해 출력 토큰을 약 6배 사용' },
      { topic: '점수 척도', chosen: '0~2점', rejected: '0~5점', reason: '단계가 많을수록 같은 이슈의 점수가 흔들리고 검수 비용이 커짐' },
      { topic: '분류 출력', chosen: '자연어 라벨 + 파싱', rejected: 'function calling', reason: '라벨 하나만 받는 작업이라 도구 강제는 비용만 늘림' },
    ],
    image: '',
    media: [],
    tier: 'main',
  },
  {
    slug: 'insurance-rag',
    title: '치아보험 약관 RAG',
    short: '약관 294쪽에서 질문 250개의 근거 조항을 찾는 검색 대회',
    category: 'AI · 하이미디어 FDE 과정 과제',
    period: '2026.11 ~ 진행 중',
    role: '파싱·청킹 · 하이브리드 검색 · 재정렬 · 채점기 구현',
    repo: 'https://github.com/CodeY0ung/insurance-policy-rag',
    tech: ['Python', 'RAG', 'Docling', 'ChromaDB', 'multilingual-e5-small', 'Qwen (양자화)'],
    metrics: [
      { value: '294쪽', label: '치아보험 약관' },
      { value: '250개', label: '대회 질문 (지표 MRR@5)' },
      { value: '11종', label: '비교한 PDF 파서' },
      { value: '6GB', label: 'VRAM에 양자화 Qwen 상주' },
    ],
    overview:
      '치아보험 약관 294쪽에서 질문 250개의 근거 조항을 찾는 검색 대회입니다(지표 MRR@5, 배포 기준점 0.5321). 점수를 올리기 전에 대회 채점 규칙을 재현한 채점기와 직접 검수한 자체 평가셋을 먼저 만들어, 대회 질문에 맞춘 하드코딩 없이 개선 근거를 확보했습니다.',
    contributions: [
      '파서 11종을 비교한 뒤 청킹하고 관·조항·특약 메타데이터 추출',
      '임베딩 검색과 키워드 검색을 함께 돌려 RRF로 순위 결합, LLM으로 재정렬',
      '대회 채점 규칙(NFKC 정규화, 글자 2-gram 겹침 0.7)을 재현한 채점기와 테스트 10개 작성',
      '재정렬 LLM을 로컬에서 돌리기 위해 Qwen 양자화 모델을 6GB GPU의 VRAM에 상주시켜 동작 확인',
    ],
    architecture: ['PDF 파싱', '청킹·메타데이터', '임베딩 + 키워드 검색', 'RRF 결합', 'LLM 재정렬'],
    architectureNote:
      '약관을 파싱해 관·조항·특약 단위로 메타데이터를 붙인 청크를 만들고, multilingual-e5-small 임베딩 검색과 키워드 검색 결과를 RRF로 합친 뒤 LLM이 상위 후보를 다시 정렬합니다. 대회 종료 후 최종 MRR@5와 단계별 비교를 추가합니다.',
    issueTitle: '약관 밖 질문을 걸러낼 수 없던 유사도',
    issue:
      '측정해 보니 약관 안 질문과 약관 밖 질문의 1위 유사도가 0.86~0.89와 0.83으로 거의 같았습니다. 유사도 기준값으로 걸러내는 방식은 맞지 않아 상위 k개를 가져오는 방식으로 바꿨습니다. 또 "사랑니 제외" 한 문장이 두 청크로 갈려 검색되지 않는 분할 실패를 찾아 청킹 기준에 반영했습니다.',
    issueFoot:
      '모델을 API로 부르기만 할 때는 보이지 않던 메모리 한계와 양자화의 의미를, 6GB VRAM에 직접 올려 보며 이해했습니다.',
    decisions: [
      { topic: '검색 기준', chosen: '상위 k개', rejected: '유사도 threshold', reason: '점수 차이가 작고 임베딩 모델마다 유사도 분포가 달라 고정 기준값이 맞지 않음' },
      { topic: '순위 결합', chosen: 'RRF', rejected: '점수 가중합', reason: '임베딩 점수와 키워드 점수의 척도가 달라 순위만으로 합치는 편이 안정적' },
      { topic: '재정렬 모델', chosen: '로컬 양자화 Qwen', rejected: '외부 API만 쓰는 방식 (보류)', reason: '약관과 질문을 외부로 보내지 않고 비용 없이 돌리기 위해 6GB VRAM에 맞는 양자화 모델 선택' },
      { topic: '임베딩 모델', chosen: 'multilingual-e5-small', rejected: '—', reason: '한국어를 지원하고 CPU에서 외부 전송 없이 동작' },
    ],
    image: '',
    media: [],
    tier: 'main',
  },
  {
    slug: "nongjangs",
    title: "농장스 주문 시스템",
    short: "매주 상품 구성이 바뀌는 농산물 주문·관리 웹서비스",
    category: "실무 프로젝트",
    role: "단독 웹 개발 · DB 설계 · 배포 및 운영",
  
    tech: [
      "Java",
      "Spring Boot",
      "Thymeleaf",
      "Spring Data JPA",
      "MySQL",
      "AWS EC2"
    ],
  
    overview:
      "소규모 농가의 농산물을 판매하기 위한 주문 및 관리자 웹서비스입니다. 매주 판매 상품이 변경되는 운영 환경에 맞춰 주문 접수, 상품 관리, 주문 내역 조회 등의 기능을 구현했습니다. 데이터베이스 설계부터 서버 개발, 화면 구현, 배포 및 유지보수까지 담당했습니다.",
  
    contributions: [
      "Thymeleaf 기반 주문 및 관리자 화면 구현",
      "Spring Boot 기반 주문·상품·회원 관리 기능 개발",
      "MySQL 기반 ERD 설계 및 데이터베이스 구축",
      "Spring Data JPA를 활용한 엔티티 및 연관관계 설계",
      "AWS EC2 배포 및 서비스 운영·유지보수"
    ],
  
    architecture: [
      "Thymeleaf",
      "Spring MVC",
      "Service / JPA",
      "MySQL"
    ],
  
    architectureNote:
      "Spring Boot와 Thymeleaf를 활용한 서버 사이드 렌더링(SSR) 구조입니다. Controller에서 요청을 처리하고 Service 계층에서 비즈니스 로직을 수행하며, Spring Data JPA를 통해 MySQL에 데이터를 저장합니다. 애플리케이션은 AWS EC2에 배포하여 운영했습니다.",
  
    issueTitle:
      "EC2 서버 자원 문제 및 주간 상품 변경 대응",
  
    issue:
      "① EC2 서버 운영 중 CPU 사용률이 100%에 도달하고 서비스 접근에 문제가 발생했습니다. 서버 자원 상태를 점검하고 EC2 직렬 콘솔 및 스왑 메모리 설정을 활용해 복구를 시도했습니다. 다만 CPU 사용률 상승의 직접적인 원인은 별도 분석이 필요합니다.\n\n② 매주 판매 상품 구성이 변경되는 환경에서 과거 주문 내역을 유지해야 했습니다. 현재 판매 상품과 주문 당시 상품 정보를 분리하고, OrderedItem에 상품명·가격·수량을 별도로 저장했습니다. 이를 통해 판매 상품 목록이 변경되어도 기존 주문 정보를 보존하도록 설계했습니다.",
  
    issueFoot:
      "개선점: 상품 정보를 삭제하는 대신 판매 상태 및 판매 기간을 관리했다면 과거 상품 정보의 재사용과 운영 이력 관리가 더 용이했을 것입니다. 또한 EC2 장애는 메모리 부족, CPU 사용 프로세스, 로그 등을 구분해 원인을 진단할 필요가 있습니다.",
  
    image: "/images/projects/nongjangs/thumbnail.png",
  
    media: [
      {
        type: "image",
        src: "/images/projects/nongjangs/screenshot1.png",
        label: "로그인 화면"
      },
      {
        type: "image",
        src: "/images/projects/nongjangs/screenshot2.png",
        label: "주문 화면"
      },
      {
        type: "image",
        src: "/images/projects/nongjangs/screenshot3.png",
        label: "관리자 화면"
      }
    ],
    tier: 'main',
    period: '2024.05 ~ 2024.10',
    decisions: [
      { topic: '주문 데이터', chosen: '주문 시점의 상품 정보를 주문에 따로 저장', rejected: '상품 테이블만 참조', reason: '상품 정보가 바뀌어도 과거 주문은 당시 정보로 남아야 함' },
      { topic: '장애 복구', chosen: '스왑 설정으로 메모리 부족 해소', rejected: '상위 인스턴스로 바로 변경 (보류)', reason: '초기 서비스 규모에서 비용을 늘리지 않고 복구' },
    ],
  },

  {
    slug: 'pawn-shop',
    title: '전당포 관리 프로그램',
    short: '실제 고객이 생겨 배포를 준비 중인 설치형 업무 프로그램',
    category: '개인 프로젝트',
    period: '2026 ~ 배포 준비 중',
    role: '업무 규칙 정의 · 도메인 설계 · REST API · 테스트',
    repo: 'https://github.com/CodeY0ung/pawn_shop',
    tech: ['Spring Boot', 'Spring Data JPA', 'SQLite', 'JUnit5', 'Flutter Desktop'],
    overview:
      'Spring Boot REST API 설계와 TDD를 연습하려고 시작한 백엔드 프로젝트입니다. 실제로 쓰고 싶다는 고객이 생겨 배포를 준비하고 있으며, 고객의 요구사항 정의서가 확정되면 바이브 코딩으로 전환해 빠르게 완성하고 실제 서비스로 배포할 계획입니다.',
    contributions: [
      '업무 규칙 10개와 엔티티 12개를 코드보다 먼저 확정',
      '이자 계산·납기일 정책을 JUnit5 테스트로 검증',
      'Flutter Desktop + 로컬 Spring Boot API + SQLite 설치형 구조 설계',
    ],
    architecture: ['Flutter Desktop', '로컬 Spring Boot API', 'SQLite'],
    architectureNote:
      '전당포 PC 한 대에 설치해 쓰는 구조입니다. 화면은 Flutter Desktop, 업무 로직은 로컬에서 도는 Spring Boot API, 데이터는 SQLite 파일에 저장합니다.',
    issueTitle: '돈과 이력을 다루는 업무 규칙',
    issue:
      '이자·수납 금액은 1원의 오차도 허용되지 않고, 누가 언제 무엇을 바꿨는지 나중에 확인할 수 있어야 했습니다. 그래서 금액은 BigDecimal로 다루고, 수납·계약 변경은 지우지 않고 취소·정정 흔적으로 남기도록 설계했습니다.',
    issueFoot: '고객의 요구사항 정의서가 확정되면 같은 테스트를 회귀 기준으로 삼아 기능을 확장할 계획입니다.',
    decisions: [
      { topic: '금액 타입', chosen: 'BigDecimal', rejected: 'double', reason: '이자·수납 금액에 부동소수점 오차가 생기면 안 됨' },
      { topic: '입금 자동 매칭', chosen: '후보 판정과 확정을 분리', rejected: '금액만 같으면 자동 확정', reason: '같은 금액의 다른 입금이 잘못 연결될 수 있음' },
      { topic: '변경 이력', chosen: '취소·정정 흔적 보존', rejected: '물리 삭제', reason: '나중에 누가 무엇을 바꿨는지 확인할 수 있어야 함' },
      { topic: '연관관계', chosen: 'JPA @ManyToOne 단방향 기본', rejected: '처음부터 양방향', reason: '실제 조회 요구가 생길 때만 양방향 추가' },
    ],
    image: '',
    media: [],
    tier: 'main',
  },

  {
    slug: "trust-edge",
    title: "Trust Edge",
    short: "악성 URL 및 스미싱 위험 탐지 모바일 앱",
    category: "팀 프로젝트",
    role: "백엔드 개발 · UX 기획 · 기술 선정",
  
    tech: [
      "Flutter",
      "Dart",
      "Python",
      "FastAPI",
      "YARA"
    ],
  
    overview:
      "스미싱 및 악성 URL로부터 사용자를 보호하기 위한 모바일 보안 서비스입니다. 사용자가 URL에 접근하기 전에 위험 요소를 분석하고, 검사 결과에 따라 안전 여부와 경고 정보를 제공하도록 설계했습니다.",
  
    contributions: [
      "YARA Rule 기반 보조 탐지 및 FastAPI 백엔드 구현",
      "Python 기반 URL 정적 분석과 위험도 평가 로직 구성",
      "모바일 사용자 관점의 URL 검사 및 경고 UX 기획",
      "Flutter와 FastAPI를 연결하는 서비스 구조 설계"
    ],
  
    architecture: [
      "Flutter",
      "FastAPI",
      "Python / YARA",
      "위험도 평가"
    ],
  
    architectureNote:
      "Flutter 앱에서 URL 검사 요청을 전달하면 FastAPI 서버가 검사를 수행하는 구조입니다. Python으로 URL 구조, 도메인, 파일 확장자, 스크립트 패턴 등을 분석하고 YARA Rule을 활용해 추가 악성 패턴을 탐지합니다. 탐지 항목별 가중치를 합산하여 위험도를 분류하며, 심층 분석을 위한 외부 Hybrid Analysis API 연동 코드도 포함되어 있습니다.",
  
    issueTitle:
      "Dart 기반 보안 탐지 구현의 한계",
  
    issue:
      "초기에는 Flutter와 Dart만으로 URL 탐지 기능을 구현하려 했으나, 다양한 악성 패턴 분석과 탐지 규칙을 관리하는 데 어려움이 있었습니다. 이를 해결하기 위해 검사 로직을 Python 기반 FastAPI 서버로 분리했습니다. Python으로 URL 정적 분석을 수행하고, yara-python을 활용해 별도의 YARA 규칙 파일을 로딩하여 추가 위험 패턴을 검사하도록 구성했습니다. 이를 통해 모바일 UI와 보안 분석 로직의 역할을 분리했습니다.",
  
    issueFoot:
      "향후 개선: 현재의 규칙 기반 탐지는 새로운 공격 패턴에 대응하려면 규칙을 지속적으로 관리해야 합니다. 추후 AI 기반 URL 분류 모델을 추가하고 기존 규칙 기반 검사와 결합하여 탐지 정확도를 개선할 계획입니다.",
  
    image: "/images/projects/trust-edge/thumbnail.jpg",
  
    media: [
      {
        type: "video",
        src: "/videos/projects/trust-edge/trust-edge-1.mp4",
        label: "안전 URL 처리"
      },
      {
        type: "video",
        src: "/videos/projects/trust-edge/trust-edge-2.mp4",
        label: "위험 URL 차단"
      },
      {
        type: "video",
        src: "/videos/projects/trust-edge/trust-edge-4.mp4",
        label: "미등록 URL 검사"
      },
      {
        type: "video",
        src: "/videos/projects/trust-edge/trust-edge-5.mp4",
        label: "실행 파일 URL 검사"
      }
    ],
    tier: 'more',
  },

  {
    slug: "fight-cam",
    title: "Fight Cam",
    short: "MMA 스파링 영상을 위한 AI·수동 트래킹 편집 앱",
    category: "개인 프로젝트",
    role: "기술 스택 선정 · UI/UX 설계 · 트래킹 방식 설계",
  
    tech: [
      "Flutter",
      "Dart",
      "Google ML Kit",
      "FFmpeg"
    ],
  
    overview:
      "MMA 스파링 영상에서 원하는 선수를 따라가도록 화면의 위치와 확대 비율을 조절하는 모바일 편집 앱입니다. Google ML Kit을 이용한 자동 추적과 가상 조이스틱을 이용한 수동 팬·줌 편집을 결합했습니다.",
  
    contributions: [
      "Flutter, Google ML Kit, FFmpeg 기반 기술 스택 선정",
      "모바일 편집 화면과 가상 조이스틱 팬·줌 UI/UX 설계",
      "자동 추적 한계 분석 및 수동 편집을 통한 보정 흐름 설계",
      "추적 대상 지정, 궤적 생성, 카메라 이동 및 영상 출력 흐름 구현"
    ],
  
    architecture: [
      "Flutter 편집 UI",
      "ML Kit Object Detection",
      "추적 좌표 보정",
      "FFmpeg 영상 출력"
    ],
  
    architectureNote:
      "FFmpeg로 영상 프레임을 추출하고 ML Kit Object Detection의 trackingId와 거리 기반 매칭으로 대상을 추적합니다. Alpha-Beta-Gamma Filter로 위치를 예측하고 Catmull-Rom 보간으로 15fps 추적 결과를 30fps 경로로 변환합니다. 수동 편집에서는 프레임별 팬·줌 입력을 기록하고 Moving Average로 카메라 이동 경로를 평활화합니다.",
  
    issueTitle:
      "다중 인물 환경에서 트래킹 대상이 바뀌는 문제",
  
    issue:
      "ML Kit Pose Detection 기반 접근은 두 선수가 교차하거나 가려질 때 특정 선수를 일관되게 추적하기 어려웠습니다. 여러 추적 방식을 검토한 뒤 Object Detection의 trackingId 고정, 최근 위치와의 거리 기반 재탐색, 위치 예측을 조합했습니다. 그래도 대상이 바뀌거나 사라질 수 있어 사용자가 영상의 팬·줌 경로를 직접 보정할 수 있는 수동 편집 기능을 제공했습니다.",
  
    issueFoot:
      "향후 ByteTrack, BoT-SORT 및 Person Re-ID를 연구하여 선수 교차·가림 상황에서도 동일 인물을 유지하는 자동 트래킹 정확도를 높일 계획입니다. 현재 추적 성공률은 별도로 검증하지 않았습니다.",
  
    image: "/images/projects/fight-cam/thumbnail.jpg",
  
    media: [
      {
        type: "video",
        src: "/videos/projects/fight-cam/fight-cam.mp4",
        label: "수동 트래킹 시연"
      }
    ],
    tier: 'more',
  },

  {
    "slug": "aurora",
    "title": "Aurora",
    "short": "무작위 유저와 음성 대화를 연결하는 모바일 앱",
    "category": "개인 프로젝트",
    "role": "모바일 앱 MVP 개발",
    "tech": [
      "Flutter",
      "Spring Boot",
      "MySQL"
    ],
    "overview": "상대 조건을 선택하고 통화 대기, 통화, 후기, 재통화로 이어지는 사용자 경험을 설계한 앱입니다. 서비스의 전체 모바일 화면 흐름을 구현했습니다.",
    "contributions": [
      "조건·모드 선택 화면 및 통화 대기 UI",
      "통화 화면, 후기 및 재통화 사용자 흐름",
      "서비스 화면 구성 및 상태 전환 프로토타이핑"
    ],
    "architecture": [
      "Flutter",
      "Spring Boot",
      "MySQL"
    ],
    "architectureNote": "수정 예정.",
    "issueTitle": "기술적 문제 해결 기록",
    "issue": "실시간 통화 상태 관리나 네트워크 예외 처리의 실제 구현 내용을 확인한 뒤 기록할 예정입니다.",
    "issueFoot": "수정 예정.",
    "image": "/images/projects/aurora/thumbnail.jpg",
    "media": [
      {
        "type": "image",
        "src": "/images/projects/aurora/screenshot2.jpg",
        "label": "홈"
      },
      {
        "type": "image",
        "src": "/images/projects/aurora/screenshot6.jpg",
        "label": "통화 대기"
      },
      {
        "type": "image",
        "src": "/images/projects/aurora/screenshot8.jpg",
        "label": "통화 화면"
      },
      {
        "type": "image",
        "src": "/images/projects/aurora/screenshot11.jpg",
        "label": "후기 화면"
      },
      {
        "type": "image",
        "src": "/images/projects/aurora/screenshot16.jpg",
        "label": "마이페이지"
      }
    ],
    "tier": 'more',
  },
];

export function findProject(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug);
}

export const mainProjects = projects.filter(p => (p.tier ?? 'main') === 'main');
export const moreProjects = projects.filter(p => p.tier === 'more');

/** 카드·상세 배경색 클래스 */
export function visualTone(slug: string): string {
  return ({ 'issue-llm-eval': 'eval', 'insurance-rag': 'rag', 'pawn-shop': 'ledger', 'trust-edge': 'trust', 'fight-cam': 'fight', aurora: 'aurora' } as Record<string, string>)[slug] ?? '';
}
