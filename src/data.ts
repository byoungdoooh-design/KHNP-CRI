import { TimelineItem, OrgNode, ResearchCard, ProjectItem, AchievementItem, NoticeItem, PartnerLogo } from './types';

export const timelineData: TimelineItem[] = [
  {
    id: 't1',
    year: '1995 - 2005',
    title: '원전 경년열화 및 수명평가 원천기술 개발',
    description: '원격 감시 시험기 도입 및 대한민국 고유의 응력부식균열(SCC) 분석 코드 기본형 구축',
    category: 'milestone'
  },
  {
    id: 't2',
    year: '2007',
    title: '고리 1호기 계속운전 기술심사 지원',
    description: '국내 최초 계속운전 안전성 평가 수행 및 규제기관(KINS) 기술 검증 완벽 대응',
    category: 'safety'
  },
  {
    id: 't3',
    year: '2015',
    title: '월성 1호기 계속운전 인허가 기술 확보',
    description: '중수로 원전 압력관 크리프 및 수명평가 기술 표준 개발을 통한 계속운전 인허가 지원',
    category: 'standards'
  },
  {
    id: 't4',
    year: '2022 - 2023',
    title: '2세대 원전(고리2,3,4호기 및 한빛1,2호기) 계속운전 본격 착수',
    description: '주기적안전성평가서(PSR) 작성 완료 및 규제기관 제출, 최첨단 수명 연장 공학 평가법 전면 적용',
    category: 'safety'
  },
  {
    id: 't5',
    year: '2024 - 2025',
    title: 'AI 기반 디지털 계속운전 평가 플랫폼 개발',
    description: '거대언어모델(LLM) 기반 기술문서 자동 정합성 분석 및 경년열화 예측 알고리즘 정식 도입',
    category: 'innovation'
  },
  {
    id: 't6',
    year: '2026',
    title: '글로벌 최고 수준의 계속운전 전문 연구소 도약',
    description: '글로벌 원전 시장 수출용 계속운전 안전성 공학 검증 체계 고도화 및 탄소중립 실현 기여',
    category: 'milestone'
  }
];

export const orgData: OrgNode[] = [
  {
    id: 'org1',
    name: '소장 (Director)',
    title: '계속운전연구소 총괄',
    description: '연구소 연구 총괄, 산학연 대외 협력 및 경영 계획 수립'
  },
  {
    id: 'org2',
    name: '주기적안전성평가부 (PSR Department)',
    title: '원전 안전성 총괄 평가',
    description: 'IAEA 안전 가이드라인에 따른 14개 안전성 분야 종합 평가, 계속운전 인허가 문서 검토 및 규제 기관 대응 업무',
    parentId: 'org1'
  },
  {
    id: 'org3',
    name: '설비열화연구부 (Degradation Assessment Dept.)',
    title: '주요 경년열화 메커니즘 분석',
    description: '원자로 용기 중성자 조사취화 감시시험, 응력부식균열 수명 예측, 금속 및 콘크리트 구조물 기계적 건전성 검증',
    parentId: 'org1'
  },
  {
    id: 'org4',
    name: '계통수명관리부 (System Lifespan Management Dept.)',
    title: '설비 수명 평가 및 수명 연장 기술',
    description: '발전기, 변압기, 주배관 등 기계·전기·계측 설비의 최첨단 수명 평가 및 고장 원인 분석을 통한 교체 기준 정립',
    parentId: 'org1'
  },
  {
    id: 'org5',
    name: '방사선환경영향평가부 (Radiation Impact Assessment Dept.)',
    title: '주변 환경 및 선량 영향 검증',
    description: '최신 전산 시뮬레이션을 활용한 온배수 및 방사성 기체/액체 물질 확산 예측, 주변 주민 선량 영향 신뢰성 검증',
    parentId: 'org1'
  }
];

