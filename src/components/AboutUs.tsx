import React, { useState, useEffect } from 'react';
import { timelineData, orgData } from '../data';
import { TimelineItem } from '../types';
import { Calendar, Users, MapPin, Phone, Clock, FileText, ChevronRight, HelpCircle, ShieldAlert, Award, Star, ChevronLeft, Download, Play, Pause, BookOpen } from 'lucide-react';

interface PDFSlide {
  page: number;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tag: string;
  color: string;
  metricLabel?: string;
  metricValue?: string;
}

const pdfSlides: PDFSlide[] = [
  {
    page: 1,
    title: "연구소 개요 및 미래 비전",
    subtitle: "Nuclear Lifetime Assessment & Safety",
    description: "대한민국 원자력의 안전 수명 연장과 저탄소 청정에너지의 중추적인 역할을 담당하는 계속운전연구소의 설립 배경 및 비전을 소개합니다.",
    highlights: [
      "국민의 신뢰를 바탕으로 한 투명한 공학적 안전성 검증",
      "주기적안전성평가(PSR)를 통한 정밀 설비 신뢰성 분석",
      "탄소중립 및 에너지 안보 극대화를 위한 계속운전 연구"
    ],
    tag: "OVERVIEW",
    color: "from-blue-600/10 to-indigo-600/10 border-blue-200",
    metricLabel: "안전성 목표 수립",
    metricValue: "100%"
  },
  {
    page: 2,
    title: "설비 건전성 및 경년 열화 규명",
    subtitle: "Structural & Material Integrity Evaluation",
    description: "장기 가동 원전의 물리적 한계를 정밀 진단하고, 핵심 자재와 기기의 경년 열화 메커니즘을 공학적으로 예측하여 설비 건전성을 확보합니다.",
    highlights: [
      "원자로 압력용기 및 주요 금속 배관의 피로 한계 정밀 해석",
      "중성자 조사취화 상태 진단 및 열화 속도 제어 기술",
      "금속 피로도 및 환경 가속 열화 정량적 평가 체계화"
    ],
    tag: "INTEGRITY ASSESSMENT",
    color: "from-purple-600/10 to-pink-600/10 border-purple-200",
    metricLabel: "열화 메커니즘 분석",
    metricValue: "98.9%"
  },
  {
    page: 3,
    title: "완벽한 인허가 및 사고관리계획 수립",
    subtitle: "Strict Licensing & Severe Accident Mitigation",
    description: "원자력안전법 등 최고 수준의 국내외 규제 표준에 부합하는 서류 인허가 체계를 구축하고, 만일의 사고에도 완벽하게 대처하는 관리계획을 정립합니다.",
    highlights: [
      "원자력안전법 제20조 가동원전 계속운전 규제 요건 완벽 준수",
      "다중 방어벽 신뢰성 검증 및 심층적 방사선 영향 평가",
      "극한 기후 및 외부 재해를 대비한 고도화된 사고관리계획 수립"
    ],
    tag: "LICENSING & SAFETY",
    color: "from-emerald-600/10 to-teal-600/10 border-emerald-200",
    metricLabel: "인허가 기술 지원",
    metricValue: "Perfect"
  },
  {
    page: 4,
    title: "인공지능(AI) 기반 진단 및 정밀 분석",
    subtitle: "AI-Powered Diagnostic & Predictive Maintenance",
    description: "인공지능 머신러닝 알고리즘과 첨단 모니터링 시스템을 융합하여 기계적 고장 징후를 선제적으로 포착하고 자율 정밀 예지 정비를 구현합니다.",
    highlights: [
      "실시간 운전 데이터 가공 및 신경망 기반 조기 고장 예측",
      "딥러닝을 적용한 초정밀 미세 균열 이미지 판독 자동화",
      "원전 설비 상태의 디지털 트윈(Digital Twin)을 통한 가상 진단"
    ],
    tag: "AI INNOVATION",
    color: "from-amber-600/10 to-orange-600/10 border-amber-200",
    metricLabel: "균열 자동 탐지율",
    metricValue: "99.5%"
  },
  {
    page: 5,
    title: "상생 협력 및 핵심 인프라 구축",
    subtitle: "Global Infrastructure & Talent Cultivation",
    description: "국내외 최고의 학계·연구기관과의 협력을 구축하고 대한민국 원자력의 지속적인 글로벌 경쟁력을 이끌 핵심 전문 인재를 양성합니다.",
    highlights: [
      "KAIST 등 최우수 학계 기관과 연계한 원자력 산학연 프로그램",
      "글로벌 규제 기준 변화에 선제적으로 대응하는 기술 표준 확립",
      "전문 분석 장비 인프라 공동 활용을 통한 중소 원전 업계 지원"
    ],
    tag: "COOPERATION",
    color: "from-cyan-600/10 to-sky-600/10 border-cyan-200",
    metricLabel: "공동 협력 프로젝트",
    metricValue: "Active"
  }
];

