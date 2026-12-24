/**
 * 민원서류 진단기 데이터 모델.
 *
 * 사용자가 상황(대출·이직·비자 등)을 고르면 필요한 서류 목록과
 * 서류별 발급 경로·수수료·주의사항을 보여주기 위한 정적 데이터입니다.
 *
 * 정보는 src/data/articles/ 의 글, 법령, 정부24 민원 안내에서 확인한 내용만 씁니다.
 * 확인하지 못한 수수료는 null 로 둡니다(화면에는 "기관 확인"으로 나옵니다).
 * basedOn / slug 는 근거가 되는 글의 slug, basis 는 근거 법령·공식 안내입니다.
 */

/** 이 파일 전체를 공식 자료와 마지막으로 대조한 때. 전체를 다시 대조했을 때만 바꿉니다. */
export const DOCUMENT_MAP_CHECKED_AT = '2026년 12월 23~24일';

/** 발급 경로 유형 */
export type ChannelType = 'online' | 'app' | 'kiosk' | 'counter' | 'phone';

export interface DocumentChannel {
  type: ChannelType;
  /** 채널 이름 (예: '정부24 (gov.kr)', '주민센터 창구') */
  name: string;
  /** 수수료. 글에 명시되지 않았으면 null */
  fee: string | null;
  /** 채널별 참고 사항 */
  note?: string;
  /** 이 채널 정보의 근거가 slug(대표 글) 외의 글일 때 해당 글 slug 목록 */
  basedOn?: string[];
}

export interface DocumentInfo {
  /** 대표 근거 글 slug (src/data/articles) — 서류 상세 안내로 연결 */
  slug: string;
  /** 서류명 */
  name: string;
  /** 발급 채널별 정보 */
  channels: DocumentChannel[];
  /** 유효기간 관행. 글에 명시가 없으면 null */
  validityNote: string | null;
  /** 제출처별 발급 옵션 주의사항. 글에 명시가 없으면 null */
  optionNote: string | null;
}

/** 상황별 필요 서류 참조 */
export interface SituationDocRef {
  /** DocumentInfo.slug 참조 */
  slug: string;
  /** 이 상황에서 이 서류가 필요한 이유·주의점 */
  note?: string;
  /**
   * 이 용도로는 방문해서 받아야 할 때 적습니다. 온라인 가능 서류 수에서 빠집니다.
   * - 'only': 이 용도로는 온라인 발급이 안 됨(온라인·앱 경로를 숨김)
   * - 'submit': 온라인 발급본은 확인용이고 제출용은 창구에서 신청
   */
  visit?: 'only' | 'submit';
  /** 근거 글 slug 목록 */
  basedOn: string[];
}

/** 안내글이 없는 서류. 이름과 받는 곳만 알려 줍니다 */
export interface OtherDocument {
  name: string;
  note: string;
  /** 근거 법령이나 공식 안내 */
  basis: { label: string; url: string };
}

/** 상황 안의 서브옵션 (선택 시 서류가 추가됨) */
export interface SituationOption {
  id: string;
  label: string;
  /** 이 옵션 선택 시 추가로 필요한 서류 */
  extraDocuments: SituationDocRef[];
  /** 이 옵션 선택 시 함께 준비할, 안내글이 없는 서류 */
  extraOthers?: OtherDocument[];
}

/** 서류가 아닌 절차·기한 등 상황 공통 안내 */
export interface SituationNote {
  text: string;
  basedOn: string[];
}

export interface Situation {
  id: string;
  label: string;
  description: string;
  /** 서브옵션과 무관하게 공통으로 필요한 서류. 비어 있으면 서브옵션을 골라야 결과가 나옵니다 */
  documents: SituationDocRef[];
  /** 함께 준비할, 안내글이 없는 서류 */
  others?: OtherDocument[];
  /** 서브옵션 — 선택에 따라 추가되는 서류 */
  options?: SituationOption[];
  /** 서브옵션을 고르는 질문 (없으면 기본 문구) */
  optionPrompt?: string;
  /** 서류 외 절차·기한 안내 */
  notes?: SituationNote[];
}