export const researchCards: ResearchCard[] = [
  {
    id: 'res1',
    title: '주기적안전성평가(PSR) 최적화',
    subtitle: '국제 표준 기반 원전 안전 종합 진단',
    description: '가동 원전의 물리적 상태, 경년열화, 안전 분석, 기기 검증 등 14개 핵심 안전 요소를 국제원자력기구(IAEA) 기준에 맞게 평가하고 안전 마진을 입증합니다.',
    details: [
      'IAEA 최신 Safety Standard 완벽 반영',
      '경년열화평가(TLAA) 고도화 및 기기 신뢰도 분석',
      '설비 잔존수명 및 계속운전 타당성 다각도 검토'
    ]
  },
  {
    id: 'res2',
    title: 'AI 기반 평가 효율화',
    subtitle: '디지털 혁신을 통한 평가 기간 단축 및 안전 보증',
    description: '인공지능과 거대언어모델(LLM) 기술을 적용하여 수만 쪽에 달하는 계속운전 평가서 및 참조 문서를 고속 분석하고 정합성을 자동 검증하는 특허 솔루션을 운영합니다.',
    details: [
      '수십 년 누적된 비정형 기술 문서 자동 의미 검색',
      '설비 속성 자동 맵핑으로 수작업 검토 오류 99.5% 제거',
      '계속운전 기술심사 준비 소요 시간 최대 40% 절감'
    ],
    isHighlighted: true
  },
  {
    id: 'res3',
    title: '설비 열화 관리 및 수명 평가',
    subtitle: '원전 주요 핵심 기기의 신뢰성 보증',
    description: '고온·고압·방사선 환경에서 장기간 운전되는 원자로 용기, 증기발생기, 가압기 및 제어봉 구동장치 등 핵심 금속 및 콘크리트 부품의 열화 특성을 과학적으로 검증합니다.',
    details: [
      '원자로 압력용기 감시시험(Surveillance Test) 및 중성자 취화 거동 예측',
      '응력부식균열(SCC) 및 마모·부식 정밀 진단 알고리즘',
      '3D 비파괴 검사 데이터를 활용한 고정밀 잔존수명 계산'
    ]
  },
  {
    id: 'res4',
    title: '방사선 환경 영향 평가',
    subtitle: '주변 주민 및 생태계 안심 보증',
    description: '계속운전 예정 원전의 정상 운전 및 가상 사고 시나리오 조건에서 방사성 물질의 대기 및 해양 확산 경로를 과학적으로 시뮬레이션하여 최상의 환경 안전성을 증명합니다.',
    details: [
      '3D 유체역학 기반 정밀 기상 및 해류 방사성 핵종 확산 평가',
      '최신 국제 방사선 방호위원회(ICRP 103) 권고 적용 선량 평가',
      '주민 환경 보고서 및 환경 영향 평가서 인허가 승인 대응'
    ]
  }
];

export const projectData: ProjectItem[] = [
  {
    id: 'p1',
    name: '2세대 계속운전 대상 원전(고리 2호기) 경년열화 안전성 평가 검증 용역',
    period: '2022.03 ~ 2024.12',
    client: '한국수력원자력(주)',
    status: '완료',
    category: '경년열화평가'
  },
  {
    id: 'p2',
    name: '지능형 생성 AI 기반 원전 계속운전 기술 문서 실시간 검증 시스템 개발',
    period: '2023.08 ~ 2025.07',
    client: '과학기술정보통신부',
    status: '진행중',
    category: 'AI 융합연구'
  },
  {
    id: 'p3',
    name: '원자로 압력용기용 레이저 유도 크랙 복구 및 재료 건전성 검증 기술 실증',
    period: '2024.01 ~ 2026.12',
    client: '산업통상자원부',
    status: '진행중',
    category: '설비수명관리'
  },
  {
    id: 'p4',
    name: '계속운전 시 해양 확산 수치 모델의 고정밀 보정 및 주민 피폭선량 평가',
    period: '2023.02 ~ 2025.01',
    client: '한국수력원자력(주)',
    status: '완료',
    category: '환경영향평가'
  },
  {
    id: 'p5',
    name: '한울 1, 2호기 계속운전 주기적안전성평가(PSR) 종합 심사 기술 지원',
    period: '2024.05 ~ 2026.04',
    client: '한국수력원자력(주)',
    status: '진행중',
    category: 'PSR최적화'
  },
  {
    id: 'p6',
    name: '원전 금속 재료 경년 피로 누적 모니터링 디지털 트윈 솔루션 상용화 개발',
    period: '2025.01 ~ 2027.12',
    client: '한국에너지기술평가원',
    status: '진행중',
    category: '설비수명관리'
  }
];

