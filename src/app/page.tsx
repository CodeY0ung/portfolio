import { ProjectCard } from '@/components/ProjectCard';
import { mainProjects, moreProjects } from '@/lib/projects';
import { KnowledgeSection } from '@/components/KnowledgeSection';

const strengths = [
  {
    no: '01',
    title: '근거로 고도화하는 LLM',
    body: '검증셋과 평가셋을 직접 검수해 만들고, 그 결과를 근거로 규칙 기반 시스템 프롬프트를 단계적으로 고도화합니다.',
    proof: 'VS Code 이슈 200건 정답셋 · 프롬프트 113개 조합 평가',
  },
  {
    no: '02',
    title: 'API 너머의 구조 이해',
    body: 'LLM을 호출로만 쓰지 않습니다. 양자화 모델을 6GB 로컬 GPU에 올려 추론하고, LoRA 학습까지 직접 실행했습니다.',
    proof: '치아보험 약관 RAG · 하이브리드 검색 + RRF + 로컬 Qwen 재정렬',
  },
  {
    no: '03',
    title: '고객 업무를 서비스로',
    body: '요구사항 분석부터 AWS EC2 운영까지 혼자 맡아, 고객의 말을 데이터 구조로 옮기고 운영까지 책임졌습니다.',
    proof: '스타트업 농장스 6개월 단독 개발 · 전당포 프로그램 배포 준비',
  },
];

const courses: { period: string; title: string; status?: string; items: string[] }[] = [
  {
    period: '2026.11 ~ 2027.01',
    title: '하이미디어 강남 AI 기술 심화과정 (주니어 FDE)',
    status: '수강 중',
    items: [
      'LLM 활용: system·user 프롬프트 분리, few-shot, prompt chaining, CoT, 루브릭, 구조화 출력과 function calling',
      '컨텍스트 엔지니어링: 컨텍스트 선별과 배치, 상태 관리, prefix cache를 고려한 프롬프트 배치',
      'LLM 평가: 정답 평가셋과 지표 선택, Python 자동 채점',
      'RAG: 파싱·청킹·임베딩 검색, 치아보험 약관 검색 대회',
      '파인튜닝·임베딩: LoRA 학습, 모델별 코사인 유사도 분포, threshold와 top-k 비교',
      'AI 에이전트: LangChain 에이전트, MCP 서버 개발',
    ],
  },
  {
    period: '2026',
    title: '부산은행 선도 개발자 양성과정',
    items: ['Java, Spring Boot, Oracle DB, JSP, CS 기본기'],
  },
  {
    period: '2019.03 ~ 2026.02',
    title: '동아대학교 컴퓨터공학 졸업',
    items: ['기계공학에서 전과'],
  },
];

const stack = [
  'LLM 평가',
  '프롬프트 엔지니어링',
  '컨텍스트 엔지니어링',
  'RAG',
  'LangChain · MCP',
  '양자화 · LoRA',
  'Python · FastAPI',
  'Java · Spring Boot',
  'AWS EC2 · Docker',
];

export default async function Home() {
  const [featured, ...rest] = mainProjects;
  return (
    <div className="shell">
      {/* 소개 */}
      <section className="hero" id="about">
        <p className="hero-meta">
          이우영 &nbsp;/&nbsp; AI SERVICE · FORWARD DEPLOYED ENGINEER
        </p>

        <h1 className="hero-title">
          직접 검수한 데이터로
          <br />
          <span className="secondary">LLM을 검증하는 개발자.</span>
        </h1>

        <p className="hero-desc">
          고객의 업무와 데이터 흐름을 먼저 이해하고,
          <br className="desktop-break" />
          직접 만든 평가셋으로 숫자를 확인한 뒤 서비스로 옮깁니다.
          <br />
          백엔드 실서비스 운영 경험을 발판으로
          <br className="desktop-break" />
          RAG·LLM 평가·온프레미스 LLM을 깊게 파고 있습니다.
        </p>

        <div className="about-stack" style={{ marginBottom: 32 }}>
          {stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="hero-actions">
          <a href="#projects" className="button-primary">
            프로젝트 보기 <span aria-hidden="true">↗</span>
          </a>

          <a
            className="link-muted"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/CodeY0ung"
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {/* 핵심 역량 */}
      <section className="strengths" id="strengths">
        <div className="section-header">
          <h2>핵심 역량</h2>
          <span className="section-count">WHAT I DO</span>
        </div>
        <div className="strength-grid">
          {strengths.map((s) => (
            <article className="strength-card" key={s.no}>
              <span className="strength-no">{s.no}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <small>{s.proof}</small>
            </article>
          ))}
        </div>
      </section>

      {/* 프로젝트 */}
      <section className="projects" id="projects">
        <div className="section-header">
          <h2>프로젝트</h2>
          <span className="section-count">
            0{mainProjects.length} PROJECTS
          </span>
        </div>

        <ProjectCard project={featured} featured />

        <div className="case-grid">
          {rest.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
        </div>

        {moreProjects.length > 0 && (
          <>
            <h3 className="more-heading">그 밖의 프로젝트</h3>
            <div className="case-grid case-grid-more">
              {moreProjects.map((project) => (
                <ProjectCard project={project} key={project.slug} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* 배운 과정 */}
      <section className="learning" id="learning">
        <div className="section-header">
          <h2>배운 과정</h2>
          <span className="section-count">EDUCATION</span>
        </div>
        <ol className="timeline">
          {courses.map((c) => (
            <li key={c.title}>
              <span className="timeline-period">{c.period}</span>
              <div>
                <h3>
                  {c.title}
                  {c.status && <em>{c.status}</em>}
                </h3>
                <ul>
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <p className="learning-note">
          이전 프로젝트에서 만든 평가 방식을 과정 실습에 다시 적용하며, 배운 내용을 실제 데이터로 확인하고 있습니다.
        </p>
      </section>

      {/* 기술 기록 */}
      <KnowledgeSection />
    </div>
  );
}
