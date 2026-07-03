import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AboutUs from './components/AboutUs';
import CoreResearch from './components/CoreResearch';
import Achievements from './components/Achievements';
import Communication from './components/Communication';
import Board from './components/Board';
import Footer from './components/Footer';
import NppStatusMap from './components/NppStatusMap';
import MemberAuthGate from './components/MemberAuthGate';
import { Shield, Sparkles, ChevronRight, Activity, Cpu, CheckCircle, Search, HelpCircle, X, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [searchTicket, setSearchTicket] = useState('');
  const [foundInquiry, setFoundInquiry] = useState<any>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isVerified, setIsVerified] = useState<boolean>(false);
  const [checkingAuth, setCheckingAuth] = useState<boolean>(true);

  // Check initial verification status
  useEffect(() => {
    const verifiedUser = localStorage.getItem('khnp_verified_member');
    if (verifiedUser) {
      setIsVerified(true);
    }
    setCheckingAuth(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('khnp_verified_member');
    setIsVerified(false);
    // Safe state refresh
    window.location.reload();
  };


  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'research', 'achievements', 'communication', 'board'];
      const scrollPosition = window.scrollY + 250;

      // Check if at the top
      if (window.scrollY < 200) {
        setActiveSection('hero');
        return;
      }

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('hero');
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  // Search Ticket ID from LocalStorage
  const handleSearchTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTicket.trim()) return;

    const currentInquiries = JSON.parse(localStorage.getItem('khnp_inquiries') || '[]');
    const match = currentInquiries.find((inq: any) => inq.ticketId.toLowerCase() === searchTicket.trim().toLowerCase());
    
    setFoundInquiry(match || null);
    setHasSearched(true);
  };

  const handleSelectTicketFromMap = (ticketId: string) => {
    setSearchTicket(ticketId);
    
    const currentInquiries = JSON.parse(localStorage.getItem('khnp_inquiries') || '[]');
    const match = currentInquiries.find((inq: any) => inq.ticketId.toLowerCase() === ticketId.trim().toLowerCase());
    
    setFoundInquiry(match || null);
    setHasSearched(true);
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white font-sans">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
          <p className="text-xs text-slate-400 font-bold">인프라 보안 인증 시스템을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (!isVerified) {
    return <MemberAuthGate onVerified={() => setIsVerified(true)} />;
  }

  return (
    <div className="font-sans antialiased text-slate-900 bg-slate-950">
      
      {/* Sticky GNB Header */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      {/* Hero Interactive Banner Section */}
      <section
        id="hero-banner"
        className="group relative pt-32 pb-24 md:pt-44 md:pb-36 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden"
      >
        {/* Glow Particles Decoration */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        {/* Abstract Tech Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Slogan / Core Info (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 px-3.5 py-1.5 rounded-full text-xs font-bold animate-pulse mx-auto lg:mx-0">
                <Shield className="h-4 w-4" />
                <span>무탄소 청정에너지의 미래 & 원전 계속운전</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                원전 안전과 계속운전의 초석<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400">
                  <a
                    href="https://www.khnp.co.kr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline cursor-pointer"
                    style={{ color: 'inherit' }}
                  >
                    한수원
                  </a>{" "}
                  계속운전연구소
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal transition-transform duration-500 ease-out transform origin-center lg:origin-left group-hover:scale-[1.02]">
                최고 권위의 안전성 정밀 진단, 경년 열화 규명, 완벽한 사고관리계획 수립, 그리고 인공지능 기반 분석 혁신을 통해 대한민국 원자력 발전의 한계 수명을 공학적으로 검증하고 완벽한 인허가를 보증합니다.
              </p>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => handleNavigate('about')}
                  className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-500/25 cursor-pointer"
                >
                  <span>연구소 비전 & 연혁 보기</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleNavigate('communication')}
                  className="flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-100 font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-all border border-slate-700 cursor-pointer"
                >
                  <span>기술 협력 의뢰하기</span>
                </button>
              </div>

              {/* Stats Highlights */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800 max-w-lg mx-auto lg:mx-0">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-blue-400 font-display">10기+</div>
                  <div className="text-[10px] text-slate-500 font-bold mt-1">대상 원전 심사지원</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 font-display">100%</div>
                  <div className="text-[10px] text-slate-500 font-bold mt-1">인허가 서류 통과율</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-indigo-400 font-display">99.5%</div>
                  <div className="text-[10px] text-slate-500 font-bold mt-1">AI 정합성 교정률</div>
                </div>
              </div>
            </div>

            {/* Right Widget Panel (5 cols) - Q&A Submission Tracker */}
            <div className="lg:col-span-5 bg-slate-900/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative">
              <div className="absolute top-4 right-4 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
                LIVE PORTAL
              </div>
              
              <div className="space-y-4">
                {/* 실시간 인맵 관제 시스템 (Korea NPP Status Map) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-widest flex items-center gap-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                      </span>
                      <span>전국 원전 실시간 기술심사 관제망 (In-Map)</span>
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono">LIVE TRACKING ACTIVE</span>
                  </div>
                  <NppStatusMap onSelectTicket={handleSelectTicketFromMap} />
                </div>

                <div className="flex items-center space-x-2 pt-4 border-t border-slate-800">
                  <Activity className="h-5 w-5 text-blue-500" />
                  <h3 className="text-base font-bold text-white">기술문의 처리현황 실시간 조회</h3>
                </div>
                
                <p className="text-xs text-slate-400 leading-relaxed">
                  지도상의 원전 노드를 선택해 진행 중인 의뢰 건을 상세 관제 보드로 즉시 로드하거나, 소통과 협력 섹션에서 제출하신 티켓 번호를 직접 입력하여 조회할 수 있습니다.
                </p>

                <form onSubmit={handleSearchTicketSubmit} className="space-y-3 pt-2">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="티켓 ID를 입력하세요 (예: KHNP-CRI-123456)"
                      value={searchTicket}
                      onChange={(e) => setSearchTicket(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-3 pl-10 pr-4 text-xs font-mono placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                    />
                    <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-600" />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/20 cursor-pointer"
                  >
                    문의 상태 조회
                  </button>
                </form>

                {/* Search result display block */}
                {hasSearched && (
                  <div className="mt-4 p-4 rounded-xl border animate-fadeIn text-xs bg-slate-950/60 border-slate-800 text-slate-300">
                    {foundInquiry ? (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                          <span className="font-bold text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>문의 내역 발견</span>
                          </span>
                          <span className="font-mono text-[10px] text-slate-500">{foundInquiry.ticketId}</span>
                        </div>
                        <div className="space-y-1">
                          <p><strong className="text-white">의뢰인:</strong> {foundInquiry.name} ({foundInquiry.affiliation})</p>
                          <p><strong className="text-white">제목:</strong> {foundInquiry.title}</p>
                          <p className="flex justify-between text-[10px] text-slate-400 pt-1">
                            <span>처리 현황: <strong className="text-blue-400">기술 심의 위원 배정 완료</strong></span>
                            <span>평균 완료까지 24H</span>
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-2 text-rose-400">
                        <p className="font-bold">입력하신 티켓 번호를 찾을 수 없습니다.</p>
                        <p className="text-[10px] text-slate-500 mt-1">번호 형식을 다시 확인해 주시거나 아래 소통 섹션에서 새로 제출하세요.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Little tip line */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 text-[10px] text-slate-500 flex justify-between items-center">
                <span>자체 암호화 솔루션 탑재</span>
                <span className="text-blue-500 font-bold hover:underline cursor-pointer" onClick={() => handleNavigate('communication')}>
                  기술문의 새로 작성 →
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content Sections wrapper with light background for perfect readability */}
      <main className="bg-white">
        {/* 1. 연구소 소개 (About Us) Section */}
        <AboutUs />

        {/* 2. 주요 연구 분야 (Core Research) Section */}
        <CoreResearch />

        {/* 3. 연구 성과 및 프로젝트 (Achievements & Projects) Section */}
        <Achievements />

        {/* 4. 소통과 협력 (Network & Communication) Section */}
        <Communication />

        {/* 5. 통합 기술 게시판 (Notice Board) Section */}
        <Board />
      </main>

      {/* Institutional Footer */}
      <Footer />

    </div>
  );
}