export const paperData: AchievementItem[] = [
  {
    id: 'pa1',
    title: '딥러닝 모델을 활용한 가압경수로 압력용기 헤드 크랙 예측 거동 분석',
    author: '김철수, 박민호, 이준혁',
    date: '2025.04',
    category: 'Nuclear Engineering and Design (SCIE)',
    tags: ['AI 예측', '압력용기 크랙', '가압경수로']
  },
  {
    id: 'pa2',
    title: '계속운전에 따른 ICRP 103 권고안 기반 대기 방사성 물질 주민 피폭량 변동성 연구',
    author: '정우성, 최영민',
    date: '2024.11',
    category: '대한방사선방어학회지 (KCI)',
    tags: ['ICRP 103', '주민선량평가', '환경방사선']
  },
  {
    id: 'pa3',
    title: '중성자 조사취화 손상 감시시험편의 초음파 기반 비파괴 건전성 정밀 정량화 기술',
    author: '한태웅, 김지호',
    date: '2025.02',
    category: 'Journal of Nuclear Materials (SCIE)',
    tags: ['조사취화', '비파괴 검사', '감시시험']
  },
  {
    id: 'pa4',
    title: '원자력 발전소 주요 전기케이블의 폴리머 열화 거동 분석 및 잔존 유효 수명 정립',
    author: '이영희, 박상우',
    date: '2024.08',
    category: 'IEEE Transactions on Dielectrics (SCIE)',
    tags: ['전기케이블', '폴리머 열화', '수명평가']
  }
];

export const patentData: AchievementItem[] = [
  {
    id: 'pat1',
    title: '거대언어모델(LLM)을 활용한 원전 계속운전 평가서 정합성 자동 검증 시스템 및 방법',
    author: '계속운전연구소 AI 융합팀',
    date: '2025.01 (등록 완료)',
    category: '대한민국 특허청',
    tags: ['특허 등록', 'LLM 정합성', '디지털 검증']
  },
  {
    id: 'pat2',
    title: '원자로 헤드 용접부 미세 균열 방지 및 보강을 위한 친환경 합금 레이저 증착 기법',
    author: '설비열화연구부 핵심재료연구실',
    date: '2024.09 (등록 완료)',
    category: '대한민국 특허청',
    tags: ['용접 균열 방지', '레이저 클래딩', '소재 기술']
  },
  {
    id: 'pat3',
    title: '조사 취화된 원자로 압력용기의 연성-취성 천이온도 실시간 평가 장치',
    author: '계통수명관리부 신뢰성평가팀',
    date: '2024.06 (등록 완료)',
    category: '미국 특허청 (USPTO)',
    tags: ['미국 특허', '천이온도 측정', '압력용기']
  },
  {
    id: 'pat4',
    title: '원전 주변 3차원 유체-지형 통합 방사성 물질 확산 다중 채널 알림 경보 방법',
    author: '방사선환경영향평가부 재해방지연구실',
    date: '2025.03 (출원 완료)',
    category: '대한민국 특허청',
    tags: ['특허 출원', '3D 확산 모델링', '대기 방사선']
  }
];

export const pmpSteps = [
  {
    step: '01',
    title: '요구 요건 분석 & 범위 정의',
    subtitle: 'Scope Management',
    description: '규제 지침(원자력안전법 제26조의2) 및 IAEA 가이드라인을 바탕으로 주요 검토 핵심 기기 및 설비 범위를 식별 및 표준화합니다.'
  },
  {
    step: '02',
    title: '일정 및 품질 기준 기획',
    subtitle: 'Schedule & Quality Planning',
    description: '품질 보증(QA) 계획서 수립, 경년열화 및 안전성 분석 마일스톤 설계, 공학적 타당성 검토 프로세스 공기 산정 및 표준 템플릿 개발.'
  },
  {
    step: '03',
    title: '고도 분석 및 AI 교차 검증',
    subtitle: 'Execution & Hybrid Quality Check',
    description: '열화 진단 시뮬레이션, 유체역학 확산 예측과 더불어 개발된 정밀 검증 AI 모델을 통하여 수만 페이지 보고서의 내부 오류 및 비합치 사항 사전 교정.'
  },
  {
    step: '04',
    title: '인허가 통제 & 피드백 완결',
    subtitle: 'Regulatory Control & Closing',
    description: '규제 기관(원안위/KINS)의 보완 요구 사항 및 기술 심의 질의를 품질 관리 도구(WBS, Issue Tracker)에 등재하고 철저히 보완 완료하여 최종 합격을 보증.'
  }
];

