import React, { useState, useEffect } from 'react';
import { MapPin, Shield, CheckCircle2, AlertCircle, Clock, FileText, ChevronRight } from 'lucide-react';

interface NppSite {
  id: string;
  name: string;
  nameEn: string;
  x: number; // SVG coordinate x
  y: number; // SVG coordinate y
  inquiriesCount: number;
  status: 'normal' | 'review' | 'completed';
  statusText: string;
  color: string;
  glowColor: string;
  activeInquiries: {
    ticketId: string;
    title: string;
    applicant: string;
    affiliation: string;
    status: string;
    progress: number;
    date: string;
  }[];
}

const nppSitesData: NppSite[] = [
  {
    id: 'hanul',
    name: '한울 원전',
    nameEn: 'Hanul NPP',
    x: 155,
    y: 110,
    inquiriesCount: 1,
    status: 'review',
    statusText: '방사선 심사 중',
    color: 'bg-amber-400',
    glowColor: 'rgba(251, 191, 36, 0.6)',
    activeInquiries: [
      {
        ticketId: 'KHNP-CRI-778811',
        title: '한울 3호기 방사선 기체/액체 확산 시뮬레이션 영향평가 검토',
        applicant: '최정호 책임',
        affiliation: '한울 안전심의부',
        status: '방사선 영향평가 검토 중',
        progress: 65,
        date: '2026-06-28'
      }
    ]
  },
  {
    id: 'wolsong',
    name: '월성 원전',
    nameEn: 'Wolsong NPP',
    x: 165,
    y: 175,
    inquiriesCount: 1,
    status: 'review',
    statusText: '경년열화 심사 중',
    color: 'bg-indigo-400',
    glowColor: 'rgba(129, 140, 248, 0.6)',
    activeInquiries: [
      {
        ticketId: 'KHNP-CRI-301294',
        title: '월성 중수로 압력관 크리프 수명평가 기술 표준 분석의뢰',
        applicant: '김민우 팀장',
        affiliation: '월성 PSR 평가단',
        status: '경년열화 수명 분석 중',
        progress: 45,
        date: '2026-06-29'
      }
    ]
  },
  {
    id: 'gori',
    name: '고리 원전',
    nameEn: 'Gori NPP',
    x: 155,
    y: 220,
    inquiriesCount: 2,
    status: 'review',
    statusText: '기술심의 배정',
    color: 'bg-blue-400',
    glowColor: 'rgba(96, 165, 250, 0.6)',
    activeInquiries: [
      {
        ticketId: 'KHNP-CRI-100203',
        title: '고리 2호기 계속운전주기적 안전성평가서(PSR) 정합성 긴급 검증',
        applicant: '이진혁 부장',
        affiliation: '고리 계속운전 추진단',
        status: '기술심의 위원 배정 완료',
        progress: 25,
        date: '2026-06-30'
      },
      {
        ticketId: 'KHNP-CRI-882143',
        title: '원자로 압력용기 중성자 조사취화 상태 진단 알고리즘 분석',
        applicant: '정소영 연구원',
        affiliation: '고리 설비열화팀',
        status: '열화 데이터 정밀 판독 중',
        progress: 80,
        date: '2026-06-27'
      }
    ]
  },
  {
    id: 'saeul',
    name: '새울 원전',
    nameEn: 'Saeul NPP',
    x: 168,
    y: 198,
    inquiriesCount: 1,
    status: 'completed',
    statusText: '검증 완료',
    color: 'bg-emerald-400',
    glowColor: 'rgba(52, 211, 153, 0.6)',
    activeInquiries: [
      {
        ticketId: 'KHNP-CRI-902143',
        title: '새울 1호기 인허가 기술서류 인공지능 기반 완전성 검토 지원',
        applicant: '한지윤 차장',
        affiliation: '새울 기술지원부',
        status: '인허가 기술서류 정밀 검증 완료',
        progress: 100,
        date: '2026-06-25'
      }
    ]
  },
  {
    id: 'hanbit',
    name: '한빛 원전',
    nameEn: 'Hanbit NPP',
    x: 40,
    y: 195,
    inquiriesCount: 1,
    status: 'review',
    statusText: 'AI 정합성 분석',
    color: 'bg-cyan-400',
    glowColor: 'rgba(34, 211, 238, 0.6)',
    activeInquiries: [
      {
        ticketId: 'KHNP-CRI-550182',
        title: '한빛 2호기 금속 피로도 해석 및 환경 가속 열화 정량적 평가 검토',
        applicant: '박선주 과장',
        affiliation: '한빛 설비수명관리팀',
        status: 'AI 정합성 매핑 분석 중',
        progress: 50,
        date: '2026-06-30'
      }
    ]
  }
];

