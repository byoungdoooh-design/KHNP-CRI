import React, { useState } from 'react';
import { projectData, paperData, patentData, pmpSteps } from '../data';
import { ProjectItem, AchievementItem } from '../types';
import { FileSpreadsheet, BookOpen, Award, Layers, Search, Filter, Check, Clock, ShieldCheck, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function Achievements() {
  const [activeTab, setActiveTab] = useState<'papers' | 'patents'>('papers');
  const [projectSearch, setProjectSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState<'all' | '진행중' | '완료'>('all');
  const [activePmpStep, setActivePmpStep] = useState<number>(0);

  // Filter projects based on search + status
  const filteredProjects = projectData.filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(projectSearch.toLowerCase()) ||
                          project.client.toLowerCase().includes(projectSearch.toLowerCase()) ||
                          project.category.toLowerCase().includes(projectSearch.toLowerCase());
    const matchesStatus = projectFilter === 'all' || project.status === projectFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <section id="achievements" className="py-24 bg-white text-slate-900 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
            Achievements & Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-4 tracking-tight">
            연구 성과 및 프로젝트
          </h2>
          <div className="h-1.5 w-16 bg-blue-600 mx-auto mt-4 rounded-full" />
          <p className="text-base sm:text-lg text-slate-600 mt-6 font-medium leading-relaxed">
            원전 수명 연장 엔지니어링의 최고 규제 표준을 수립하는 주요 연구 실적과 지식 재산을 소개합니다.
          </p>
        </div>

        {/* 1. Key Projects Table Section */}
        <div id="projects-table-section" className="mb-20">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between pb-4 border-b border-slate-200 mb-6 gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-950 flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-blue-600" />
                <span>주요 추진 프로젝트</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">연구소에서 수행 중이거나 성공적으로 완료한 핵심 계속운전 연구과제</p>
            </div>

            {/* Filters and Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search input */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="과제명, 발주처 검색..."
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                  className="w-full sm:w-60 pl-8 pr-4 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
              </div>
              
              {/* Status filter buttons */}
              <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
                {[
                  { id: 'all', label: '전체' },
                  { id: '진행중', label: '진행중' },
                  { id: '완료', label: '완료' }
                ].map((btn) => (
                  <button
                    key={btn.id}
                    onClick={() => setProjectFilter(btn.id as any)}
                    className={`px-3 py-1.5 rounded text-xs font-bold transition-all ${
                      projectFilter === btn.id
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Table Container with responsive scroll */}
          <div className="overflow-x-auto bg-white rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-4 px-6">과제 카테고리</th>
                  <th className="py-4 px-6">과제명 및 연구 범위</th>
                  <th className="py-4 px-6">수행 기간</th>
                  <th className="py-4 px-6">발주 / 소속기관</th>
                  <th className="py-4 px-6 text-center">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((project) => (
                    <tr key={project.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-100 font-mono">
                          {project.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-bold text-slate-950 max-w-sm">
                        {project.name}
                      </td>
                      <td className="py-4 px-6 text-xs text-slate-500 font-mono whitespace-nowrap">
                        {project.period}
                      </td>
                      <td className="py-4 px-6 text-xs text-slate-600 font-medium">
                        {project.client}
                      </td>
                      <td className="py-4 px-6 text-center whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${
                          project.status === '진행중'
                            ? 'bg-blue-50 text-blue-700 border-blue-200 animate-pulse'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${project.status === '진행중' ? 'bg-blue-500' : 'bg-emerald-500'}`} />
                          {project.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-500 font-medium text-xs">
                      검색 조건과 일치하는 추진 프로젝트 내역이 없습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. Research Papers and Patents Tabs Section */}
        <div id="papers-patents-tabs-section" className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-200 mb-8 gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-950 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-600" />
                <span>연구 지식재산 및 논문 실적</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">글로벌 최고 수준 학술지에 게재된 원천 기술 논문 및 국내외 획득 특허</p>
            </div>

            {/* Tabs Trigger */}
            <div className="flex bg-slate-100 p-1 rounded-xl self-start sm:self-center">
              <button
                onClick={() => setActiveTab('papers')}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-extrabold transition-all ${
                  activeTab === 'papers'
                    ? 'bg-white text-slate-950 shadow-md'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>대표 학술지 논문 (SCIE)</span>
              </button>
              <button
                onClick={() => setActiveTab('patents')}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-extrabold transition-all ${
                  activeTab === 'patents'
                    ? 'bg-white text-slate-950 shadow-md'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Award className="h-4 w-4" />
                <span>보유 특허 자산</span>
              </button>
            </div>
          </div>

          {/* Tab Content Rendering */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(activeTab === 'papers' ? paperData : patentData).map((item) => (
              <div
                key={item.id}
                id={`achievement-card-${item.id}`}
                className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl flex flex-col justify-between hover:border-blue-500/40 hover:bg-white hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono tracking-wider text-slate-400 bg-slate-200/60 px-2 py-0.5 rounded">
                      {item.id.startsWith('pa') ? 'RESEARCH PAPER' : 'PATENT ASSET'}
                    </span>
                    <span className="text-xs font-bold text-blue-600 font-mono bg-blue-50 px-2.5 py-0.5 rounded border border-blue-100">
                      {item.date}
                    </span>
                  </div>

                  <h4 className="text-base font-extrabold text-slate-950 leading-snug line-clamp-2">
                    {item.title}
                  </h4>
                  
                  <div className="mt-3 text-xs text-slate-500 font-semibold">
                    <span className="text-slate-400">저자/발명인:</span> {item.author}
                  </div>
                  
                  <div className="mt-1 text-xs text-slate-500 font-semibold">
                    <span className="text-slate-400">게재지/권리기관:</span> {item.category}
                  </div>
                </div>

                {/* Tags Grid */}
                <div className="mt-6 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-semibold text-slate-600 bg-slate-200/60 px-2.5 py-1 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. PMP-Based Project Management Standards Section */}
        <div id="pmp-management-section" className="bg-slate-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
          
          <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-stretch">
            {/* Left side info */}
            <div className="lg:col-span-5 lg:w-2/5 flex flex-col justify-between space-y-6">
              <div>
                <span className="inline-flex items-center space-x-1 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-[10px] font-bold border border-blue-500/20 tracking-wider font-mono">
                  <Layers className="h-3 w-3" />
                  <span>PMP METHODOLOGY STANDARDS</span>
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 tracking-tight leading-tight">
                  PMP 기반의 철저한<br />프로젝트 관리 성과
                </h3>
                <p className="text-sm text-slate-400 mt-4 leading-relaxed font-normal">
                  저희 계속운전연구소는 글로벌 프로젝트 관리 협회(PMI)의 PMP 기법과 공학적 안전 분석 규칙을 결합한 독보적인 <strong className="text-blue-400">'4단계 품질 보증 프로세스'</strong>를 정립하여 실천하고 있습니다. 일정과 범위를 한 치의 오차 없이 제어하여 최종 합격을 입증합니다.
                </p>
              </div>

              {/* Step indicator buttons */}
              <div className="space-y-2 mt-4">
                {pmpSteps.map((step, idx) => (
                  <button
                    key={step.step}
                    onClick={() => setActivePmpStep(idx)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      activePmpStep === idx
                        ? 'border-blue-500 bg-blue-900/30 text-white shadow-md shadow-blue-500/10'
                        : 'border-slate-800 bg-slate-900/50 hover:bg-slate-900 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                        activePmpStep === idx ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {step.step}
                      </span>
                      <span className="text-xs sm:text-sm font-bold">{step.title}</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right side detailed step viewer card */}
            <div className="lg:col-span-7 lg:w-3/5 bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between shadow-inner">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase">
                    Detailed Stage Action
                  </span>
                  <span className="text-2xl font-black font-mono text-blue-500/30">
                    PHASE {pmpSteps[activePmpStep].step}
                  </span>
                </div>

                <div className="h-px bg-slate-800 my-4" />

                <h4 className="text-lg sm:text-xl font-extrabold text-white">
                  {pmpSteps[activePmpStep].title}
                </h4>
                <p className="text-xs text-blue-400 font-semibold font-mono mt-1 uppercase tracking-wider">
                  PMI Domain: {pmpSteps[activePmpStep].subtitle}
                </p>

                <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed font-normal">
                  {pmpSteps[activePmpStep].description}
                </p>

                {/* Infographic steps metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
                  <div className="flex items-start gap-2 text-xs">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-200">산출물 품질 검증 (Quality Check)</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">자체 개발 검증용 AI 정합성 교차 테스트 통과</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-xs">
                    <ShieldCheck className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-200">원자력안전법 준수 (NS Compliance)</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">KINS 기준 가이던스 실시간 정합 연계 보증</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
                <span>프로젝트 총괄 승인권자: 계속운전연구소 기술위원회</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1 rounded">
                  <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-ping" />
                  <span>PMI 표준 공정 준수율 100%</span>
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