export const noticeData: NoticeItem[] = [
  {
    id: 'n1',
    title: '2026년도 상반기 원전 계속운전 기술 표준 산학연 공동 심포지엄 개최 안내',
    date: '2026-06-25',
    views: 142,
    author: '학술협력팀',
    isImportant: true,
    content: '계속운전연구소에서 주관하는 2026년도 상반기 원전 계속운전 기술 표준 산학연 공동 심포지엄이 대전 유성구 중앙연구원 대강당에서 개최됩니다. 산학연 관계자 여러분의 많은 참여 바랍니다. 일시: 2026년 7월 15일.'
  },
  {
    id: 'n2',
    title: '[공고] AI 기반 계속운전 기술문서 신뢰성 평가 파일럿 소프트웨어 검증 대상 기업 공모',
    date: '2026-06-20',
    views: 95,
    author: 'AI융합기획부',
    isImportant: true,
    content: '당 연구소가 개발 중인 인공지능 기반 원전 계속운전 보고서 검토 자동화 소프트웨어의 현장 실증 파일럿 사업에 참여할 역량 있는 IT 및 원자력 엔지니어링 기업을 모집합니다.'
  },
  {
    id: 'n3',
    title: '월성원자력본부 가동원전 중수로 계속운전 환경영향평가서 초안 공청회 결과 공지',
    date: '2026-06-14',
    views: 210,
    author: '방사선환경영향부',
    content: '가동원전 중수로 계속운전에 관한 방사선환경영향평가서 초안과 관련하여 지자체 주민분들을 모시고 안전성 보장 대책을 투명하게 설명해드린 공청회 결과 및 주요 질의 답변 자료를 첨부 배포합니다.'
  },
  {
    id: 'n4',
    title: '계속운전연구소 주요 핵심 기기 경년열화 진단 실증 챔버실 인프라 정기 점검 일정',
    date: '2026-06-10',
    views: 78,
    author: '인프라관리팀',
    content: '고온고압 응력부식균열 실증 및 조사취화 정밀 감시 분석 장비가 위치한 3 실험동 연구시설 정기 안전 점검을 6월 15일부터 18일까지 진행하오니 연구원들께서는 사용 일정을 조정해 주시기 바랍니다.'
  },
  {
    id: 'n5',
    title: '[보도자료] 계속운전연구소, AI 활용 PSR 자동 심사 기술 세계원자력학회(ANS) 우수 논문 선정',
    date: '2026-05-28',
    views: 312,
    author: '기획조정팀',
    content: '본 연구소 AI 융합팀에서 게재한 "LLM 모델을 활용한 PSR 기술 정합성 고속 추출 모델" 연구가 미국 원자력학회(ANS) 최고 혁신 우수 발표 기술로 선정되어 대한민국 원전 디지털 안전 기술의 위상을 알렸습니다.'
  }
];

export const partnerLogos: PartnerLogo[] = [
  { id: 'p_kaist', name: 'KAIST 원자력공학과', type: 'university' },
  { id: 'p_snu', name: '서울대학교 원자력시스템공학', type: 'university' },
  { id: 'p_postech', name: '포항공과대학교 신소재연구소', type: 'university' },
  { id: 'p_kins', name: 'KINS 한국원자력안전기술원', type: 'institute' },
  { id: 'p_kaeri', name: 'KAERI 한국원자력연구원', type: 'institute' },
  { id: 'p_kings', name: 'KINGS 국제원자력대학원대학교', type: 'university' },
  { id: 'p_hanyang', name: '한양대학교 원자력안전공학', type: 'university' },
  { id: 'p_khu', name: '경희대학교 원자로물리실실', type: 'university' }
];