/** 서류별 발급 정보 */
export const documents: DocumentInfo[] = [
  {
    slug: 'resident-registration-copy',
    name: '주민등록등본',
    channels: [
      {
        type: 'online',
        name: '정부24 (gov.kr)',
        fee: '무료',
        note: '인증서 필요(간편인증 가능), PDF 저장·바로 인쇄 가능',
      },
      {
        type: 'app',
        name: '정부24 앱',
        fee: '무료',
        note: '간편인증 지원, 전자문서지갑 수령 가능 — 제출처의 전자문서 수신 가능 여부 먼저 확인',
      },
      {
        type: 'kiosk',
        name: '무인발급기',
        fee: '1통 200원',
        note: '지문 인증 필요(모바일 신분증을 받는 기기도 있음) — 인증이 계속 실패하면 신분증을 들고 주민센터 창구로',
        basedOn: ['sibling-document-issuance', 'kiosk-fingerprint-fail'],
      },
      {
        type: 'counter',
        name: '주민센터 창구',
        fee: '1통 400원',
        note: '신분증 필요, 옵션 선택을 창구에서 상담 가능. 세대가 다른 사람의 등본은 위임장, 맡긴 사람(사본 가능)과 대리인의 신분증 지참 — 세대주의 배우자·직계혈족, 세대주 배우자의 직계혈족(장인·장모, 시부모 등), 세대주 직계혈족의 배우자(며느리·사위 등)는 위임장 없이 가능(이혼한 부모와 따로 사는 자녀는 그 부모의 초본만 가능)',
        basedOn: ['sibling-document-issuance'],
      },
    ],
    validityNote:
      '제출처가 발급한 지 몇 개월 안의 서류만 받기도 함(부동산 등기 신청용은 발행일부터 3개월 이내) — 제출 직전 발급 권장',
    optionNote:
      '"일반"은 세대주·배우자 외 가족을 "세대원"으로만 표시(2026년 10월 29일부터) — 부모·자녀 관계까지 확인하는 제출처라면 "상세" 선택. 주민등록번호 뒷자리·세대원 이름·과거 주소 변동 사항 포함 여부도 선택(병역 사항은 초본에만 있음). 제출처가 명시한 항목은 빠짐없이 포함하고, 명시되지 않은 민감 항목은 비표시 권장. 은행 대출은 세대원 전원 기재에 뒷자리 표시까지 요구하기도 함. 온라인 발급은 본인·세대원 서류만 가능',
  },
  {
    slug: 'resident-registration-abstract',
    name: '주민등록초본',
    channels: [
      {
        type: 'online',
        name: '정부24 (gov.kr)',
        fee: '무료',
        note: '본인과 같은 세대원 것까지 인터넷 발급 가능',
      },
      {
        type: 'kiosk',
        name: '무인발급기',
        fee: '1통 200원',
      },
      {
        type: 'counter',
        name: '주민센터 창구',
        fee: '1통 400원',
        note: '세대가 다른 사람의 초본은 위임장과 신분증을 갖춰 방문 — 배우자·직계혈족, 세대주 배우자의 직계혈족(장인·장모, 시부모 등), 세대주 직계혈족의 배우자(며느리·사위 등)는 위임장 없이 가능',
      },
    ],
    validityNote: null,
    optionNote:
      '주소 변동 이력 포함 범위(미포함·최근·전체), 병역 사항, 주민등록번호 뒷자리 표시를 선택. 제출처가 확인하려는 기간을 덮는 최소 범위 선택이 원칙이며, 병적사항은 명시된 경우에만 포함. 전입신고 직후에는 새 주소 반영 여부 확인',
  },
  {
    slug: 'family-relation-certificate',
    name: '가족관계증명서 (기본·혼인관계 등 5종)',
    channels: [
      {
        type: 'online',
        name: '대법원 전자가족관계등록시스템 (efamily.scourt.go.kr)',
        fee: '무료',
        note: '정부24의 신청 단추도 이 시스템으로 연결됨. 재외국민도 이 시스템에서 발급 가능(온라인이 어려우면 재외공관에 신청)',
      },
      {
        type: 'kiosk',
        name: '무인발급기',
        fee: '1통 500원',
        note: '본인 것만 발급되고 지문으로 확인(모바일 신분증은 안 됨)',
        basedOn: ['family-relation-certificate', 'kiosk-fingerprint-fail'],
      },
      {
        type: 'counter',
        name: '창구 방문',
        fee: '1통 1,000원',
        note: '형제자매처럼 배우자·직계혈족이 아닌 사람의 서류는 위임장과 양쪽 신분증을 갖춰 창구에서 발급',
        basedOn: ['sibling-document-issuance'],
      },
    ],
    validityNote: null,
    optionNote:
      '일반·상세·특정 중 선택(특정은 가족관계·기본·혼인관계증명서만) — 제출처가 상세를 명시하지 않았다면 일반으로 시작. 상속 절차에서는 사망자 기준 "폐쇄" 증명서를 요구받을 수 있음. 형제 관계 증명은 본인 기준이 아닌 부모 기준 "상세" 증명서로 발급. 온라인 발급은 본인·배우자·부모·자녀만 가능(조부모·손자녀는 창구에서 위임장 없이 발급)',
  },
  {
    slug: 'seal-certificate',
    name: '인감증명서',
    channels: [
      {
        type: 'online',
        name: '정부24 (gov.kr)',
        fee: '무료',
        note: '일반용 일부만 온라인 발급 가능(2024년 9월 30일~). 본인 한정이며 미성년자 등은 제외, 온라인 대리 발급 불가. 공유 프린터는 막힐 수 있어 PC에 직접 연결된 프린터 필요',
      },
      {
        type: 'counter',
        name: '주민센터 창구',
        fee: '1통 600원',
        note: '부동산·자동차 매도용, 법원·금융기관 제출용은 방문 발급만 가능. 대리 발급은 17세 이상만 가능하고 본인이 자필로 쓴 위임장과 양쪽 신분증 필요(서명이나 도장 중 하나, 인감도장이 아니어도 됨). 무인발급기에서는 나오지 않음. 최초 인감 신고도 방문이 원칙',
      },
    ],
    validityNote: null,
    optionNote:
      '부동산을 팔 때 내는 인감증명서는 매수자 인적사항이 적힌 매도용이어야 하고, 일반용을 내면 재발급. 인감증명서 대신 본인서명사실확인서를 내도 되고, 이때는 인감 신고가 필요 없음(제출처에 필요한 용도를 먼저 확인)',
  },
  {
    slug: 'real-estate-registration-certificate',
    name: '등기부등본 (등기사항전부증명서)',
    channels: [
      {
        type: 'online',
        name: '대법원 인터넷등기소 (iros.go.kr)',
        fee: '열람 1,100원·발급 1,400원',
        note: '열람본은 법적 효력이 없어 제출 시 거부될 수 있음 — 제출용은 반드시 발급(출력) 선택. 열람은 처음 본 뒤 1시간 안에 다시 볼 수 있고, 결제 후 아직 쓰지 않은 건은 3개월까지 이용 가능. 내 부동산은 회원 로그인 후 본인 인증서로 확인받아 전자문서로 발급하면 무료. 주소만 알면 누구나 발급 가능',
      },
      {
        type: 'kiosk',
        name: '법원·행정안전부 무인발급기',
        fee: '1통 1,400원',
      },
      {
        type: 'counter',
        name: '등기소 창구',
        fee: '1통 1,600원 (20장까지)',
        note: '주민센터·정부24에서는 발급되지 않음',
      },
    ],
    validityNote:
      '발급한 뒤에도 근저당이 새로 설정될 수 있음 — 계약 당일과 잔금(입주) 당일에 각각 최신본을 다시 확인',
    optionNote:
      '말소사항 포함(과거 이력)/유효사항만, 주민등록번호 공개 범위를 선택 — 전세 계약 전 확인이라면 말소사항 포함본 권장. 단독주택은 건물·토지 등기가 별개라 둘 다 확인. 은행 등 제출처가 정해져 있으면 요구 형식을 먼저 확인',
  },
  {
    slug: 'building-register',
    name: '건축물대장',
    channels: [
      {
        type: 'online',
        name: '정부24 (gov.kr)',
        fee: '무료',
        note: '소유자가 아니어도 주소만 알면 발급 가능. 평면도 등 현황도는 정부24 발급 불가',
      },
      {
        type: 'online',
        name: '세움터 (cloud.eais.go.kr)',
        fee: '무료',
        note: '건축물 현황도(평면도 등)는 세움터에서 신청 — 소유자 등 자격 제한 있음',
      },
      {
        type: 'counter',
        name: '시·군·구청, 주민센터 창구',
        fee: '발급 1건 500원',
        note: '열람만 하면 300원. 지자체 조례로 더 낮은 곳도 있음',
      },
    ],
    validityNote: null,
    optionNote:
      '일반/집합, 표제부/전유부/총괄표제부 중 선택 — 아파트·오피스텔 호실 확인은 반드시 전유부. 상단 "위반건축물" 표기와 전유부 용도가 "주택"인지 확인(근린생활시설 개조 물건은 대출·보증보험이 막힐 수 있음)',
  },
  {
    slug: 'land-register',
    name: '토지대장 (임야대장)',
    channels: [
      {
        type: 'online',
        name: '정부24 (gov.kr)',
        fee: '무료',
        note: '지번만 알면 누구나 발급 가능 (소유자 개인정보는 제한 표시)',
      },
      {
        type: 'kiosk',
        name: '무인민원발급기',
        fee: null,
        note: '금액은 기기 화면에서 확인',
      },
      {
        type: 'counter',
        name: '시·군·구청, 주민센터 창구',
        fee: '1필지 500원',
        note: '열람만 하면 300원. 지번이 불확실해 직원과 확인하며 뗄 때 유리',
      },
    ],
    validityNote: null,
    optionNote:
      '일반 지번은 토지대장, 산 지번(산 12-3 등)은 임야대장으로 구분 선택. 등본/초본 선택. 아파트 등 집합건물의 토지 지분은 토지대장이 아니라 "대지권등록부"로 발급',
  },
  {
    slug: 'health-insurance-eligibility-certificate',
    name: '건강보험 자격득실확인서',
    channels: [
      {
        type: 'online',
        name: '국민건강보험공단 (www.nhis.or.kr)',
        fee: '무료',
        note: '본인인증 후 출력·팩스 전송·전자증명서 발급',
      },
      {
        type: 'online',
        name: '정부24 (gov.kr)',
        fee: '무료',
        note: '"건강보험 자격득실 확인서"를 검색해 본인인증 후 발급. 온라인 대리 신청은 안 됨',
      },
      {
        type: 'app',
        name: '건강보험25시 앱',
        fee: '무료',
        note: '팩스 전송·전자증명서 발급 가능(전자증명서는 정부 전자문서지갑 필요)',
      },
      {
        type: 'phone',
        name: '공단 고객센터 전화',
        fee: '무료',
        note: '1577-1000 디지털ARS로 신청해 팩스로 수령. 상담사 발급은 만 65세 이상·등록 장애인만 가능',
      },
      {
        type: 'kiosk',
        name: '무인민원발급기',
        fee: null,
        note: '행정복지센터 등에서 지문 인증 후 출력(모바일 신분증을 받는 기기도 있음)',
      },
      {
        type: 'counter',
        name: '공단 지사 방문',
        fee: '무료',
        note: '인증 수단이 없거나 이력 정정을 상담할 때. 만 14세 미만은 법정대리인이 방문해야 발급',
      },
    ],
    validityNote:
      '제출처가 최근에 발급한 서류만 받기도 함(공단의 증명서 진위확인은 발급 후 3개월까지 조회) — 제출 직전 발급 권장',
    optionNote:
      '주민등록번호 전체 표시 출력은 제출처가 요구할 때만 체크. 퇴사 직후에는 상실신고(퇴사 다음 날부터 14일 이내) 미반영으로 상실일이 비어 나올 수 있음 — 이직 서류 마감이 임박했다면 반영 여부 먼저 확인',
  },
  {
    slug: 'health-insurance-payment-proof',
    name: '건강보험료 납부확인서',
    channels: [
      {
        type: 'online',
        name: '국민건강보험공단 (www.nhis.or.kr)',
        fee: '무료',
        note: '본인인증 후 기간을 정해 출력. 지난해 납부 내역도 발급 가능',
      },
      {
        type: 'app',
        name: '건강보험25시 앱',
        fee: '무료',
        note: '팩스로 보내거나 전자증명서로 낼 때',
      },
      {
        type: 'phone',
        name: '공단 고객센터 전화',
        fee: '무료',
        note: '1577-1000 셀프발급으로 신청해 팩스로 수령 — 3개월·6개월·1년·이전 연도 전체 중 선택',
      },
      {
        type: 'online',
        name: '정부24 (gov.kr)',
        fee: '무료',
        note: '출력하거나 전자문서지갑으로 발급. 제출처가 공단에서 발급한 서류를 따로 요구하는지 확인',
      },
      {
        type: 'kiosk',
        name: '무인민원발급기',
        fee: null,
      },
      {
        type: 'counter',
        name: '공단 지사 방문',
        fee: '무료',
        note: '인증 수단이 없거나 온라인 발급이 막혔을 때',
      },
    ],
    validityNote: null,
    optionNote:
      '발급 기간 설정이 핵심 — 제출처가 안내한 기간을 그대로 옮길 것. 직장가입자의 피부양자는 보험료를 내지 않아 발급되지 않음. 막 낸 보험료는 영업일 기준 2~3일 뒤 반영되어 그 전에는 미납으로 나올 수 있음',
  },
  {
    slug: 'income-amount-certificate',
    name: '소득금액증명원',
    channels: [
      {
        type: 'online',
        name: '국세청 홈택스 (hometax.go.kr)',
        fee: '무료',
        note: '제출용 기본 경로. 정부24에서도 신청 가능(발급 주체 동일)',
      },
      {
        type: 'app',
        name: '손택스 앱',
        fee: '무료',
        note: '전자문서 제출이 허용될 때, 종이 제출 기관에는 불편',
      },
      {
        type: 'kiosk',
        name: '무인발급기',
        fee: '무료',
        note: '기기별로 국세 증명 지원 여부가 달라 방문 전 확인 필요',
      },
      {
        type: 'counter',
        name: '세무서 민원실',
        fee: '무료',
        note: '신분증만으로 발급 — 발급 오류·소득 누락 상담을 겸할 때',
      },
    ],
    validityNote: null,
    optionNote:
      '제출처가 지정한 귀속 연도·용도를 그대로 선택(잘못 고르면 반려). 직전 연도 소득은 연말정산만 한 근로소득이면 다음 해 5월부터, 종합소득세 신고분이면 다음 해 7월부터 발급. 무소득 증빙은 "사실증명(신고사실 없음)"으로 하되 직전 연도 것은 다음 해 7월부터 나옴 — 그 전에는 한 해 앞의 증명으로 되는지 제출처에 확인. 청년 정책용 "소득확인증명서"는 별도 서류이니 명칭 확인',
  },
  {
    slug: 'local-tax-certificate',
    name: '지방세 세목별 과세증명서',
    channels: [
      {
        type: 'online',
        name: '위택스 (wetax.go.kr)',
        fee: '무료',
        note: '여러 연도·세목을 한 번에 발급할 때 유리',
      },
      {
        type: 'online',
        name: '정부24 (gov.kr)',
        fee: '무료',
        note: '다른 민원서류와 같이 발급할 때. 서울 재산은 "서울" 메뉴(서울시 ETAX)로 별도 신청',
      },
      {
        type: 'counter',
        name: '주민센터·구청 창구',
        fee: '지자체마다 다름',
        note: '수수료를 지자체 조례로 정함',
      },
      {
        type: 'kiosk',
        name: '무인발급기',
        fee: '지자체마다 다름',
        note: '지문 인증 필요(모바일 신분증을 받는 기기도 있음). 기기에 따라 지방세 증명 메뉴가 없는 경우도 있음',
      },
    ],
    validityNote:
      '발급일이 찍히고 제출처마다 인정하는 발급 경과 기간이 다름 — 제출 일정이 잡힌 뒤 접수 직전에 발급 권장',
    optionNote:
      '세목(재산세 등)·과세연도·증명 기간을 제출처 요구 범위에 맞춰 선택. "납세증명서(완납증명)"와는 다른 서류이니 안내문의 서류명 확인. 서울과 서울 외 지역은 통합 발급되지 않고 관할별 별도 신청. 체납이 있으면 내역에 그대로 표시됨',
  },
  {
    slug: 'tax-payment-certificate-delay',
    name: '납세증명서 (국세·지방세 완납증명)',
    channels: [
      {
        type: 'online',
        name: '국세: 홈택스·정부24 / 지방세: 위택스·정부24',
        fee: '무료',
        note: '국세용과 지방세용은 완전히 별개 서류 — "국세 및 지방세 납세증명서" 요구 시 두 장 준비. 체납분 납부 직후에는 전산 반영 전이라 발급이 막힐 수 있음(홈택스 체납 납부는 3~4일 이상 걸리기도)',
      },
      {
        type: 'counter',
        name: '국세: 세무서 민원실 / 지방세: 시·군·구청, 주민센터',
        fee: '무료',
        note: '납부 직후 전산 미반영 상태면 납부 영수증·이체확인증을 지참해 창구에서 즉시 발급 요청 가능',
      },
    ],
    validityNote:
      '유효기간은 발급일부터 30일(국세징수법·지방세징수법 시행령). 고지분이 걸려 있으면 해당 납부기한까지로 단축될 수 있음 — 잔금일·입찰일에서 역산해 제출 직전 2~3일 안쪽 발급 권장',
    optionNote:
      '발급 시점 기준 체납이 없어야 나오는 서류 — 납부 사실을 보여주는 "납부내역증명"과 다름. 증명서가 급하면 은행 창구·ATM보다 홈택스·위택스 안에서 납부하는 편이 반영이 빠름',
  },
  {
    slug: 'driving-record-certificate',
    name: '운전경력증명서',
    channels: [
      {
        type: 'online',
        name: '정부24 (gov.kr)',
        fee: '무료',
        note: '간편인증 발급, 영문본 지원 — 해외 제출용은 정부24에서 영문 선택',
      },
      {
        type: 'online',
        name: '경찰청 교통민원24 이파인 (efine.go.kr)',
        fee: '무료',
        note: '면허 취득일자·위반 내역을 같이 확인할 때',
      },
      {
        type: 'counter',
        name: '경찰서 교통민원실',
        fee: '무료',
        note: '신분증만으로 발급 — 온라인 인증이 안 되거나 프린터가 없을 때',
      },
      {
        type: 'kiosk',
        name: '무인민원발급기',
        fee: '무료',
      },
    ],
    validityNote:
      '법적 유효기간은 없지만 대부분의 기관은 최근 3개월 이내 발급본을 요구 — 제출 직전 발급 권장',
    optionNote:
      '기재 기간과 사고·위반 기록 포함 여부를 선택 — 제출처 요구 조건을 문서로 받아 두고 맞출 것(별도 지정이 없으면 전체 기간 권장). 온라인 발급은 본인만 가능(대리 불가). 해외 제출용은 영문 선택, 국가에 따라 아포스티유·영사 확인이 추가로 필요할 수 있음',
  },
  {
    slug: 'immigration-fact-certificate',
    name: '출입국에 관한 사실증명',
    channels: [
      {
        type: 'online',
        name: '정부24 (gov.kr)',
        fee: '무료',
        note: '외국인도 발급 가능. 미성년 자녀 것은 부모가 자녀 기준 가족관계증명서를 첨부해 대신 발급. 외국인의 국내 등록 사실은 "외국인등록 사실증명"으로 따로 발급',
      },
      {
        type: 'counter',
        name: '출입국·외국인청',
        fee: '1통 2,000원',
        note: '기록 확인·정정 상담을 겸해야 할 때 — 기록 정정은 담당 기관을 거쳐야 함',
      },
      {
        type: 'counter',
        name: '시·군·구청, 주민센터 창구',
        fee: '1통 2,000원',
      },
    ],
    validityNote: null,
    optionNote:
      '증명 기간이 핵심 옵션 — 제출처 요구 기간이 빠짐없이 들어가게 지정(기간 밖 기록은 아예 표시되지 않음). 서식에 한글과 영문이 함께 적혀 있어 영문본을 따로 고를 필요 없음. 우리나라 출입국 날짜만 나오며 상대국 기록은 해당국 이민당국에서 별도 발급',
  },
  {
    slug: 'four-major-insurance-history',
    name: '4대사회보험 가입내역 확인서',
    channels: [
      {
        type: 'online',
        name: '4대사회보험 정보연계센터 (4insure.or.kr)',
        fee: null,
        note: '지금 가입된 국민연금·건강보험·고용·산재보험을 한 장에 정리. 인터넷 발급은 확인용',
      },
      {
        type: 'counter',
        name: '국민연금공단·국민건강보험공단·근로복지공단 지사',
        fee: null,
        note: '다른 기관에 낼 제출용을 신청하는 곳',
      },
    ],
    validityNote: null,
    optionNote:
      '인터넷 발급본은 확인용이라, 다른 기관에 낼 제출용은 국민연금공단·국민건강보험공단·근로복지공단 지사 창구에서 신청. 지금 가입된 내역만 표시 — 지난 직장 이력은 나오지 않으므로 보험별로 각 공단에서 조회. 지난 직장의 취득일·상실일이 필요하면 건강보험 자격득실확인서. 제출처가 다른 서류명을 지정했다면 그 명칭의 서류를 발급해야 함',
  },
];

