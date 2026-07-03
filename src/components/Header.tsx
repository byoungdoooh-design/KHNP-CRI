import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, Award, Sparkles, PhoneCall } from 'lucide-react';
import BgmPlayer from './BgmPlayer';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onNavigate: (sectionId: string) => void;
  onLogout?: () => void;
}

export default function Header({ activeSection, setActiveSection, onNavigate, onLogout }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userName, setUserName] = useState<string>('');

  useEffect(() => {
    const verifiedUser = localStorage.getItem('khnp_verified_member');
    if (verifiedUser) {
      try {
        const parsed = JSON.parse(verifiedUser);
        if (parsed && parsed.name) {
          setUserName(parsed.name);
        }
      } catch (e) {}
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'about', label: '연구소 소개', enLabel: 'About Us' },
    { id: 'research', label: '주요 연구 분야', enLabel: 'Core Research' },
    { id: 'achievements', label: '연구 성과 및 프로젝트', enLabel: 'Achievements' },
    { id: 'communication', label: '소통과 협력', enLabel: 'Network' },
    { id: 'board', label: '게시판', enLabel: 'Board' },
  ];

  const handleItemClick = (id: string) => {
    setActiveSection(id);
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header
      id="gnb-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-900/95 backdrop-blur-md text-white shadow-lg py-3 border-b border-blue-900/40'
          : 'bg-gradient-to-b from-slate-950/80 to-transparent text-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand Area */}
          <div
            id="brand-logo"
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleItemClick('hero')}
          >
            <div className="p-2.5 bg-blue-600 rounded-lg group-hover:bg-blue-500 transition-colors flex items-center justify-center shadow-md shadow-blue-500/20">
              <Shield className="h-6 w-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-xs font-bold tracking-wider text-blue-400">KHNP</span>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.2 rounded font-mono">CRI</span>
              </div>
              <h1 className="text-sm sm:text-base font-extrabold tracking-tight text-white leading-none">
                한국수력원자력 <span className="text-blue-400">계속운전연구소</span>
              </h1>
              <p className="text-[9px] text-slate-400 font-mono tracking-widest hidden sm:block">
                CONTINUING OPERATION RESEARCH INSTITUTE
              </p>
            </div>
          </div>

          {/* Desktop GNB */}
          <nav id="desktop-menu" className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`btn-nav-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 relative group text-left`}
              >
                <div className="flex flex-col">
                  <span className={`${activeSection === item.id ? 'text-blue-400' : 'text-slate-300 group-hover:text-white'}`}>
                    {item.label}
                  </span>
                  <span className="text-[9px] text-slate-500 group-hover:text-slate-400 font-mono uppercase tracking-wider">
                    {item.enLabel}
                  </span>
                </div>
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-blue-500 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop BGM Player & CTA */}
          <div className="hidden md:flex items-center space-x-3">
            <BgmPlayer />
            {userName && (
              <span className="text-xs bg-slate-800 text-blue-400 border border-slate-700 px-2.5 py-1.5 rounded-lg font-bold">
                {userName}님
              </span>
            )}
            {onLogout && (
              <button
                onClick={onLogout}
                className="text-xs bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-rose-400 border border-slate-800 hover:border-rose-950 px-2.5 py-1.5 rounded-lg transition-colors font-bold cursor-pointer"
                title="보안 접속 해제 (로그아웃)"
              >
                접속 해제
              </button>
            )}
            <div className="hidden lg:block">
              <a
                href="#communication"
                onClick={(e) => {
                  e.preventDefault();
                  handleItemClick('communication');
                }}
                id="header-cta"
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all shadow-md shadow-blue-500/20 hover:shadow-blue-500/30 whitespace-nowrap"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>기술 협력 문의</span>
              </a>
            </div>
          </div>

          {/* Mobile Player & Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <BgmPlayer />
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-toggle"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div id="mobile-menu-panel" className="md:hidden bg-slate-950 border-b border-slate-800 animate-fadeIn">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`btn-mobile-nav-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-blue-900/30 text-blue-400 border-l-4 border-blue-500'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span>{item.label}</span>
                  <span className="text-xs text-slate-500 font-mono tracking-wider">{item.enLabel}</span>
                </div>
              </button>
            ))}
            <div className="pt-3 px-4 flex flex-col gap-2">
              {userName && (
                <div className="text-center text-xs py-2 bg-slate-900 border border-slate-800 text-blue-400 rounded-lg font-bold">
                  접속인원: {userName}님
                </div>
              )}
              {onLogout && (
                <button
                  onClick={onLogout}
                  className="w-full text-center text-xs py-2 bg-slate-950 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 border border-slate-800 rounded-lg transition-all font-bold cursor-pointer"
                >
                  보안 접속 해제 (로그아웃)
                </button>
              )}
              <a
                href="#communication"
                onClick={(e) => {
                  e.preventDefault();
                  handleItemClick('communication');
                }}
                className="flex items-center justify-center space-x-2 w-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold py-2.5 px-4 rounded-md shadow-lg"
              >
                <PhoneCall className="h-4 w-4" />
                <span>기술 협력 문의</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
