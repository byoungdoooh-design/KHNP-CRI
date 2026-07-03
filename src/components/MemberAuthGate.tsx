import React, { useState } from 'react';
import { Shield, User, Hash, Mail, Loader2, CheckCircle2, Lock, AlertTriangle } from 'lucide-react';
import { verifyMember } from '../lib/workspace';

interface MemberAuthGateProps {
  onVerified: (userData: { name: string; empId: string; email: string }) => void;
}

export default function MemberAuthGate({ onVerified }: MemberAuthGateProps) {
  const [name, setName] = useState('');
  const [empId, setEmpId] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !empId.trim() || !email.trim()) {
      setError('모든 항목(성명, 사번, 이메일)을 채워 주세요.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await verifyMember(name, empId, email);
      if (result.success) {
        setSuccess(true);
        // Delay slightly for premium feedback animation
        setTimeout(() => {
          const userData = {
            name: name.trim(),
            empId: empId.trim(),
            email: email.trim(),
            verifiedAt: new Date().toISOString()
          };
          localStorage.setItem('khnp_verified_member', JSON.stringify(userData));
          onVerified(userData);
        }, 1200);
      } else {
        setError(result.error || '회원 정보를 찾을 수 없습니다.');
      }
    } catch (err: any) {
      setError(err.message || '인증 과정 중 일시적인 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="member-auth-gate" className="min-h-screen w-full flex items-center justify-center bg-slate-950 text-white relative overflow-hidden px-4 py-12">
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="w-full max-w-lg bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-slate-800/80 shadow-2xl p-8 sm:p-10 relative z-10 transition-all duration-300">
        
        {/* Brand Header */}
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-400 mb-2">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
            계속운전연구소 포털 접속 인증
          </h1>
          <p className="text-xs text-slate-400 font-medium max-w-sm mx-auto leading-relaxed">
            본 시스템은 계속운전연구소 인프라 보안 수칙에 따라 사전에 등록된 승인된 인원만 접근이 가능합니다.
          </p>
        </div>

        {success ? (
          /* Verification Success Screen */
          <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center animate-fadeIn">
            <div className="p-4 bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30 animate-bounce">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h2 className="text-xl font-bold text-white">인증이 성공적으로 완료되었습니다!</h2>
            <p className="text-xs text-slate-400">안전하고 정밀한 계속운전 관리 시스템에 로그인하는 중입니다...</p>
          </div>
        ) : (
          /* Form Screen */
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Input - Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-blue-400" />
                <span>성명</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError(null);
                }}
                placeholder="성명을 입력하세요 (예: 홍길동)"
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>

            {/* Input - Employee ID */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Hash className="h-3.5 w-3.5 text-blue-400" />
                <span>사번 (6자리 이상)</span>
              </label>
              <input
                type="text"
                required
                value={empId}
                onChange={(e) => {
                  setEmpId(e.target.value);
                  setError(null);
                }}
                placeholder="사번을 입력하세요 (예: 234567)"
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-mono"
              />
            </div>

            {/* Input - Email */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-blue-400" />
                <span>이메일 주소</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                placeholder="이메일 주소를 입력하세요 (예: hgdhong@khnp.co.kr)"
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3.5 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-xl flex items-start gap-2 text-xs animate-shake">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <p className="font-bold">인증에 실패했습니다.</p>
                  <p className="text-[11px] text-rose-300/80 mt-0.5">{error}</p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-blue-800 disabled:to-indigo-800 text-white rounded-xl py-3.5 text-sm font-bold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-200 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>회원 명부 검증 중...</span>
                </>
              ) : (
                <span>보안 인증 및 포털 접속</span>
              )}
            </button>
          </form>
        )}

        {/* Info Box */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 text-[10px] text-slate-500 leading-normal space-y-2">
          <p className="font-bold text-slate-400 flex items-center gap-1">
            <Shield className="h-3 w-3 text-blue-500" />
            <span>가이드 및 공지사항:</span>
          </p>
          <ul className="list-disc pl-3.5 space-y-1 text-[10px]">
            <li>접속하려는 정보는 한수원 관리자 공유 스프레드시트의 <strong>'member' 탭</strong> 데이터와 100% 완벽히 일치해야 접속이 허용됩니다. (B열: 성명, C열: 사번, D열: 이메일)</li>
            <li>새로운 사용자를 등록하려면 원전 기술 게시판 관리자 페이지에서 <strong>'member' 탭</strong>에 해당 인원의 성명, 사번, 이메일을 추가해 주시기 바랍니다.</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