/** 상황 → 필요 서류 매핑 */
export const situations: Situation[] = [
  {
    id: 'bank-loan',
    label: '은행 대출',
    description: '전세자금대출·주택담보대출 등 금융기관 대출 심사에 제출하는 서류',
    documents: [
      {
        slug: 'resident-registration-copy',
        note: '세대원 전원 기재를 요구하는 경우가 많고 뒷자리 표시까지 요구하기도 — 대출 담당자에게 필수 표시 항목을 문자 등으로 받아 둘 것',
        basedOn: ['resident-registration-copy'],
      },
      {
        slug: 'health-insurance-eligibility-certificate',
        note: '지금 재직 중인지 확인하는 참고 자료 — 발급일 기준이 있는지 확인',
        basedOn: ['health-insurance-eligibility-certificate'],
      },
      {
        slug: 'income-amount-certificate',
        note: '소득 수준 증빙 — 제출처가 지정한 귀속 연도 확인',
        basedOn: ['income-amount-certificate'],
      },
      {
        slug: 'health-insurance-payment-proof',
        note: '소득을 짐작하는 자료로 요구하기도 함 — 금융회사가 안내한 기간 그대로 발급',
        basedOn: ['health-insurance-payment-proof'],
      },
      {
        slug: 'local-tax-certificate',
        note: '과세증명서 또는 납세증명서 형태로 재산·소득 수준과 체납 여부 확인 — 요구 서류명 확인',
        basedOn: ['local-tax-certificate'],
      },
      {
        slug: 'four-major-insurance-history',
        visit: 'submit',
        note: '지금 4대보험에 가입돼 있는지 확인하는 자료(인터넷 발급은 확인용) — 은행마다 요구 서류명이 다르므로 안내받은 명칭 그대로 발급',
        basedOn: ['four-major-insurance-history'],
      },
    ],
    options: [
      {
        id: 'jeonse-loan',
        label: '전세자금대출',
        extraDocuments: [
          {
            slug: 'real-estate-registration-certificate',
            note: '제출용은 열람본이 아닌 발급본(인터넷 1,400원). 은행 요구 형식(말소사항 포함 여부 등)을 먼저 확인',
            basedOn: ['real-estate-registration-certificate'],
          },
          {
            slug: 'building-register',
            note: '위반건축물·근린생활시설 개조 물건은 전세대출이 막힐 수 있어 계약 전 확인',
            basedOn: ['building-register'],
          },
        ],
        extraOthers: [
          {
            name: '임대차계약서와 계약금 영수증',
            note: '예를 들어 청년전용 버팀목전세자금은 계약을 맺고 보증금의 5% 이상을 낸 사람만 신청할 수 있음',
            basis: { label: '주택도시기금 청년전용 버팀목전세자금 안내', url: 'https://nhuf.molit.go.kr/FP/FP05/FP0502/FP05020301.jsp' },
          },
        ],
      },
      {
        id: 'mortgage-loan',
        label: '주택담보대출',
        extraDocuments: [
          {
            slug: 'building-register',
            note: '주택담보대출 심사 때 은행이 요구하는 기본 서류',
            basedOn: ['building-register'],
          },
          {
            slug: 'real-estate-registration-certificate',
            note: '단독주택은 건물·토지 등기를 모두 발급해야 하는 경우가 많음',
            basedOn: ['real-estate-registration-certificate'],
          },
        ],
      },
    ],
  },
  {
    id: 'job-change',
    label: '이직·입사',
    description: '새 회사 제출용 경력·신원 증빙 서류',
    documents: [
      {
        slug: 'health-insurance-eligibility-certificate',
        note: '사업장명·취득일·상실일로 지난 직장 이력 확인 — 공단은 경력증명용으로 쓰는 데에는 책임이 없다고 안내하니 제출처가 받는지 확인. 퇴사 직후엔 상실신고(14일 이내) 반영 여부부터 확인',
        basedOn: ['health-insurance-eligibility-certificate'],
      },
      {
        slug: 'four-major-insurance-history',
        visit: 'submit',
        note: '지금 가입된 내역만 나옴 — 지난 직장 이력은 건강보험 자격득실확인서로 확인',
        basedOn: ['four-major-insurance-history'],
      },
      {
        slug: 'resident-registration-copy',
        note: '부양가족 확인 목적이면 세대원 전원 기재 + "상세" — 인사팀 제출 안내문의 옵션 조건 확인',
        basedOn: ['resident-registration-copy'],
      },
    ],
    others: [
      {
        name: '경력증명서(사용증명서)',
        note: '전 직장에 요청. 30일 이상 일했다면 퇴직하고 3년 안에 청구할 수 있고, 회사는 바로 내줘야 함',
        basis: { label: '근로기준법 제39조·시행령 제19조', url: 'https://www.law.go.kr/법령/근로기준법' },
      },
    ],
    options: [
      {
        id: 'military-record',
        label: '병역 증빙이 필요한 경우',
        extraDocuments: [
          {
            slug: 'resident-registration-abstract',
            note: '병적사항 포함 발급 — 등본이 아니라 초본에 담기는 항목',
            basedOn: ['resident-registration-abstract'],
          },
        ],
      },
      {
        id: 'driving-job',
        label: '운전직 채용',
        extraDocuments: [
          {
            slug: 'driving-record-certificate',
            note: '버스·화물 등 운수업, 운전직 공무원 지원 시 이력 확인 — 기록 포함 범위는 공고 기준으로',
            basedOn: ['driving-record-certificate'],
          },
        ],
      },
    ],
  },
  {
    id: 'visa-overseas',
    label: '비자·해외 제출',
    description: '비자·영주권 신청, 체류 자격 연장 등 해외·출입국 기관 제출 서류',
    documents: [
      {
        slug: 'immigration-fact-certificate',
        note: '한국 출입국 이력 제출 — 요구 기간이 빠짐없이 들어가게 기간 지정',
        basedOn: ['immigration-fact-certificate'],
      },
      {
        slug: 'resident-registration-copy',
        note: '번역·공증과 함께 요구되거나 전체 표시를 요구하기도 — 대사관·해당 기관 안내문 기준으로 준비',
        basedOn: ['resident-registration-copy'],
      },
      {
        slug: 'health-insurance-payment-proof',
        note: '체류 기간 연장·비자 신청에 함께 내기도 함 — 기간은 안내문에 적힌 대로 발급',
        basedOn: ['health-insurance-payment-proof'],
      },
      {
        slug: 'tax-payment-certificate-delay',
        note: '체류 연장·비자 관련 신청에서 납세 의무 이행 확인용 — 국세·지방세를 요구하면 두 장 준비',
        basedOn: ['local-tax-certificate', 'tax-payment-certificate-delay'],
      },
    ],
    options: [
      {
        id: 'license-transfer',
        label: '해외 면허 전환·현지 보험 가입',
        extraDocuments: [
          {
            slug: 'driving-record-certificate',
            note: '대부분 영문 증명서 요구 — 정부24에서 영문 선택. 국가에 따라 아포스티유·영사 확인 추가',
            basedOn: ['driving-record-certificate'],
          },
        ],
      },
    ],
  },
  {
    id: 'lease-contract',
    label: '임대차 계약 (전·월세)',
    description: '전·월세 계약 전 확인과 계약 진행에 필요한 서류',
    documents: [],
    optionPrompt: '어느 쪽인가요? 하나를 골라 주세요',
    options: [
      {
        id: 'tenant',
        label: '세입자(임차인) — 계약 전 확인',
        extraDocuments: [
          {
            slug: 'real-estate-registration-certificate',
            note: '갑구 소유자·을구 근저당 확인. 계약 당일과 잔금 당일에 각각 최신본 재확인(확인용은 인터넷 열람 1,100원으로 충분)',
            basedOn: ['real-estate-registration-certificate'],
          },
          {
            slug: 'building-register',
            note: '위반건축물 표기와 계약 호실(전유부) 용도가 "주택"인지 확인 — 근생 개조 물건은 전세대출·보증보험이 막힐 수 있음',
            basedOn: ['building-register'],
          },
          {
            slug: 'resident-registration-copy',
            note: '임대차 계약 시 가장 많이 제출하는 서류 중 하나',
            basedOn: ['resident-registration-copy'],
          },
          {
            slug: 'tax-payment-certificate-delay',
            note: '집주인이 떼어 보여 주는 서류 — 계약할 때 국세·지방세 납세증명서를 제시하거나, 밀린 세금을 세입자가 열람하는 데 동의해야 함(주택임대차보호법 제3조의7)',
            basedOn: ['tax-payment-certificate-delay'],
          },
        ],
        extraOthers: [
          {
            name: '확정일자 부여현황',
            note: '먼저 들어온 세입자의 보증금과 확정일자를 보는 자료. 계약할 때 집주인이 제시하거나, 세입자가 조회하는 데 동의해야 함',
            basis: { label: '주택임대차보호법 제3조의7', url: 'https://www.law.go.kr/법령/주택임대차보호법' },
          },
          {
            name: '전입세대확인서',
            note: '그 집에 전입한 세대와 전입일을 확인. 집주인이나 계약을 맺은 당사자가 주민센터에 방문해 신청(열람 300원, 교부 400원). 계약 전이면 집주인에게 요청',
            basis: { label: '주민등록법 제29조의2·정부24 안내', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000305' },
          },
        ],
      },
      {
        id: 'landlord-proxy',
        label: '집주인 대신 다른 사람이 계약할 때',
        extraDocuments: [
          {
            slug: 'seal-certificate',
            note: '대리인 계약이라면 임차인이 위임장·인감증명서를 요구하고 소유자 본인에게 직접 의사 확인하는 것이 정석',
            basedOn: ['real-estate-registration-certificate', 'seal-certificate'],
          },
        ],
        extraOthers: [
          {
            name: '소유자가 쓴 위임장',
            note: '부동산 주소, 소유자와 대리인의 이름, 맡긴 일의 내용, 날짜가 적혀 있고 도장이 인감증명서의 도장과 같은지 확인',
            basis: { label: '찾기쉬운 생활법령정보 — 임대차계약의 당사자 확인', url: 'https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=629&csmfldClsfSeq=3&itrfldNo=2&itritmNo=2&itrrlNo=1' },
          },
        ],
      },
    ],
    notes: [
      {
        text: '보증금 6천만 원 초과 또는 월세 30만 원 초과 계약은 체결일부터 30일 이내 임대차 신고(경기도를 뺀 도와 전남광주통합특별시의 군 지역은 대상이 아님) — 임대차계약서를 첨부해 신고해야 확정일자가 자동 부여됨(계약서 없이 신고하면 확정일자를 따로 신청해야 함). 보증금 보호는 확정일자만으로 부족하고 주택 인도 + 전입신고까지 갖춰야 우선변제권 성립',
        basedOn: ['lease-report-fixed-date'],
      },
    ],
  },
  {
    id: 'subsidy-application',
    label: '지원금·복지 신청',
    description: '지원금·복지 사업에 내는 소득·가구 증빙 서류',
    documents: [
      {
        slug: 'resident-registration-copy',
        note: '지원금 신청 때 요구받을 수 있는 서류 — 공고에 적힌 표시 항목(일반·상세, 주민등록번호 뒷자리 등)에 맞춰 발급',
        basedOn: ['resident-registration-copy'],
      },
      {
        slug: 'family-relation-certificate',
        note: '가구 구성 확인용 — 공고에 적힌 종류(일반·상세)로 발급',
        basedOn: ['family-relation-certificate'],
      },
      {
        slug: 'income-amount-certificate',
        note: '소득 요건 확인 — 공고에 적힌 연도로 발급',
        basedOn: ['income-amount-certificate'],
      },
      {
        slug: 'health-insurance-payment-proof',
        note: '사업마다 요구하는 기간이 다름 — 공고에 적힌 기간대로 발급',
        basedOn: ['health-insurance-payment-proof'],
      },
      {
        slug: 'health-insurance-eligibility-certificate',
        note: '본인이나 가구원의 가입 형태를 확인하려고 요구하기도 함 — 공고에 적힌 서류 이름과 같은지 확인',
        basedOn: ['health-insurance-eligibility-certificate'],
      },
      {
        slug: 'local-tax-certificate',
        note: '재산 보유 현황 확인용 과세증명서',
        basedOn: ['local-tax-certificate'],
      },
      {
        slug: 'four-major-insurance-history',
        visit: 'submit',
        note: '지금 4대보험에 가입돼 있는지 확인',
        basedOn: ['four-major-insurance-history'],
      },
    ],
  },
  {
    id: 'inheritance',
    label: '상속·사망 후 처리',
    description: '가족 사망 후 재산 조회·상속 절차·명의 정리에 필요한 서류',
    documents: [
      {
        slug: 'family-relation-certificate',
        note: '상속 절차에서는 사망자 기준 "폐쇄" 증명서를 요구받을 수 있고, 여러 종류(가족관계·기본증명서 등)를 동시에 요구하기도 함. 형제 관계 증명은 부모 기준 "상세" 증명서로',
        basedOn: ['family-relation-certificate', 'sibling-document-issuance'],
      },
      {
        slug: 'land-register',
        note: '사망자 명의 토지 현황 파악, 세무 신고 면적 자료 첨부 — 소유자 변동 연혁으로 과거 소유 관계 확인 가능',
        basedOn: ['land-register'],
      },
    ],
    others: [
      {
        name: '사망진단서 또는 시체검안서',
        note: '병원에서 받아 사망신고 때 제출',
        basis: { label: '가족관계의 등록 등에 관한 법률 제84조', url: 'https://www.law.go.kr/법령/가족관계의등록등에관한법률' },
      },
      {
        name: '상속재산분할협의서와 상속인 전원의 인감증명서',
        note: '상속인끼리 나누기로 정해 부동산을 상속등기할 때 제출. 인감증명서는 본인서명사실확인서로 대신할 수 있음',
        basis: { label: '부동산등기규칙 제60조·제60조의2', url: 'https://www.law.go.kr/법령/부동산등기규칙' },
      },
    ],
    notes: [
      {
        text: '사망신고(사망 사실을 안 날부터 1개월)와 함께 안심상속 원스톱 서비스를 신청하면 금융·부동산·자동차·세금·연금을 한 번에 조회(기한: 사망일이 속한 달의 말일부터 1년, 2026년 12월 30일부터 2년. 온라인은 직계비속·직계존속과 배우자만). 사망신고 후 따로 신청할 때는 가족관계증명서 등 상속관계 확인 서류가 추가됨',
        basedOn: ['deceased-family-affairs'],
      },
      {
        text: '사망신고를 접수한 다음 날부터 모든 금융권에서 고인 명의 거래와 자동이체가 멈춤(입금은 가능) — 계속 내야 하는 요금은 납부 방법을 미리 바꿀 것',
        basedOn: ['deceased-family-affairs'],
      },
      {
        text: '상속포기·한정승인은 상속개시 있음을 안 날부터 3개월, 상속세·상속 부동산 취득세는 사망일이 속한 달의 말일부터 6개월 이내',
        basedOn: ['deceased-family-affairs'],
      },
      {
        text: '사망자 명의 휴대폰 해지에는 사망진단서 등 사망 확인 서류, 가족관계 확인 서류, 신청인 신분증 필요 — 인정 서류는 통신사마다 달라 방문 전 확인',
        basedOn: ['deceased-family-affairs'],
      },
    ],
  },
  {
    id: 'car-trade',
    label: '자동차 매매·이전등록',
    description: '자동차를 사고팔 때의 명의 이전 관련 서류',
    documents: [
      {
        slug: 'seal-certificate',
        visit: 'only',
        note: '매매일 때 파는 사람이 내는 서류 — 매수자 인적사항이 적힌 자동차 매도용이어야 하고 온라인 불가, 주민센터 방문 발급. 본인서명사실확인서로 대신할 수 있음. 매매업자 없이 직접 거래했고 파는 사람이 등록관청에 가서 양도 사실을 확인하면 내지 않아도 됨',
        basedOn: ['seal-certificate'],
      },
      {
        slug: 'resident-registration-abstract',
        note: '차량 등록·이전 때 주소(사용본거지) 확인용. 담당 공무원의 전산 확인에 동의하면 따로 내지 않음',
        basedOn: ['resident-registration-abstract'],
      },
    ],
    others: [
      {
        name: '이전등록신청서',
        note: '시·군·구청 차량등록 창구에서 작성. 이전등록 수수료 1,000원(사용본거지와 다른 시·도에서 신청하면 1,500원)',
        basis: { label: '정부24 자동차 이전등록 안내', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000370' },
      },
      {
        name: '자동차양도증명서(증여라면 증여증서)',
        note: '매매로 이전등록할 때 꼭 내는 서류. 개인끼리 거래할 때와 매매업자를 거칠 때 서식이 다름',
        basis: { label: '자동차등록규칙 제33조', url: 'https://www.law.go.kr/법령/자동차등록규칙' },
      },
      {
        name: '위임장과 맡긴 사람의 신분증 사본',
        note: '다른 사람이 대신 신청할 때만',
        basis: { label: '자동차등록규칙 제33조', url: 'https://www.law.go.kr/법령/자동차등록규칙' },
      },
    ],
    notes: [
      {
        text: '이전등록 신청 기간: 매매 15일 / 증여 20일 / 상속 6개월(자동차등록령). 밀린 자동차세가 있거나 과태료 체납으로 압류된 차는 먼저 내야 이전등록 가능. 양수인이 이전등록을 안 하면 양도인 대위등록 검토 — 양도증명서에 양수인 인적사항이 남아 있어야 절차가 수월하므로 계약 시 인적사항 기재를 확인',
        basedOn: ['car-transfer-seller-proxy'],
      },
    ],
  },
  {
    id: 'real-estate-trade',
    label: '부동산 매매',
    description: '부동산을 사고팔 때 확인·제출하는 서류',
    documents: [
      {
        slug: 'real-estate-registration-certificate',
        note: '소유자·권리관계 확인 — 단독주택은 건물·토지 등기를 모두 발급',
        basedOn: ['real-estate-registration-certificate'],
      },
      {
        slug: 'building-register',
        note: '불법 증축분이 있는지 매수 전 대장으로 확인',
        basedOn: ['building-register'],
      },
      {
        slug: 'land-register',
        note: '계약서 면적과 대장 면적 대조 — 토지 거래는 토지대장(현황)·등기부(권리)·토지이용계획확인서(규제)를 함께 확인',
        basedOn: ['land-register'],
      },
      {
        slug: 'seal-certificate',
        visit: 'only',
        note: '매도인이 인감증명서를 낸다면 매수자 인적사항이 적힌 부동산 매도용 — 온라인 불가, 방문 발급. 본인서명사실확인서로 대신할 수 있으니 법무사에게 필요한 서류를 확인',
        basedOn: ['seal-certificate'],
      },
      {
        slug: 'tax-payment-certificate-delay',
        note: '부동산 잔금에서 국세·지방세 납세증명서 두 장을 요구하는 경우가 많음 — 유효기간 30일이므로 잔금일에서 역산해 제출 직전 2~3일 안쪽 발급',
        basedOn: ['tax-payment-certificate-delay'],
      },
      {
        slug: 'resident-registration-abstract',
        note: '소유권이전등기 때 파는 사람과 사는 사람의 주소를 증명하는 서류 — 발행일부터 3개월 이내여야 함(부동산등기규칙 제46조·제62조)',
        basedOn: ['resident-registration-abstract'],
      },
    ],
    others: [
      {
        name: '매매계약서와 부동산거래 신고필증',
        note: '소유권이전등기 신청 때 함께 냄',
        basis: { label: '부동산등기규칙 제46조·제124조', url: 'https://www.law.go.kr/법령/부동산등기규칙' },
      },
      {
        name: '파는 사람의 등기필정보(등기권리증)',
        note: '잃어버렸다면 파는 사람이 등기소에 나가 본인 확인을 받는 등 다른 절차가 필요',
        basis: { label: '부동산등기법 제50조·제51조', url: 'https://www.law.go.kr/법령/부동산등기법' },
      },
    ],
  },
  {
    id: 'court-legal',
    label: '법원·행정 제출',
    description: '소송·행정 절차에서 요구되는 본인·재산·이력 증빙 서류',
    documents: [
      {
        slug: 'resident-registration-abstract',
        note: '본인 인적사항·주소 이력 확인용',
        basedOn: ['resident-registration-abstract'],
      },
      {
        slug: 'seal-certificate',
        visit: 'only',
        note: '법원 제출용은 온라인 발급 불가 — 주민센터 방문 발급',
        basedOn: ['seal-certificate'],
      },
      {
        slug: 'income-amount-certificate',
        note: '소득 관련 입증 자료',
        basedOn: ['income-amount-certificate'],
      },
      {
        slug: 'immigration-fact-certificate',
        note: '특정 시점의 국내외 체류 사실을 증거로 제출 — 다투는 시점이 포함되도록 기간을 정확히 지정',
        basedOn: ['immigration-fact-certificate'],
      },
      {
        slug: 'driving-record-certificate',
        note: '소송·행정 절차에서 운전 경력과 사고 이력 확인',
        basedOn: ['driving-record-certificate'],
      },
      {
        slug: 'real-estate-registration-certificate',
        note: '법원 제출용은 열람본이 아닌 발급(출력)본을 선택해야 함 — 인터넷 1,400원',
        basedOn: ['real-estate-registration-certificate'],
      },
    ],
  },
];

/** slug 로 서류 정보 조회 */
export function getDocumentBySlug(slug: string): DocumentInfo | undefined {
  return documents.find((d) => d.slug === slug);
}

/** id 로 상황 조회 */
export function getSituationById(id: string): Situation | undefined {
  return situations.find((s) => s.id === id);
}
