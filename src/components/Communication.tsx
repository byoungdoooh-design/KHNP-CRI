import React, { useState } from 'react';
import { noticeData, partnerLogos } from '../data';
import { NoticeItem, InquiryFormData } from '../types';
import { Network, PhoneCall, FileText, Send, CheckCircle2, ChevronRight, Search, X, Mail, Landmark, Building2, School } from 'lucide-react';

export default function Communication() {
  // Notices states
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);
  const [noticeSearch, setNoticeSearch] = useState('');
  
  // Q&A Form states
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    affiliation: '',
    contact: '',
    email: '',
    title: '',
    content: ''
  });
  const [formErrors, setFormErrors] = useState<Partial<InquiryFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  // Filter notices based on search query
  const filteredNotices = noticeData.filter(notice => 
    notice.title.toLowerCase().includes(noticeSearch.toLowerCase()) ||
    notice.content.toLowerCase().includes(noticeSearch.toLowerCase()) ||
    notice.author.toLowerCase().includes(noticeSearch.toLowerCase())
  );

  // Validate form
  const validateForm = (): boolean => {
    const errors: Partial<InquiryFormData> = {};
    if (!formData.name.trim()) errors.name = '이름을 입력해 주세요.';
    if (!formData.affiliation.trim()) errors.affiliation = '소속 기관명을 입력해 주세요.';
    
    // Simple contact validation
    if (!formData.contact.trim()) {
      errors.contact = '연락처를 입력해 주세요.';
    } else if (!/^[0-9\-+() ]+$/.test(formData.contact)) {
      errors.contact = '올바른 연락처 형식이 아닙니다.';
    }

    // Simple email validation
    if (!formData.email.trim()) {
      errors.email = '이메일 주소를 입력해 주세요.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = '올바른 이메일 주소 형식이 아닙니다.';
    }

    if (!formData.title.trim()) errors.title = '문의 제목을 입력해 주세요.';
    if (!formData.content.trim()) errors.content = '문의 상세 내용을 입력해 주세요.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof InquiryFormData]) {
      setFormErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate server request
    setTimeout(() => {
      setIsSubmitting(false);
      const ticketId = `KHNP-CRI-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedTicket(ticketId);
      
      // Save to localStorage so it can act like a mock sent inbox
      const currentInquiries = JSON.parse(localStorage.getItem('khnp_inquiries') || '[]');
      currentInquiries.push({ ...formData, ticketId, date: new Date().toISOString() });
      localStorage.setItem('khnp_inquiries', JSON.stringify(currentInquiries));

      // Reset form
      setFormData({
        name: '',
        affiliation: '',
        contact: '',
        email: '',
        title: '',
        content: ''
      });
    }, 1200);
  };

  return (
    <section id="communication" className="py-24 bg-slate-50 text-slate-900 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 bg-blue-100/60 rounded-full border border-blue-200">
            Network & Communication
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-4 tracking-tight">
            소통과 협력
          </h2>
          <div className="h-1.5 w-16 bg-blue-600 mx-auto mt-4 rounded-full" />
          <p className="text-base sm:text-lg text-slate-600 mt-6 font-medium leading-relaxed">
            원전 업계 최고의 규제 대책 마련 및 차세대 인재 양성을 위하여 산·학·연 유기적 소통망을 유지합니다.
          </p>
        </div>

        {/* Top Split Layout: Notice Board & Industry-Academia Partners */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20">
          
          {/* 1. Notice Board (공지사항) - Left Column 7 cols */}
          <div id="notice-board-container" className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-200 mb-6 gap-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-950 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span>연구소 주요 공지사항</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">계속운전 추진 지침 고시 및 학술 세미나 소식</p>
                </div>

                {/* Search in notices */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="공지 검색..."
                    value={noticeSearch}
                    onChange={(e) => setNoticeSearch(e.target.value)}
                    className="w-full sm:w-48 pl-8 pr-4 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                  <Search className="absolute left-2.5 top-2.5 h-3 w-3 text-slate-400" />
                </div>
              </div>

              {/* List of Notices */}
              <div className="divide-y divide-slate-100">
                {filteredNotices.length > 0 ? (
                  filteredNotices.map((notice) => (
                    <div
                      key={notice.id}
                      onClick={() => setSelectedNotice(notice)}
                      className="py-4 hover:bg-slate-50 px-2 rounded-lg cursor-pointer transition-colors flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          {notice.isImportant && (
                            <span className="text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.2 rounded">
                              필독
                            </span>
                          )}
                          <span className="text-xs text-slate-400 font-mono">{notice.date}</span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-950 hover:text-blue-600 transition-colors line-clamp-1">
                          {notice.title}
                        </h4>
                      </div>
                      <span className="text-xs text-slate-400 font-semibold font-mono whitespace-nowrap hidden sm:block">
                        조회 {notice.views}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="py-8 text-center text-xs text-slate-500">검색 조건과 일치하는 공지사항이 없습니다.</p>
                )}
              </div>
            </div>

            {/* Total count indicator */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400">
              <span>총 {noticeData.length}건의 안내사항 수록</span>
              <span className="font-semibold text-blue-600">공식 소식지 신청하기 →</span>
            </div>
          </div>

          {/* 2. Industry-Academia Cooperation (산학연 협력) - Right Column 5 cols */}
          <div id="partners-container" className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="pb-4 border-b border-slate-200 mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-slate-950 flex items-center gap-2">
                  <Network className="h-5 w-5 text-blue-600" />
                  <span>산학연 대외 협력 인프라</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">안전 평가 코드 공동 검증 및 고급 연구를 수행하는 협력 기관</p>
              </div>

              {/* Grid of Partner Badges (Instead of blank generic logos, beautiful styled high contrast vector cards!) */}
              <div className="grid grid-cols-2 gap-3">
                {partnerLogos.map((partner) => (
                  <div
                    key={partner.id}
                    className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-white hover:border-blue-500/30 hover:shadow-sm transition-all text-center flex flex-col items-center justify-center space-y-1"
                  >
                    {partner.type === 'university' ? (
                      <School className="h-4 w-4 text-blue-600" />
                    ) : (
                      <Building2 className="h-4 w-4 text-emerald-600" />
                    )}
                    <span className="text-xs font-bold text-slate-900 leading-tight">
                      {partner.name.split(' ')[0]}
                    </span>
                    <span className="text-[9px] text-slate-400 font-medium">
                      {partner.name.substring(partner.name.indexOf(' ') + 1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 text-center leading-relaxed">
              정부 출연 연구소 및 대전 대덕특구 공공기관 간의 긴밀한 기술 교류 협정을 맺고 원전 수명 만료 전 인허가 완결 기술을 확보하고 있습니다.
            </div>
          </div>
        </div>

        {/* 3. Technical Inquiry Q&A Form Component */}
        <div id="qna-section" className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          
          {/* Form left info banner - 4 cols */}
          <div className="lg:col-span-4 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="inline-flex items-center space-x-1.5 bg-blue-600/30 text-blue-300 border border-blue-500/20 px-3 py-1 rounded-full text-xs font-bold">
                <PhoneCall className="h-3 w-3" />
                <span>TECHNICAL Q&A PORTAL</span>
              </span>
              
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white pt-2">
                계속운전 기술 문의 및<br />연구 교류 의뢰
              </h3>
              
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                주기적안전성평가(PSR), 설비 피로 수명 해석, AI 정합성 자동화 솔루션 등에 대해 기술 전수 및 컨설팅 문의를 주시면 전문 선임 연구원이 직접 친절히 안내해 드립니다.
              </p>
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-800 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                <span>기술자문 이메일: tech_cri@khnp.co.kr</span>
              </p>
              <p className="flex items-center gap-2">
                <Landmark className="h-4 w-4 text-blue-400 shrink-0" />
                <span>한수원(주) 중앙연구원 계속운전연구소 기술위원회</span>
              </p>
            </div>
          </div>

          {/* Form fields input area - 8 cols */}
          <div className="lg:col-span-8 p-8 sm:p-10">
            {submittedTicket ? (
              /* Success Submission Feedback screen */
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-10 animate-scaleUp">
                <div className="h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border-4 border-emerald-100 shadow-sm">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                
                <div>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                    기술 자문 및 문의 접수 완료
                  </h4>
                  <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
                    귀하의 정보와 문의 사항이 성공적으로 수집되어 계속운전연구소 기술심의 위원회 담당 연구원에게 전달되었습니다.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 w-full max-w-sm text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">문의 고유 티켓 ID:</span>
                    <span className="font-mono font-bold text-blue-600">{submittedTicket}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">답변 처리 기한:</span>
                    <span className="font-bold text-slate-900">영업일 기준 평균 48시간 이내</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">접수 분류:</span>
                    <span className="font-semibold text-slate-700">원자력 공학 및 계속운전 기술 교류</span>
                  </div>
                </div>

                <button
                  onClick={() => setSubmittedTicket(null)}
                  className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors"
                >
                  새로 문의 작성하기
                </button>
              </div>
            ) : (
              /* Core Form markup */
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div>
                    <label htmlFor="qna-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      의뢰인 성함 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="qna-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="홍길동"
                      className={`w-full px-4 py-2 text-sm rounded-lg border ${
                        formErrors.name ? 'border-rose-400 focus:ring-rose-500/20' : 'border-slate-300 focus:ring-blue-500/20'
                      } focus:outline-none focus:ring-2 focus:border-blue-500`}
                    />
                    {formErrors.name && (
                      <p className="text-[10px] text-rose-500 font-bold mt-1">{formErrors.name}</p>
                    )}
                  </div>

                  {/* Affiliation field */}
                  <div>
                    <label htmlFor="qna-affiliation" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      소속 기관 / 부서 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="qna-affiliation"
                      name="affiliation"
                      value={formData.affiliation}
                      onChange={handleInputChange}
                      placeholder="대한대학교 원자력안전연구실"
                      className={`w-full px-4 py-2 text-sm rounded-lg border ${
                        formErrors.affiliation ? 'border-rose-400 focus:ring-rose-500/20' : 'border-slate-300 focus:ring-blue-500/20'
                      } focus:outline-none focus:ring-2 focus:border-blue-500`}
                    />
                    {formErrors.affiliation && (
                      <p className="text-[10px] text-rose-500 font-bold mt-1">{formErrors.affiliation}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Contact Number field */}
                  <div>
                    <label htmlFor="qna-contact" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      연락처 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="qna-contact"
                      name="contact"
                      value={formData.contact}
                      onChange={handleInputChange}
                      placeholder="010-1234-5678"
                      className={`w-full px-4 py-2 text-sm rounded-lg border ${
                        formErrors.contact ? 'border-rose-400 focus:ring-rose-500/20' : 'border-slate-300 focus:ring-blue-500/20'
                      } focus:outline-none focus:ring-2 focus:border-blue-500`}
                    />
                    {formErrors.contact && (
                      <p className="text-[10px] text-rose-500 font-bold mt-1">{formErrors.contact}</p>
                    )}
                  </div>

                  {/* Email address field */}
                  <div>
                    <label htmlFor="qna-email" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      이메일 주소 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="qna-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="user@example.com"
                      className={`w-full px-4 py-2 text-sm rounded-lg border ${
                        formErrors.email ? 'border-rose-400 focus:ring-rose-500/20' : 'border-slate-300 focus:ring-blue-500/20'
                      } focus:outline-none focus:ring-2 focus:border-blue-500`}
                    />
                    {formErrors.email && (
                      <p className="text-[10px] text-rose-500 font-bold mt-1">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Inquiry Title */}
                <div>
                  <label htmlFor="qna-title" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    문의 제목 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="qna-title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="계속운전 PSR 평가용 인공지능 매핑 코드 제안 의뢰"
                    className={`w-full px-4 py-2 text-sm rounded-lg border ${
                      formErrors.title ? 'border-rose-400 focus:ring-rose-500/20' : 'border-slate-300 focus:ring-blue-500/20'
                    } focus:outline-none focus:ring-2 focus:border-blue-500`}
                  />
                  {formErrors.title && (
                    <p className="text-[10px] text-rose-500 font-bold mt-1">{formErrors.title}</p>
                  )}
                </div>

                {/* Inquiry Content */}
                <div>
                  <label htmlFor="qna-content" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    상세 문의 내용 <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="qna-content"
                    name="content"
                    rows={5}
                    value={formData.content}
                    onChange={handleInputChange}
                    placeholder="계속운전 주기적안전성평가 가이드라인에 근거한 자동 정합성 분석 협력 방안에 대해 학술 자문을 신청하고자 합니다. 구체적인 협정 절차와 기술위원회 일정이 어떻게 되는지 문의드립니다."
                    className={`w-full px-4 py-3 text-sm rounded-lg border ${
                      formErrors.content ? 'border-rose-400 focus:ring-rose-500/20' : 'border-slate-300 focus:ring-blue-500/20'
                    } focus:outline-none focus:ring-2 focus:border-blue-500`}
                  />
                  {formErrors.content && (
                    <p className="text-[10px] text-rose-500 font-bold mt-1">{formErrors.content}</p>
                  )}
                </div>

                {/* Submit Action Button */}
                <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
                  <p className="text-[10px] text-slate-400 font-medium">
                    본 문의는 한국수력원자력 보안 보안정책에 따라 암호화 처리 후 전송됩니다.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs px-6 py-3 rounded-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>전송 처리 중...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>문의 제출하기</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Notice Board Reading Modal Dialog */}
      {selectedNotice && (
        <div id="notice-modal-backdrop" className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-2xl overflow-hidden shadow-2xl animate-scaleUp">
            
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-6 flex justify-between items-start gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono tracking-wider text-blue-300 bg-slate-800 px-2.5 py-0.5 rounded">
                    ANNOUNCEMENT
                  </span>
                  {selectedNotice.isImportant && (
                    <span className="text-[10px] font-extrabold bg-rose-500 text-white px-2 py-0.2 rounded">
                      필독 공지
                    </span>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-2 leading-snug">
                  {selectedNotice.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedNotice(null)}
                className="text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-lg transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Metadata */}
            <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
              <div className="flex items-center gap-4">
                <span>작성자: <strong className="text-slate-700">{selectedNotice.author}</strong></span>
                <span>등록일: <strong className="text-slate-700">{selectedNotice.date}</strong></span>
              </div>
              <span>조회수: <strong className="text-slate-700">{selectedNotice.views}</strong></span>
            </div>

            {/* Modal Content */}
            <div className="p-6 max-h-[350px] overflow-y-auto text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              <p className="whitespace-pre-line">{selectedNotice.content}</p>
              
              <div className="mt-8 bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs text-slate-500 space-y-1.5">
                <p className="font-bold text-slate-700">📌 첨부파일 목록 및 연구원 유의사항</p>
                <p className="flex items-center gap-1.5 hover:text-blue-600 transition-colors cursor-pointer">
                  <span>📎 [안내서] 2026_계속운전_학술심포지엄_안내.pdf (1.4MB)</span>
                </p>
                <p className="flex items-center gap-1.5 hover:text-blue-600 transition-colors cursor-pointer">
                  <span>📎 [양식] 학술_초록_제출_양식_계속운전연구소.docx (45KB)</span>
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedNotice(null)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                확인 및 닫기
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