export default function AboutUs() {
  const [selectedTimelineCategory, setSelectedTimelineCategory] = useState<string>('all');
  const [selectedOrgId, setSelectedOrgId] = useState<string>('org1');
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % pdfSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const filteredTimeline = selectedTimelineCategory === 'all'
    ? timelineData
    : timelineData.filter(item => item.category === selectedTimelineCategory);

  const activeOrgInfo = orgData.find(item => item.id === selectedOrgId) || orgData[0];

  // Map URL with precision Korean search string
  const mapQuery = "대전광역시 유성구 유성대로1312번길 70 한국수력원자력 중앙연구원";
  const embedMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="about" className="py-24 bg-white text-slate-900 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
            About the Institute
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-4 tracking-tight">
            연구소 소개
          </h2>
          <div className="h-1.5 w-16 bg-blue-600 mx-auto mt-4 rounded-full" />
          <p className="text-base sm:text-lg text-slate-600 mt-6 font-medium leading-relaxed">
            원전의 경제적·안전성 타당성을 엄격히 평가하여 국가 에너지 안보를 튼튼히 다집니다.
          </p>
        </div>

        {/* Vision & Greetings Box */}
        <div id="greeting-vision-box" className="bg-gradient-to-br from-slate-950 to-slate-900 text-white rounded-2xl p-6 sm:p-10 mb-20 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-600/5 rounded-full blur-3xl -ml-20 -mb-20" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-blue-500/20 text-blue-300 px-3 py-1.5 rounded-lg text-xs font-semibold border border-blue-500/30">
                <Star className="h-3.5 w-3.5 fill-blue-400" />
                <span>계속운전연구소 비전</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-white">
                "원전의 안전한 수명 연장과 탄소중립에 기여하는 계속운전연구소"
              </h3>
              <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                <p>
                  안녕하십니까? 한국수력원자력 중앙연구원 계속운전연구소 홈페이지를 방문해 주셔서 감사합니다.
                </p>
                <p>
                  저희 연구소는 전 세계적인 탄소중립 실현 요구와 에너지 공급 불확실성 속에서, 설계수명이 만료되는 <strong>가동 원전의 계속운전(Continued Operation)</strong>을 공학적으로 검증하고 인허가를 전폭적으로 지원하기 위해 설립된 전문 연구기관입니다.
                </p>
                <p>
                  안전성 최우선 가치 하에 주기적안전성평가(PSR)를 고도화하고, 설비 열화 메커니즘의 선제적 규명, 가동 원전 수명연장 기술 국산화 및 인공지능 기반 디지털 분석 시스템을 개발하고 있습니다. 국민이 신뢰하는 안전한 청정에너지 리더로서 늘 기술력으로 증명하겠습니다.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="text-xs text-slate-400 font-mono">한국수력원자력 중앙연구원</p>
                  <p className="text-sm font-bold text-blue-400">계속운전연구소 임직원 일동</p>
                </div>
                <div className="text-xs bg-slate-800/80 text-slate-300 px-4 py-2 rounded-lg border border-slate-700 font-semibold">
                  안전 보증률 100% 목표
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-4 bg-slate-900/60 p-6 rounded-xl border border-slate-800">
              <div className="text-center">
                <div className="text-4xl font-extrabold text-blue-400">26<span className="text-lg text-white">년+</span></div>
                <p className="text-xs text-slate-400 mt-1">계속운전 엔지니어링 업력</p>
              </div>
              <div className="w-full border-b border-slate-800 my-2" />
              <div className="text-center">
                <div className="text-4xl font-extrabold text-blue-400">100<span className="text-lg text-white">%</span></div>
                <p className="text-xs text-slate-400 mt-1">국내 가동원전 안전 심사 통과율</p>
              </div>
              <div className="w-full border-b border-slate-800 my-2" />
              <div className="text-center">
                <div className="text-4xl font-extrabold text-blue-400">40<span className="text-lg text-white">%</span></div>
                <p className="text-xs text-slate-400 mt-1">AI 융합 시 작업 소요 단축</p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Section (연혁) */}
        <div id="timeline-section" className="mb-24">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 pb-4 border-b border-slate-200">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-950 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                <span>연구소 주요 연혁</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">대한민국 원전의 영광스러운 도약과 안전 보장의 역사</p>
            </div>
            {/* Timeline Filter */}
            <div className="flex gap-1.5 mt-4 sm:mt-0 flex-wrap">
              {[
                { id: 'all', label: '전체 보기' },
                { id: 'safety', label: '안전성 확보' },
                { id: 'innovation', label: '기술 혁신' },
                { id: 'standards', label: '기술 표준' },
              ].map(btn => (
                <button
                  key={btn.id}
                  onClick={() => setSelectedTimelineCategory(btn.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                    selectedTimelineCategory === btn.id
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Vertical Timeline Component */}
          <div className="relative border-l-2 border-slate-200 ml-4 md:ml-32 py-4 space-y-12">
            {filteredTimeline.map((item, idx) => {
              const badgeColors: Record<string, string> = {
                safety: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                innovation: 'bg-indigo-50 text-indigo-700 border-indigo-200',
                standards: 'bg-amber-50 text-amber-700 border-amber-200',
                milestone: 'bg-blue-50 text-blue-700 border-blue-200',
              };

              const badgeLabels: Record<string, string> = {
                safety: '안전 보장',
                innovation: '기술 혁신',
                standards: '표준 정립',
                milestone: '주요 성과',
              };

              return (
                <div key={item.id} className="relative group pl-6 sm:pl-10">
                  {/* Left Year Badge for wider screens */}
                  <div className="hidden md:block absolute -left-32 top-1 text-right w-24">
                    <span className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {item.year.split(' - ')[0]}
                    </span>
                  </div>

                  {/* Marker Dot */}
                  <div className="absolute -left-2.5 top-1.5 h-5 w-5 rounded-full border-4 border-white bg-slate-300 group-hover:bg-blue-600 group-hover:border-blue-100 transition-all duration-300 shadow-md flex items-center justify-center">
                    <div className="h-1.5 w-1.5 bg-white rounded-full" />
                  </div>

                  {/* Timeline Card */}
                  <div className="bg-slate-50 hover:bg-slate-100/80 p-5 rounded-xl border border-slate-200/60 transition-all duration-300 hover:shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-blue-600 font-mono tracking-wider md:hidden">
                        {item.year}
                      </span>
                      <span className="text-sm font-extrabold text-slate-900 md:block hidden">
                        {item.year}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeColors[item.category] || badgeColors.milestone}`}>
                        {badgeLabels[item.category] || '일반'}
                      </span>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-slate-950 mt-1 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Organization Section (조직도) */}
        <div id="org-section" className="mb-24">
          <div className="pb-4 border-b border-slate-200 mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-950 flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-600" />
              <span>연구소 조직도 및 담당 업무</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">계속운전 인허가 및 공학 안전성 진단을 위한 전담 조직망</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Interactive Organizational Tree Nodes */}
            <div className="lg:col-span-5 space-y-4">
              {/* Director Node */}
              <div
                onClick={() => setSelectedOrgId('org1')}
                className={`p-4 rounded-xl cursor-pointer border-2 transition-all ${
                  selectedOrgId === 'org1'
                    ? 'border-blue-600 bg-blue-50/50 shadow-md'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-slate-900 text-white rounded-lg flex items-center justify-center font-bold text-sm shadow-md overflow-hidden relative">
                    <img
                      src="/profile.jpe"
                      alt="계속운전연구소장"
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200";
                      }}
                    />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-950 text-sm sm:text-base flex items-center gap-2">
                      <img
                        src="/profile.jpe"
                        alt="Profile Icon"
                        className="h-5 w-5 rounded-full object-cover inline-block border border-slate-200"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <span>계속운전연구소장</span>
                    </h4>
                    <p className="text-xs text-slate-500">연구소 전체 정책 수립 및 대외 규제 대책 총괄</p>
                  </div>
                </div>
              </div>

              {/* Connector indicator */}
              <div className="flex justify-center my-1">
                <div className="h-6 w-0.5 bg-dashed bg-slate-300 border-l border-slate-400" />
              </div>

              {/* Sub-departments Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {orgData.filter(item => item.id !== 'org1').map(dept => (
                  <button
                    key={dept.id}
                    onClick={() => setSelectedOrgId(dept.id)}
                    className={`p-3 rounded-lg border text-left transition-all text-xs font-semibold ${
                      selectedOrgId === dept.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="font-extrabold text-slate-900">{dept.name.split(' (')[0]}</div>
                    <div className="text-[10px] text-slate-500 mt-1 line-clamp-1">{dept.title}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Detailed Node View */}
            <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] uppercase font-bold text-blue-600 tracking-widest font-mono bg-blue-100 px-2 py-0.5 rounded">
                    Core Division
                  </span>
                  {selectedOrgId !== 'org1' && (
                    <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-mono">
                      Sub-Department
                    </span>
                  )}
                </div>
                
                <h4 className="text-xl sm:text-2xl font-extrabold text-slate-950 flex items-center gap-3">
                  {selectedOrgId === 'org1' && (
                    <img
                      src="/profile.jpe"
                      alt="계속운전연구소장 프로필"
                      className="h-10 w-10 rounded-full object-cover border-2 border-blue-500 shadow-sm"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200";
                      }}
                    />
                  )}
                  <span>{activeOrgInfo.name}</span>
                </h4>
                <p className="text-sm font-bold text-blue-600">
                  핵심 미션: {activeOrgInfo.title}
                </p>
                <div className="h-px bg-slate-200 my-4" />
                
                <div className="space-y-3">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeOrgInfo.description}
                  </p>
                  
                  {selectedOrgId === 'org1' ? (
                    <ul className="text-xs text-slate-500 space-y-2 mt-4 bg-white p-4 rounded-lg border border-slate-100">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-0.5">✔</span>
                        <span>계속운전 종합 규제 심사 완벽대응 통합 컨트롤타워</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-0.5">✔</span>
                        <span>인허가 리스크 조기 배제를 위한 정책 분석 및 제도 개선 제언</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-0.5">✔</span>
                        <span>KAIST 등 우수 학계와 협력하여 미래형 원자력 핵심인재 수급 연계</span>
                      </li>
                    </ul>
                  ) : (
                    <div className="bg-white p-4 rounded-lg border border-slate-100 mt-4">
                      <h5 className="text-xs font-bold text-slate-900 mb-2">실행 업무 표준 프로세스 (QA 기준)</h5>
                      <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                        <div className="bg-slate-50 p-2 rounded">
                          <div className="font-extrabold text-blue-600">Step 1</div>
                          <div className="text-slate-500 mt-0.5">데이터 원시 수집</div>
                        </div>
                        <div className="bg-slate-50 p-2 rounded">
                          <div className="font-extrabold text-blue-600">Step 2</div>
                          <div className="text-slate-500 mt-0.5">경년 정밀 해석</div>
                        </div>
                        <div className="bg-slate-50 p-2 rounded">
                          <div className="font-extrabold text-blue-600">Step 3</div>
                          <div className="text-slate-500 mt-0.5">인허가 서류화</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <span>규제기준: 원자력안전법 제20조 기준</span>
                <span className="text-blue-600 font-semibold flex items-center gap-1">
                  <span>자세한 연구과제 보기</span>
                  <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* PDF Slides Showcase Section */}
        <div id="pdf-brochure-section" className="mb-20 scroll-mt-20">
          <div className="pb-4 border-b border-slate-200 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-950 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-600" />
                <span>연구소 소개 브로슈어 (Business Introduction)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">계속운전연구소의 핵심 기술력과 비전을 담은 요약 안내서입니다.</p>
            </div>
            <a
              href="/bizintro.pdf"
              download="계속운전연구소_브로슈어.pdf"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 shrink-0 self-start sm:self-auto"
            >
              <Download className="h-4 w-4" />
              <span>전체 PDF 다운로드</span>
            </a>
          </div>

          <div className="relative bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border border-slate-800 p-6 sm:p-10 text-white shadow-xl overflow-hidden min-h-[380px] sm:min-h-[420px] flex flex-col justify-between">
            {/* Background Accent Gradients */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

            {/* Slide Header: Page / Controls / AutoPlay indicator */}
            <div className="relative z-10 flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 px-3 py-1.5 rounded-full border border-blue-500/20">
                  PAGE {pdfSlides[activeSlide].page} / {pdfSlides.length}
                </span>
                <span className="text-xs font-semibold text-slate-400 hidden sm:inline-block">
                  {pdfSlides[activeSlide].tag}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Auto Play indicator */}
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`flex items-center gap-1 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full transition-all duration-200 ${
                    isPlaying 
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                  title={isPlaying ? "자동 전환 일시정지" : "자동 전환 시작"}
                >
                  {isPlaying ? (
                    <>
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                      </span>
                      <Pause className="h-3 w-3 inline ml-1" />
                      <span>5초 자동전환 중</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 inline mr-0.5" />
                      <span>정지됨</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Slide Content Layout */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-grow py-2 sm:py-4">
              <div className="lg:col-span-8 space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                    {pdfSlides[activeSlide].subtitle}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug transition-all duration-300">
                    {pdfSlides[activeSlide].title}
                  </h4>
                </div>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl">
                  {pdfSlides[activeSlide].description}
                </p>

                {/* Bullets with high contrast icons */}
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  {pdfSlides[activeSlide].highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <span className="text-blue-500 font-extrabold mt-0.5">✔</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Side Metric Panel */}
              <div className="lg:col-span-4 flex flex-col justify-center items-center lg:items-end">
                <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl w-full max-w-sm text-center lg:text-right space-y-2 relative overflow-hidden shadow-inner">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl" />
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    {pdfSlides[activeSlide].metricLabel || "핵심 성능 지표"}
                  </p>
                  <p className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                    {pdfSlides[activeSlide].metricValue || "Perfect"}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    브로슈어 세부내용 발췌
                  </p>
                </div>
              </div>
            </div>

            {/* Footer with Controls and dots */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between border-t border-slate-800/80 pt-6 mt-6 gap-4">
              {/* Pagination Dots */}
              <div className="flex items-center gap-2 order-2 sm:order-1">
                {pdfSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveSlide(idx);
                      setIsPlaying(false); // Pause on manual click for best UX
                    }}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeSlide === idx 
                        ? 'w-8 bg-blue-500' 
                        : 'w-2.5 bg-slate-700 hover:bg-slate-600'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Prev/Next Buttons */}
              <div className="flex items-center gap-3 order-1 sm:order-2 w-full sm:w-auto justify-between sm:justify-start">
                <button
                  onClick={() => {
                    setActiveSlide((prev) => (prev - 1 + pdfSlides.length) % pdfSlides.length);
                    setIsPlaying(false);
                  }}
                  className="inline-flex items-center justify-center h-10 px-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-bold transition-all duration-150 gap-1 select-none"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>이전 페이지</span>
                </button>
                <button
                  onClick={() => {
                    setActiveSlide((prev) => (prev + 1) % pdfSlides.length);
                    setIsPlaying(false);
                  }}
                  className="inline-flex items-center justify-center h-10 px-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-bold transition-all duration-150 gap-1 select-none"
                >
                  <span>다음 페이지</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Location & Directions Section (오시는 길) */}
        <div id="location-section" className="scroll-mt-20">
          <div className="pb-4 border-b border-slate-200 mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-950 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span>찾아오시는 길</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">한국수력원자력 중앙연구원 내 계속운전연구소 위치 정보</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Map Frame */}
            <div className="lg:col-span-7 h-96 sm:h-[450px] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 relative shadow-sm">
              <iframe
                id="khnp-map-iframe"
                src={embedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                title="한수원 중앙연구원 계속운전연구소 지도"
                className="absolute inset-0"
              />
            </div>

            {/* Address & Operational Info */}
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg">
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider bg-slate-800 px-2.5 py-1 rounded">
                  Contact Information
                </span>
                
                <h4 className="text-lg font-bold text-white mt-4">
                  한국수력원자력(주) 중앙연구원 계속운전연구소
                </h4>
                
                <div className="h-px bg-slate-800 my-4" />

                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex items-start space-x-3 text-slate-300">
                    <MapPin className="h-5 w-5 text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400 font-bold">주소</p>
                      <p className="text-sm font-semibold mt-1">
                        대전광역시 유성구 유성대로1312번길 70 (화암동 150)
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">우편번호: 34101</p>
                    </div>
                  </div>

                  {/* Representative Phone */}
                  <div className="flex items-start space-x-3 text-slate-300">
                    <Phone className="h-5 w-5 text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400 font-bold">대표 번호 / 팩스</p>
                      <p className="text-sm font-semibold mt-1">042-870-5114</p>
                      <p className="text-xs text-slate-500 mt-0.5">FAX: 042-870-5119 (공용)</p>
                    </div>
                  </div>

                  {/* Operational Hours */}
                  <div className="flex items-start space-x-3 text-slate-300">
                    <Clock className="h-5 w-5 text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400 font-bold">운영 시간 및 휴일</p>
                      <p className="text-sm font-semibold mt-1">월 ~ 금 09:00 - 18:00</p>
                      <p className="text-xs text-slate-500 mt-0.5">매주 주말(토/일) 및 국가 공휴일 휴무</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Transit guide */}
              <div className="mt-6 pt-4 border-t border-slate-800 bg-slate-950/60 p-4 rounded-xl text-xs text-slate-400">
                <p className="font-semibold text-slate-300 mb-1">대중교통 안내</p>
                <p className="leading-relaxed">
                  <strong className="text-blue-400">시내버스:</strong> 704번, 301번 화암네거리 하차 도보 5분<br />
                  <strong className="text-blue-400">도시철도:</strong> 대전 1호선 정부청사역 하차 후 택시로 12분 소요
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
