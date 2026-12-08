/** Presentation-only illustrations. Project screenshots and videos are shown on detail pages. */
export function ProjectVisual({slug}: {slug: string}) {
  if (slug === 'issue-llm-eval') return <div className="visual" aria-hidden="true">
    <div className="eval-window">
      <div className="eval-head"><span>프롬프트 조합</span><span>분류</span><span>점수</span><span>추출</span></div>
      <div className="eval-row"><span>기준선 · 기법 없음</span>
        {[33.0, 29.0, 62.5].map(v => <span key={v}><i className="base" style={{width:`${v}%`}}/><small>{v.toFixed(1)}%</small></span>)}
      </div>
      {['규칙 + few-shot', '규칙 + 루브릭', '규칙 + 압축 CoT'].map(name => <div className="eval-row pending" key={name}><span>{name}</span><span><i/></span><span><i/></span><span><i/></span></div>)}
      <div className="eval-foot">113개 조합 평가 중 · 직접 검수한 정답셋 200건</div>
    </div>
  </div>;
  if (slug === 'insurance-rag') return <div className="visual" aria-hidden="true">
    <div className="rag-window">
      <div className="rag-query">Q. 사랑니 발치도 보장되나요?</div>
      <div className="rag-flow"><span>임베딩</span><span>키워드</span><b>RRF</b><b>LLM 재정렬</b></div>
      <ol className="rag-results">
        <li><em>제3조</em> 보장하지 않는 손해 …사랑니 제외…</li>
        <li><em>특약 2</em> 발치 치료비 지급 기준</li>
        <li><em>제5조</em> 보험금 지급 사유</li>
      </ol>
    </div>
  </div>;
  if (slug === 'pawn-shop') return <div className="visual" aria-hidden="true">
    <div className="ledger-window">
      <div className="ledger-title">계약 #0127 · 수납 내역</div>
      <div className="ledger-row"><span>원금</span><b>1,000,000원</b></div>
      <div className="ledger-row"><span>이자 (BigDecimal)</span><b>30,000원</b></div>
      <div className="ledger-row void"><span>수납 정정</span><b>취소 흔적 보존</b></div>
      <div className="ledger-test">✓ JUnit5 이자·납기일 정책 통과</div>
    </div>
  </div>;
  if (slug === 'nongjangs') return <div className="visual browser-visual" aria-hidden="true">
    <div className="mock-browser"><div className="mock-toolbar"><i/><i/><i/><span className="mock-address"/></div>
      <div className="mock-site-header">농장스 <em/></div><div className="mock-site-content">
      <div className="mock-site-banner"><span><strong>우리 농장의 신선함</strong><small>오늘의 농산물을 만나보세요</small></span><b/></div>
      <div className="mock-products"><div className="mock-product"><i/></div><div className="mock-product"><i/></div><div className="mock-product"><i/></div></div>
    </div></div></div>;
  if (slug === 'aurora') return <div className="visual" aria-hidden="true"><div className="phone"><div className="phone-notch"/><div className="phone-screen"><div className="phone-icon">✳</div><strong>Aurora</strong><small>새로운 대화를 시작하세요</small><b/></div></div></div>;
  if (slug === 'trust-edge') return <div className="visual" aria-hidden="true"><div className="security-window"><div className="security-url">https://example.com</div><div className="security-body"><div className="security-check">✓</div><div><strong>안전한 링크</strong><small>검사가 완료되었습니다</small></div></div><div className="security-meter"/></div></div>;
  return <div className="visual" aria-hidden="true"><div className="film-window"><div className="film-scene"/><div className="film-timeline"><i/><i/><i/><i/></div></div></div>;
}
