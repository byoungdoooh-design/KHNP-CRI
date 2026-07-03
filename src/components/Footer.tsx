import React from 'react';
import { ShieldAlert, Landmark, Phone, HeartHandshake, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top brand rows & Safety pledge */}
        <div className="flex flex-col md:flex-row items-stretch justify-between gap-8 pb-10 border-b border-slate-900">
          
          {/* Brand block */}
          <div className="space-y-4 max-w-md">
            <div className="flex items-center space-x-3">
              <div className="h-9 w-9 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-md shadow-blue-500/10">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-white tracking-wide uppercase">
                  KOREA HYDRO & NUCLEAR POWER CO., LTD
                </h3>
                <h2 className="text-base font-bold text-blue-400 mt-0.5">
                  한국수력원자력 중앙연구원 계속운전연구소
                </h2>
              </div>
            </div>
            
            <p className="text-xs text-slate-500 leading-relaxed font-normal">
              한국수력원자력 중앙연구원 계속운전연구소는 설계수명이 만료된 원자력발전소의 주기적안전성평가(PSR) 고도화, 경년열화 및 방사선환경영향 진단을 선도하는 국가적 중추 연구기관입니다.
            </p>
          </div>

          {/* Safety Slogan Banner */}
          <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800/80 flex flex-col justify-center max-w-sm">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs">
              <ShieldAlert className="h-4 w-4 shrink-0 animate-bounce" />
              <span>안전 최우선 경영 방침 (Safety First)</span>
            </div>
            <p className="text-xs text-slate-300 mt-2 font-medium leading-relaxed">
              "원자력 발전의 최선봉 핵심 가치는 타협 없는 안전입니다. 철저한 기술 심사와 고정밀 공학 검증으로 국민 신뢰 100%를 실현하겠습니다."
            </p>
          </div>

        </div>

        {/* Mid grid links & technical specifics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10 text-xs">
          
          {/* Access addresses */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">소재지 안내</h4>
            <address className="not-italic space-y-1.5 text-slate-500">
              <p>본원: 대전광역시 유성구 유성대로1312번길 70</p>
              <p>한국수력원자력 중앙연구원 계속운전연구소</p>
              <p>우편번호: 34101</p>
            </address>
          </div>

          {/* Core Contacts */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">연구소 대표 연락처</h4>
            <ul className="space-y-1.5 text-slate-500">
              <li className="flex items-center gap-2">
                <Phone className="h-3 w-3 text-blue-400" />
                <span>대표전화: 042-870-5114</span>
              </li>
              <li>공용 팩스: 042-870-5119</li>
              <li>학술교류 및 기술협정: tech_cri@khnp.co.kr</li>
            </ul>
          </div>

          {/* Institutional Regulations */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">관련 법령 및 규제 기관</h4>
            <ul className="space-y-1.5 text-slate-500">
              <li>원자력안전법 제20조의2 (계속운전)</li>
              <li>원안위 고시 제2023-14호 (경년열화)</li>
              <li>Nuclear Safety and Security Commission (NSSC)</li>
              <li>Korea Institute of Nuclear Safety (KINS)</li>
            </ul>
          </div>

          {/* External Links */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">기관 주요 사이트</h4>
            <ul className="space-y-1.5 text-slate-500">
              <li><a href="https://www.khnp.co.kr" target="_blank" rel="noreferrer" className="hover:text-blue-400">한국수력원자력(주) 공식 포털</a></li>
              <li><a href="https://cri.khnp.co.kr" target="_blank" rel="noreferrer" className="hover:text-blue-400">한수원 중앙연구원 포털</a></li>
              <li><a href="https://www.nssc.go.kr" target="_blank" rel="noreferrer" className="hover:text-blue-400">원자력안전위원회</a></li>
              <li><a href="https://www.kins.re.kr" target="_blank" rel="noreferrer" className="hover:text-blue-400">한국원자력안전기술원</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyrights row */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-600 font-medium">
          <div>
            <p>© {currentYear} KOREA HYDRO & NUCLEAR POWER CO., LTD - CENTRAL RESEARCH INSTITUTE. All Rights Reserved.</p>
            <p className="mt-1">Designed & built for Continuing Operation Research Institute in AI Studio.</p>
          </div>

          {/* Standard privacy links */}
          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer">개인정보처리방침</span>
            <span className="hover:text-white cursor-pointer">이메일무단수집거부</span>
            <span className="hover:text-white cursor-pointer">보안지침사항</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
