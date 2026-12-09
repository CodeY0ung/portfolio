import type { Metadata } from 'next';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';
import './globals.css';


export const metadata: Metadata = {
  title: {default:'이우영 — AI 서비스·FDE 개발자',template:'%s'},
  description:'직접 검수한 데이터로 LLM을 검증하고, 고객의 업무를 서비스로 옮기는 이우영의 포트폴리오. LLM 평가, RAG, 온프레미스 LLM, 백엔드 실서비스 운영.',
};
const themeInit = `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t!=='dark'&&t!=='light')t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t);document.querySelector('meta[name="theme-color"]').setAttribute('content',t==='dark'?'#101113':'#fbfbfa');}catch(e){}})();`;

export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
  return <html lang="ko" suppressHydrationWarning><head><meta name="theme-color" content="#fbfbfa"/><script dangerouslySetInnerHTML={{__html:themeInit}}/></head>
    <body><a className="skip-link" href="#main">본문으로 이동</a>
      <header className="site-header"><div className="nav-wrap"><Link className="brand" href="/" aria-label="이우영 홈">Wooyoung<span>.</span></Link>
        <nav aria-label="주요 메뉴"><Link href="/#strengths">역량</Link><Link href="/#projects">프로젝트</Link><Link href="/#learning">과정</Link><Link href="/#knowledge">학습 기록</Link>
          <a className="nav-github" target="_blank" rel="noopener noreferrer" href="https://github.com/CodeY0ung">GitHub <span aria-hidden="true">↗</span></a>
          <ThemeToggle/>
        </nav></div></header>
      <main id="main">{children}</main>
      <footer className="site-footer"><div className="shell"><span>© 2026 Wooyoung Lee</span><a href="https://github.com/CodeY0ung" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></footer>
    </body></html>;
}