interface NppStatusMapProps {
  onSelectTicket: (ticketId: string) => void;
}

export default function NppStatusMap({ onSelectTicket }: NppStatusMapProps) {
  const [selectedSite, setSelectedSite] = useState<NppSite | null>(nppSitesData[2]); // Default to Gori NPP
  const [pulseScale, setPulseScale] = useState(1);

  // Sync animation
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseScale((prev) => (prev === 1 ? 1.3 : 1));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  // Save initial items in localStorage to support integrated query experience
  useEffect(() => {
    const stored = localStorage.getItem('khnp_inquiries');
    if (!stored) {
      const initialInquiries = nppSitesData.flatMap((site) => 
        site.activeInquiries.map((inq) => ({
          ticketId: inq.ticketId,
          name: inq.applicant.replace(' 책임', '').replace(' 팀장', '').replace(' 부장', '').replace(' 연구원', '').replace(' 차장', '').replace(' 과장', ''),
          affiliation: inq.affiliation,
          contact: '010-1234-5678',
          email: 'sample@khnp.co.kr',
          title: inq.title,
          content: inq.title + ' 에 대한 정밀 공학 분석 및 규제 요건 충족 타당성 심사 의뢰건입니다.',
          status: inq.status,
          progress: inq.progress,
          date: inq.date
        }))
      );
      localStorage.setItem('khnp_inquiries', JSON.stringify(initialInquiries));
    }
  }, []);

  return (
    <div className="bg-slate-950 rounded-2xl border border-slate-800 p-4 relative overflow-hidden flex flex-col md:flex-row gap-5">
      {/* Background cyber grid style decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#020617_1px,transparent_1px),linear-gradient(to_bottom,#020617_1px,transparent_1px)] bg-[size:10px_10px] opacity-30 pointer-events-none" />
      
      {/* Map visual column */}
      <div className="relative w-full md:w-1/2 flex justify-center items-center h-52 md:h-60 shrink-0 select-none bg-slate-900/40 rounded-xl border border-slate-900">
        
        {/* Simple stylized SVG of Korea map outline */}
        <svg viewBox="0 0 210 260" className="h-full w-auto text-slate-800 opacity-60">
          {/* Main outline path for South Korea */}
          <path
            d="M 50 10 
               Q 75 12 85 20
               T 105 30
               T 115 50
               T 135 60
               T 155 75
               Q 165 95 180 110
               T 195 140
               T 185 175
               T 175 210
               Q 160 230 145 240
               T 120 230
               T 90 220
               T 75 225
               T 55 215
               Q 35 200 30 180
               T 45 150
               T 35 110
               T 45 80
               T 35 50
               Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            className="text-slate-800"
          />
          {/* Jeju island */}
          <ellipse cx="65" cy="248" rx="14" ry="6" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
          {/* Ulleng island */}
          <circle cx="195" cy="85" r="3" fill="none" stroke="currentColor" strokeWidth="1" />
          {/* Dokdo island */}
          <circle cx="205" cy="88" r="1.5" fill="none" stroke="currentColor" strokeWidth="1" />

          {/* Map Grid Lines */}
          <line x1="0" y1="65" x2="210" y2="65" stroke="rgba(30, 41, 59, 0.2)" strokeWidth="0.5" />
          <line x1="0" y1="130" x2="210" y2="130" stroke="rgba(30, 41, 59, 0.2)" strokeWidth="0.5" />
          <line x1="0" y1="195" x2="210" y2="195" stroke="rgba(30, 41, 59, 0.2)" strokeWidth="0.5" />
          <line x1="70" y1="0" x2="70" y2="260" stroke="rgba(30, 41, 59, 0.2)" strokeWidth="0.5" />
          <line x1="140" y1="0" x2="140" y2="260" stroke="rgba(30, 41, 59, 0.2)" strokeWidth="0.5" />

          {/* Regional labels */}
          <text x="50" y="40" className="fill-slate-600 text-[8px] font-bold font-sans">SEOUL</text>
          <text x="75" y="105" className="fill-slate-600 text-[8px] font-bold font-sans">DAEJEON</text>
          <text x="135" y="195" className="fill-slate-600 text-[8px] font-bold font-sans">BUSAN</text>
          <text x="50" y="170" className="fill-slate-600 text-[8px] font-bold font-sans">GWANGJU</text>
        </svg>

        {/* Site Pulsing interactive nodes */}
        {nppSitesData.map((site) => {
          const isSelected = selectedSite?.id === site.id;
          return (
            <button
              key={site.id}
              onClick={() => setSelectedSite(site)}
              className="absolute group focus:outline-none transition-transform duration-300 hover:scale-125"
              style={{
                left: `${(site.x / 210) * 100}%`,
                top: `${(site.y / 260) * 100}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              {/* Pulsing glow circle ring */}
              <span
                className="absolute inline-flex h-8 w-8 rounded-full opacity-40 transition-all duration-1000 ease-out"
                style={{
                  backgroundColor: isSelected ? site.glowColor : 'rgba(30,41,59,0.3)',
                  transform: `scale(${isSelected ? pulseScale : 1})`,
                  transformOrigin: 'center'
                }}
              />
              
              {/* Inner glowing dot */}
              <span className={`relative flex h-3.5 w-3.5 rounded-full ${site.color} border border-slate-950 flex items-center justify-center shadow-lg`}>
                <span className="text-[7px] text-slate-950 font-black">{site.inquiriesCount}</span>
              </span>

              {/* Tooltip label */}
              <span className={`absolute left-5 top-1/2 -translate-y-1/2 bg-slate-950/90 text-[9px] font-bold px-1.5 py-0.5 rounded border ${
                isSelected ? 'text-blue-400 border-blue-500/40 shadow-blue-900/30 shadow' : 'text-slate-400 border-slate-800'
              } whitespace-nowrap opacity-100 pointer-events-none transition-all duration-200 z-10`}>
                {site.name.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Details list panel */}
      <div className="flex-grow flex flex-col justify-between min-h-[170px]">
        {selectedSite ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-blue-500" />
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">
                    {selectedSite.name}
                  </h4>
                  <p className="text-[9px] text-slate-500 font-medium font-mono">
                    {selectedSite.nameEn}
                  </p>
                </div>
              </div>
              <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                selectedSite.status === 'completed'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
              }`}>
                {selectedSite.statusText}
              </span>
            </div>

            {/* List of active inquiries inside this plant */}
            <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
              {selectedSite.activeInquiries.map((inq) => (
                <div 
                  key={inq.ticketId}
                  className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-800 p-2.5 rounded-xl transition-all duration-150 text-left space-y-1.5"
                >
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-mono font-bold text-blue-400">{inq.ticketId}</span>
                    <span className="text-[9px] text-slate-500 font-mono">{inq.date}</span>
                  </div>
                  
                  <h5 className="text-[11px] font-bold text-slate-200 line-clamp-1 leading-snug">
                    {inq.title}
                  </h5>

                  <div className="flex items-center justify-between text-[9px] text-slate-400 pt-0.5">
                    <span>의뢰: {inq.applicant} ({inq.affiliation.split(' ')[0]})</span>
                    <span className="font-semibold text-emerald-400">{inq.status.split(' ').slice(-1)[0]}</span>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-[8px] text-slate-500">
                      <span>심사 진행률</span>
                      <span>{inq.progress}%</span>
                    </div>
                    <div className="h-1 bg-slate-950 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full transition-all duration-1000"
                        style={{ width: `${inq.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Immediate inquiry state triggering button */}
                  <button
                    onClick={() => onSelectTicket(inq.ticketId)}
                    className="w-full mt-2 py-1 bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/20 rounded-lg text-[9px] font-extrabold flex items-center justify-center gap-1 transition-all"
                  >
                    <CheckCircle2 className="h-2.5 w-2.5" />
                    <span>상세 트래킹 보드로 즉시 로드</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 p-4">
            <AlertCircle className="h-6 w-6 text-slate-600 mb-2" />
            <p className="text-[11px]">왼쪽 한반도 지도에서 원전 사이트를 선택하시면</p>
            <p className="text-[9px] mt-0.5">진행 중인 실시간 기술 문의 현황을 보실 수 있습니다.</p>
          </div>
        )}

        <div className="text-[8px] text-slate-600 mt-2 text-left border-t border-slate-900 pt-2 flex justify-between items-center">
          <span>* 지도 마커 클릭 시 해당 원전으로 이동합니다</span>
          <span className="text-blue-500 font-bold">실시간 인맵 관제망 작동 중</span>
        </div>
      </div>
    </div>
  );
}
