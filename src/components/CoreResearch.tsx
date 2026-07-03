import React, { useState } from 'react';
import { researchCards } from '../data';
import { ShieldCheck, Cpu, Gauge, Radio, ArrowRight, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

export default function CoreResearch() {
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  // Icon selector based on card index/ID
  const getIcon = (id: string, isHighlighted?: boolean) => {
    const iconClass = `h-7 w-7 ${isHighlighted ? 'text-white' : 'text-blue-600'}`;
    switch (id) {
      case 'res1':
        return <ShieldCheck className={iconClass} />;
      case 'res2':
        return <Cpu className={`${iconClass} animate-pulse`} />;
      case 'res3':
        return <Gauge className={iconClass} />;
      case 'res4':
        return <Radio className={iconClass} />;
      default:
        return <ShieldCheck className={iconClass} />;
    }
  };

  const handleCardClick = (id: string) => {
    setExpandedCardId(expandedCardId === id ? null : id);
  };

  return (
    <section id="research" className="py-24 bg-slate-50 text-slate-900 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 bg-blue-100/60 rounded-full border border-blue-200">
            Core Fields
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-4 tracking-tight">
            주요 연구 분야
          </h2>
          <div className="h-1.5 w-16 bg-blue-600 mx-auto mt-4 rounded-full" />
          <p className="text-base sm:text-lg text-slate-600 mt-6 font-medium leading-relaxed">
            원전 수명 연장의 최고 권위를 자랑하는 4대 중점 연구 포트폴리오를 확인해 보십시오.
          </p>
        </div>

        {/* 4 Cards Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {researchCards.map((card) => {
            const isAIHighlighted = card.isHighlighted;
            return (
              <div
                key={card.id}
                id={`research-card-${card.id}`}
                className={`rounded-2xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between border relative overflow-hidden ${
                  isAIHighlighted
                    ? 'bg-gradient-to-br from-blue-900 to-slate-950 text-white border-blue-700 shadow-xl shadow-blue-900/20 scale-[1.02] md:scale-[1.03] z-10'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-blue-400 hover:shadow-lg shadow-sm'
                }`}
              >
                {/* Visual Highlight background decoration for AI Card */}
                {isAIHighlighted && (
                  <>
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-500/20 rounded-full blur-2xl" />
                    <div className="absolute top-4 right-4 bg-blue-500 text-white text-[10px] uppercase font-mono font-black tracking-widest px-3 py-1 rounded-full shadow-lg shadow-blue-500/50 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                      <span>BEST INNOVATION</span>
                    </div>
                  </>
                )}

                <div>
                  {/* Card Icon & Header */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`p-3.5 rounded-xl ${isAIHighlighted ? 'bg-blue-600 shadow-lg shadow-blue-500/30' : 'bg-blue-50'}`}>
                      {getIcon(card.id, isAIHighlighted)}
                    </div>
                    <div>
                      <h3 className={`text-lg sm:text-xl font-extrabold ${isAIHighlighted ? 'text-white' : 'text-slate-950'}`}>
                        {card.title}
                      </h3>
                      <p className={`text-xs mt-1 font-semibold ${isAIHighlighted ? 'text-blue-300' : 'text-blue-600'}`}>
                        {card.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Card Description */}
                  <p className={`text-sm leading-relaxed mb-6 ${isAIHighlighted ? 'text-slate-300' : 'text-slate-600'}`}>
                    {card.description}
                  </p>

                  {/* Expandable Technical Details List */}
                  <div className={`space-y-3 pt-4 border-t ${isAIHighlighted ? 'border-slate-800' : 'border-slate-100'}`}>
                    <h4 className={`text-xs uppercase tracking-wider font-bold ${isAIHighlighted ? 'text-blue-400' : 'text-slate-500'}`}>
                      주요 세부 과제 및 연구 성과
                    </h4>
                    
                    <ul className="space-y-2.5">
                      {card.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm">
                          <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 ${isAIHighlighted ? 'text-blue-400' : 'text-blue-600'}`} />
                          <span className={isAIHighlighted ? 'text-slate-200' : 'text-slate-700'}>
                            {detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Interactive Expand Action */}
                <div className="mt-8 pt-4 flex items-center justify-between">
                  <span className={`text-xs font-semibold ${isAIHighlighted ? 'text-slate-400' : 'text-slate-500'}`}>
                    규제 지침: IAEA Safety Report No. 57 반영
                  </span>
                  
                  <button
                    onClick={() => handleCardClick(card.id)}
                    className={`flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
                      isAIHighlighted
                        ? 'bg-blue-800/80 text-blue-200 hover:bg-blue-800 hover:text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    <span>{expandedCardId === card.id ? '상세 접기' : '기술 해설'}</span>
                    {expandedCardId === card.id ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>
                </div>

                {/* Sub-card tech brief expanded section */}
                {expandedCardId === card.id && (
                  <div className={`mt-4 p-4 rounded-xl text-xs animate-fadeIn ${
                    isAIHighlighted 
                      ? 'bg-slate-900 text-slate-300 border border-slate-800' 
                      : 'bg-blue-50/50 text-slate-700 border border-blue-100'
                  }`}>
                    <p className="font-bold mb-1">💡 추가 기술 정보 및 국내외 정합성:</p>
                    {card.id === 'res1' && (
                      <p className="leading-relaxed">주기적안전성평가(PSR)는 10년 단위로 가동원전 전체의 안전성을 재평가하는 제도입니다. 계속운전 신청 시 경년열화평가(TLAA) 및 방사선환경영향평가서와 유기적으로 결합하여 최종 인허가 승인을 획득하는 핵심 초석이 됩니다.</p>
                    )}
                    {card.id === 'res2' && (
                      <p className="leading-relaxed">최근 구축된 자체 특허 기반 LLM 기술은 안전 문서 전수 검증을 보증합니다. 20개 이상의 원전 기기 명세와 원안위 고시 준수 여부를 단 몇 초 만에 완벽히 매핑하여 인적 과실을 제로화하는 첨단 디지털 엔지니어링을 실현합니다.</p>
                    )}
                    {card.id === 'res3' && (
                      <p className="leading-relaxed">원자로 금속 재료의 조사취화 현상은 고속의 중성자 충돌로 인해 내부 충격 저항이 감소하는 현상입니다. 당소의 실증 감시시험 챔버는 미국 NRC 가이드를 초과 충족하는 세계 3대 파괴역학 시험 분석 정확도를 자랑합니다.</p>
                    )}
                    {card.id === 'res4' && (
                      <p className="leading-relaxed">대기 및 해양 전산유체역학(CFD) 확산 수치 모델은 사고 시나리오 조건까지 완벽 시뮬레이션합니다. 이는 환경부 및 원안위 심사 기준을 200% 이상 충족하며, 국민 배포용 공식 보고서의 근간이 됩니다.</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quality Safety Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-bold text-slate-900">
              계속운전 기술 검증을 위한 국산화 안전 평가 코드(Safety Code) 완비
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              미국 ASME 코드 및 국내 원자력 안전법 고시 요건을 실시간 준수하는 디지털 원전 안전 기술의 완성
            </p>
          </div>
          <div className="shrink-0">
            <span className="inline-flex items-center space-x-1.5 bg-blue-600 text-white font-bold text-xs px-4 py-2.5 rounded-lg shadow-md shadow-blue-500/20">
              <span>규제기준 KINS-RG-N01.01 만족</span>
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
