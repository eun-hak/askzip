export interface ArticleSource {
  label: string;
  url: string;
}

/**
 * 슬러그별 공식 참고 링크 목록.
 * article 데이터 파일을 수정하지 않고 여기서 중앙 관리합니다.
 */
export const articleSources: Record<string, ArticleSource[]> = {
  // ── 민원서류 발급 ──────────────────────────────────────────────
  'health-insurance-eligibility-certificate': [
    { label: '국민건강보험 자격득실확인서 발급 안내 (nhis.or.kr)', url: 'https://www.nhis.or.kr/nhis/minwon/minwonServiceBoard.do?mode=view&articleNo=10945783' },
    { label: '정부24 건강보험 자격득실 확인서 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=PG4CADM0107' },
  ],
  'resident-registration-copy': [
    { label: '정부24 주민등록표 등본(초본) 발급 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000015' },
    { label: '행정안전부 등·초본 관계 표시 변경 안내 (korea.kr)', url: 'https://www.korea.kr/briefing/pressReleaseView.do?newsId=156786805' },
    { label: '국가법령정보센터 주민등록법 (law.go.kr)', url: 'https://www.law.go.kr/법령/주민등록법' },
    { label: '국가법령정보센터 부동산등기규칙 (law.go.kr)', url: 'https://www.law.go.kr/법령/부동산등기규칙' },
  ],
  'resident-registration-abstract': [
    { label: '정부24 주민등록표 등본(초본) 발급 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000015' },
    { label: '국가법령정보센터 주민등록법 시행규칙 (law.go.kr)', url: 'https://www.law.go.kr/법령/주민등록법시행규칙' },
    { label: '국가법령정보센터 자동차등록규칙 (law.go.kr)', url: 'https://www.law.go.kr/법령/자동차등록규칙' },
  ],
  'family-relation-certificate': [
    { label: '전자가족관계등록시스템 증명서 발급 (efamily.scourt.go.kr)', url: 'https://efamily.scourt.go.kr' },
    { label: '국가법령정보센터 가족관계의 등록 등에 관한 법률 (law.go.kr)', url: 'https://www.law.go.kr/법령/가족관계의등록등에관한법률' },
  ],
  'health-insurance-payment-proof': [
    { label: '국민건강보험 보험료 납부확인서 발급 안내 (nhis.or.kr)', url: 'https://www.nhis.or.kr/nhis/minwon/minwonServiceBoard.do?mode=view&articleNo=10945785' },
    { label: '국민건강보험 납부확인서 발급 방법 문답 (nhis.or.kr)', url: 'https://www.nhis.or.kr/nhis/minwon/wbhaba03600m01.do?mode=view&articleNo=10839841' },
  ],
  'real-estate-registration-certificate': [
    { label: '인터넷등기소 등기부등본 발급 (iros.go.kr)', url: 'https://www.iros.go.kr' },
    { label: '국가법령정보센터 등기사항증명서 등 수수료규칙 (law.go.kr)', url: 'https://www.law.go.kr/법령/등기사항증명서등수수료규칙' },
    { label: '등기예규 — 인터넷 등기기록 열람·발급 업무처리지침 (law.go.kr)', url: 'https://www.law.go.kr/행정규칙/인터넷에의한등기기록의열람등에관한업무처리지침' },
  ],
  'building-register': [
    { label: '정부24 건축물대장 발급·열람 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000098' },
    { label: '세움터 건축물대장 조회 (eais.go.kr)', url: 'https://cloud.eais.go.kr' },
  ],
  'seal-certificate': [
    { label: '정부24 인감증명서 발급 안내 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000025' },
    { label: '국가법령정보센터 인감증명법 (law.go.kr)', url: 'https://www.law.go.kr/법령/인감증명법' },
    { label: '국가법령정보센터 인감증명법 시행령 (law.go.kr)', url: 'https://www.law.go.kr/법령/인감증명법시행령' },
    { label: '국가법령정보센터 본인서명사실 확인 등에 관한 법률 (law.go.kr)', url: 'https://www.law.go.kr/법령/본인서명사실확인등에관한법률' },
    { label: '정책브리핑 인감증명서 온라인 발급 시작 (korea.kr)', url: 'https://www.korea.kr/news/policyNewsView.do?newsId=148928691' },
  ],
  'land-register': [
    { label: '정부24 토지·임야대장 발급 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000026' },
    { label: '토지이음 토지이용계획확인 (eum.go.kr)', url: 'https://www.eum.go.kr' },
  ],
  'driving-record-certificate': [
    { label: '도로교통공단 안전운전통합민원 (safedriving.or.kr)', url: 'https://www.safedriving.or.kr' },
    { label: '정부24 운전경력증명서 발급 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13200000049' },
  ],
  'immigration-fact-certificate': [
    { label: '정부24 출입국에 관한 사실증명 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12700000024' },
    { label: '국가법령정보센터 출입국관리법 시행규칙 (law.go.kr)', url: 'https://www.law.go.kr/법령/출입국관리법시행규칙' },
    { label: '행정안전부 자녀 출입국 증명 온라인 대리 발급 안내 (korea.kr)', url: 'https://www.korea.kr/briefing/pressReleaseView.do?newsId=156773550' },
  ],
  'health-insurance-loss-date-delay': [
    { label: '찾기쉬운 생활법령정보 — 직장가입자 자격 상실 (easylaw.go.kr)', url: 'https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=1063&csmfldClsfSeq=13&itrfldNo=2&itritmNo=1&itrrlNo=2' },
    { label: '국민연금공단 사업장 가입자 신고 안내 (nps.or.kr)', url: 'https://www.nps.or.kr' },
    { label: '고용·산재보험 토탈서비스 자격 이력 조회 (total.comwel.or.kr)', url: 'https://total.comwel.or.kr' },
    { label: '국가법령정보센터 국민건강보험법 (law.go.kr)', url: 'https://www.law.go.kr/법령/국민건강보험법' },
    { label: '국가법령정보센터 고용보험법 (law.go.kr)', url: 'https://www.law.go.kr/법령/고용보험법' },
  ],
  'foreigner-family-registration-proof': [
    { label: '정부24 외국인 등의 세대별 주민등록표 기록 등 신청 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?HighCtgCD=A01010&CappBizCD=17410000015' },
    { label: '하이코리아 증명서 발급 안내 (hikorea.go.kr)', url: 'https://www.hikorea.go.kr' },
    { label: '전자가족관계등록시스템 (efamily.scourt.go.kr)', url: 'https://efamily.scourt.go.kr' },
    { label: '가족관계등록예규 — 기록대상자가 외국인인 경우의 기록방법 (law.go.kr)', url: 'https://www.law.go.kr/행정규칙/기록대상자가외국인인경우의기록방법에관한예규' },
    { label: '가족관계등록예규 — 인터넷 열람·발급 업무처리지침 (law.go.kr)', url: 'https://www.law.go.kr/행정규칙/인터넷에의한등록부등의기록사항열람및등록사항별증명서발급등에관한업무처리지침' },
    { label: '국가법령정보센터 주민등록법 시행령 (law.go.kr)', url: 'https://www.law.go.kr/법령/주민등록법시행령' },
  ],
  'overseas-korean-authentication': [
    { label: '재외동포청 재외동포인증센터 안내 (oka.go.kr)', url: 'https://www.oka.go.kr' },
    { label: '주바레인 대사관 재외국민 인증서 이용처 안내 (mofa.go.kr)', url: 'https://www.mofa.go.kr/bh-ko/brd/m_10947/view.do?seq=1346864' },
    { label: '재외국민 365민원포털 공동인증서 발급 안내 (g4k.go.kr)', url: 'https://www.g4k.go.kr/cms/cntnts/guide01/guide01.html' },
  ],
  'digital-wallet-rejected': [
    { label: '정부 전자문서지갑 전자증명서 안내 (dpaper.kr)', url: 'https://dpaper.kr' },
    { label: '국가법령정보센터 전자문서 및 전자거래 기본법 (law.go.kr)', url: 'https://www.law.go.kr/법령/전자문서및전자거래기본법' },
    { label: '전자가족관계등록시스템 전자문서지갑 이용안내 (efamily.scourt.go.kr)', url: 'https://efamily.scourt.go.kr/pt/PtEcertIssGuidePW.do' },
  ],

  // ── 세금·납부 ───────────────────────────────────────────────────
  'car-tax-annual-prepay': [
    { label: '위택스 자동차세 연납 신청 (wetax.go.kr)', url: 'https://www.wetax.go.kr' },
    { label: '서울시 자동차세 연세액 신고납부 안내 (seoul.go.kr)', url: 'https://mediahub.seoul.go.kr/archives/2016810' },
    { label: '국가법령정보센터 지방세법 제128조 (law.go.kr)', url: 'https://www.law.go.kr/법령/지방세법/제128조' },
    { label: '국가법령정보센터 지방세법 시행령 제125조 (law.go.kr)', url: 'https://www.law.go.kr/법령/지방세법시행령/제125조' },
  ],
  'property-tax-payment': [
    { label: '위택스 재산세 납부 (wetax.go.kr)', url: 'https://www.wetax.go.kr' },
    { label: '국가법령정보센터 지방세법 제115조 재산세 납기 (law.go.kr)', url: 'https://www.law.go.kr/법령/지방세법/제115조' },
  ],
  'income-amount-certificate': [
    { label: '국세청 홈택스 소득금액증명 발급 (hometax.go.kr)', url: 'https://www.hometax.go.kr' },
    { label: '국세청 국세 증명 종류별 발급기간 안내 (nts.go.kr)', url: 'https://www.nts.go.kr/taxpayer_advocate/na/ntt/selectNttInfo.do?nttSn=1302741' },
  ],
  'year-end-tax-settlement': [
    { label: '국세청 홈택스 연말정산 간소화 (hometax.go.kr)', url: 'https://www.hometax.go.kr' },
    { label: '국세청 2026년 귀속 연말정산 안내 (nts.go.kr)', url: 'https://www.nts.go.kr/nts/na/ntt/selectNttInfo.do?mi=2201&bbsId=1028&nttSn=1356780' },
    { label: '국세청 간소화 자료 일괄제공 서비스 안내 (nts.go.kr)', url: 'https://www.nts.go.kr/nts/na/ntt/selectNttInfo.do?mi=2201&bbsId=1028&nttSn=1356610' },
  ],
  'acquisition-tax': [
    { label: '위택스 취득세 신고·납부 (wetax.go.kr)', url: 'https://www.wetax.go.kr' },
    { label: '국민콜110 취득세 지분 전자신고 문답 (110.go.kr)', url: 'https://www.110.go.kr/data/counselView.do?num=A01_720906' },
  ],
  'local-tax-certificate': [
    { label: '위택스 지방세 세목별 과세증명서 발급 (wetax.go.kr)', url: 'https://www.wetax.go.kr' },
    { label: '정부24 지방세 세목별 과세증명서 발급 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000084' },
  ],
  'tax-payment-certificate-delay': [
    { label: '홈택스 납세증명서 발급 (hometax.go.kr)', url: 'https://www.hometax.go.kr' },
    { label: '위택스 납세증명서 발급 (wetax.go.kr)', url: 'https://www.wetax.go.kr' },
    { label: '정부24 납세증명서(국세) 발급 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000011' },
    { label: '정부24 지방세 납세증명서 발급 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000056' },
    { label: '국가법령정보센터 국세징수법 시행령 제96조 (law.go.kr)', url: 'https://www.law.go.kr/법령/국세징수법시행령/제96조' },
  ],
  'income-certificate-not-available': [
    { label: '정부24 소득금액증명 발급 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000021' },
    { label: '국세청 종합소득세 신고 안내 (nts.go.kr)', url: 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2225&cntntsId=7665' },
    { label: '정부24 사실증명 발급 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000352' },
    { label: '국세청 국세 증명 종류별 발급기간 안내 (nts.go.kr)', url: 'https://www.nts.go.kr/taxpayer_advocate/na/ntt/selectNttInfo.do?nttSn=1302741' },
    { label: '국가법령정보센터 소득세법 (law.go.kr)', url: 'https://www.law.go.kr/법령/소득세법' },
  ],

  // ── 생활지원금 ──────────────────────────────────────────────────
  'earned-income-credit': [
    { label: '국세청 홈택스 근로장려금 신청 (hometax.go.kr)', url: 'https://www.hometax.go.kr' },
    { label: '국세청 근로·자녀장려금 신청자격 안내 (nts.go.kr)', url: 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2452&cntntsId=7783' },
    { label: '국세청 장려금 심사 및 지급 안내 (nts.go.kr)', url: 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2453&cntntsId=7784' },
    { label: '국가법령정보센터 조세특례제한법 (law.go.kr)', url: 'https://www.law.go.kr/법령/조세특례제한법' },
    { label: '국가법령정보센터 소득세법 (law.go.kr)', url: 'https://www.law.go.kr/법령/소득세법' },
  ],
  'child-tax-credit': [
    { label: '국세청 홈택스 자녀장려금 신청 (hometax.go.kr)', url: 'https://www.hometax.go.kr' },
    { label: '국세청 근로·자녀장려금 신청자격 안내 (nts.go.kr)', url: 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2452&cntntsId=7783' },
    { label: '국세청 장려금 심사 및 지급 안내 (nts.go.kr)', url: 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2453&cntntsId=7784' },
    { label: '국가법령정보센터 조세특례제한법 시행령 (law.go.kr)', url: 'https://www.law.go.kr/법령/조세특례제한법시행령' },
  ],
  'unemployment-benefit': [
    { label: '고용24 실업급여 신청 (work24.go.kr)', url: 'https://www.work24.go.kr' },
    { label: '국가법령정보센터 고용보험법 (law.go.kr)', url: 'https://www.law.go.kr/법령/고용보험법' },
    { label: '국가법령정보센터 고용보험법 시행령 (law.go.kr)', url: 'https://www.law.go.kr/법령/고용보험법시행령' },
    { label: '고용노동부 고용보험법 시행령 개정안 입법예고 (moel.go.kr)', url: 'https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900700' },
    { label: '고용노동부 실업급여 제도개편 안내 (moel.go.kr)', url: 'https://www.moel.go.kr/news/cardinfo/view.do?bbs_seq=20260900838' },
  ],
  'basic-pension': [
    { label: '복지로 기초연금 신청 (bokjiro.go.kr)', url: 'https://www.bokjiro.go.kr' },
    { label: '국민연금공단 기초연금 안내 (nps.or.kr)', url: 'https://www.nps.or.kr' },
    { label: '국가법령정보센터 기초연금법 (law.go.kr)', url: 'https://www.law.go.kr/법령/기초연금법' },
    { label: '보건복지부 2027년 예산안 발표 — 붙임 2 기초연금 개편방안 (kdi.re.kr)', url: 'https://eiec.kdi.re.kr/policy/materialView.do?num=286102' },
    { label: '보건복지부 기초연금 온라인 신청 개선 안내 (kdi.re.kr)', url: 'https://eiec.kdi.re.kr/policy/materialView.do?num=288747' },
  ],
  'national-employment-support': [
    { label: '고용24 국민취업지원제도 신청 (work24.go.kr)', url: 'https://www.work24.go.kr' },
    { label: '고용노동부 2027년 구직촉진수당 인상 (moel.go.kr)', url: 'https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=20433' },
    { label: '고용노동부 청년 첫취업지원제도 안내 (moel.go.kr)', url: 'https://www.moel.go.kr/news/cardinfo/view.do?bbs_seq=20261000161' },
    { label: '고용노동부 2027년도 국민취업지원제도 민간위탁기관 모집 공고 (moel.go.kr)', url: 'https://www.moel.go.kr/news/notice/noticeView.do?bbs_seq=20261200098' },
    { label: '국가법령정보센터 구직자취업촉진법 (law.go.kr)', url: 'https://www.law.go.kr/법령/구직자취업촉진및생활안정지원에관한법률' },
    { label: '국가법령정보센터 구직자취업촉진법 시행령 (law.go.kr)', url: 'https://www.law.go.kr/법령/구직자취업촉진및생활안정지원에관한법률시행령' },
  ],
  'energy-voucher': [
    { label: '에너지바우처 지원 안내 (energyv.or.kr)', url: 'https://www.energyv.or.kr/info/support_info.do' },
    { label: '정책브리핑 겨울철 에너지바우처 지원 (korea.kr)', url: 'https://www.korea.kr/news/policyNewsView.do?newsId=148975389' },
    { label: '에너지바우처 이사했을 때 재신청 문답 (energyv.or.kr)', url: 'https://www.energyv.or.kr/board/boardDetail.do?mstBoardId=43&boardId=1107' },
    { label: '복지로 에너지바우처 신청 (bokjiro.go.kr)', url: 'https://www.bokjiro.go.kr' },
  ],
  'national-scholarship': [
    { label: '한국장학재단 국가장학금 신청 (kosaf.go.kr)', url: 'https://www.kosaf.go.kr' },
    { label: '한국장학재단 2027년 1학기 1차 신청 안내 (kosaf.go.kr)', url: 'https://www.kosaf.go.kr/ko/notice.do?mode=view&seqNo=21508' },
    { label: '한국장학재단 2027년 지원구간·지원 단가 (kosaf.go.kr)', url: 'https://www.kosaf.go.kr/ko/notice.do?mode=view&seqNo=21553' },
    { label: '한국장학재단 가구원 동의·서류 제출 안내 (kosaf.go.kr)', url: 'https://www.kosaf.go.kr/ko/notice.do?mode=view&seqNo=21571' },
    { label: '한국장학재단 국가장학금 자주 묻는 질문 (kosaf.go.kr)', url: 'https://www.kosaf.go.kr/ko/faq.do?ctgrId1=NODE0000001494' },
  ],
  'emergency-welfare-support': [
    { label: '복지로 긴급복지지원 안내 (bokjiro.go.kr)', url: 'https://www.bokjiro.go.kr' },
    { label: '보건복지상담센터 129 (129.go.kr)', url: 'https://www.129.go.kr' },
    { label: '국가법령정보센터 긴급지원지원금액 고시 (law.go.kr)', url: 'https://www.law.go.kr/행정규칙/긴급지원지원금액및재산의합계액기준' },
    { label: '국가법령정보센터 긴급복지지원 금융재산 기준 (law.go.kr)', url: 'https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000290214' },
    { label: '국가법령정보센터 긴급복지지원법 (law.go.kr)', url: 'https://www.law.go.kr/법령/긴급복지지원법' },
    { label: '보건복지부 긴급복지 우선드림 브리핑 (korea.kr)', url: 'https://www.korea.kr/briefing/policyBriefingView.do?newsId=156790377' },
  ],

  // ── 조회서비스 ──────────────────────────────────────────────────
  'telecom-unrefunded-fee': [
    { label: '통신요금 정보포털 스마트초이스 (smartchoice.or.kr)', url: 'https://www.smartchoice.or.kr' },
    { label: '스마트초이스 통신 미환급액 조회 안내 (smartchoice.or.kr)', url: 'https://www.smartchoice.or.kr/smc/service/refund.do' },
  ],
  'four-major-insurance-history': [
    { label: '4대사회보험 정보연계센터 (4insure.or.kr)', url: 'https://www.4insure.or.kr' },
    { label: '4대사회보험 정보연계센터 증명서 발급 안내 (4insure.or.kr)', url: 'https://www.4insure.or.kr/pbiz/gdne/cerfUtztnAnc.do' },
    { label: '국민건강보험 자격득실확인서 발급 안내 (nhis.or.kr)', url: 'https://www.nhis.or.kr/nhis/minwon/minwonServiceBoard.do?mode=view&articleNo=10945783' },
    { label: '고용노동부 고용보험 가입 이력 확인 방법 (moel.go.kr)', url: 'https://www.moel.go.kr/faq/faqView.do?seqRepeat=197' },
  ],
  'national-pension-history': [
    { label: '국민연금공단 가입내역 조회 (nps.or.kr)', url: 'https://www.nps.or.kr' },
  ],
  'traffic-fine-check': [
    { label: '경찰청 교통민원24 과태료 조회 (efine.go.kr)', url: 'https://www.efine.go.kr' },
    { label: '국가법령정보센터 질서위반행위규제법 (law.go.kr)', url: 'https://www.law.go.kr/법령/질서위반행위규제법' },
    { label: '국가법령정보센터 도로교통법 (law.go.kr)', url: 'https://www.law.go.kr/법령/도로교통법' },
    { label: '국가법령정보센터 도로교통법 시행규칙 (law.go.kr)', url: 'https://www.law.go.kr/법령/도로교통법시행규칙' },
    { label: '경찰청 교통 과태료 모바일 전자고지 안내 (korea.kr)', url: 'https://www.korea.kr/briefing/pressReleaseView.do?newsId=156789324' },
  ],
  'car-inspection-check': [
    { label: '한국교통안전공단 자동차검사 안내 (kotsa.or.kr)', url: 'https://www.kotsa.or.kr' },
    { label: '국가법령정보센터 자동차관리법 시행규칙 제77조 검사 기간 (law.go.kr)', url: 'https://www.law.go.kr/법령/자동차관리법시행규칙/제77조' },
  ],
  'iros-search-fail': [
    { label: '대법원 인터넷등기소 (iros.go.kr)', url: 'https://www.iros.go.kr' },
    { label: '국가법령정보센터 등기사항증명서 등 수수료규칙 (law.go.kr)', url: 'https://www.law.go.kr/법령/등기사항증명서등수수료규칙' },
    { label: '행정안전부 주소정보누리집 (juso.go.kr)', url: 'https://www.juso.go.kr' },
    { label: '정부24 건축물대장 발급·열람 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000098' },
  ],
  'kiosk-fingerprint-fail': [
    { label: '정책브리핑 무인민원발급기 지문 인식 안내 (korea.kr)', url: 'https://www.korea.kr/multi/visualNewsView.do?newsId=148909842' },
    { label: '전자가족관계등록시스템 가족관계증명서 발급 안내 (efamily.scourt.go.kr)', url: 'https://efamily.scourt.go.kr/cs/CsBltnWrtGuide.do?bltnbordId=0000007&guideCd=0000007001&guideYn=Y' },
    { label: '정부24 주민등록증 재발급 신청 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000018' },
    { label: '행정안전부 주민등록증 재발급·수수료 안내 (mois.go.kr)', url: 'https://www.mois.go.kr/frt/sub/a06/b06/IDCard_3/screen.do' },
    { label: '국가법령정보센터 주민등록법 시행령 (law.go.kr)', url: 'https://www.law.go.kr/법령/주민등록법시행령' },
  ],
  'nhis-refund-smishing': [
    { label: '국민건강보험 본인부담상한액 초과금 신청 (nhis.or.kr)', url: 'https://www.nhis.or.kr/nhis/minwon/minwonServiceBoard.do?mode=view&articleNo=10945830' },
    { label: '보건복지부 본인부담상한액 초과금 지급 안내 (mohw.go.kr)', url: 'https://www.mohw.go.kr/board.es?mid=a10503010100&bid=0027&act=view&list_no=1491727' },
    { label: '국세청 환급금 안내와 진위 확인 방법 (nts.go.kr)', url: 'https://www.nts.go.kr/nts/na/ntt/selectNttInfo.do?mi=2201&nttSn=1349690' },
    { label: '금융위원회 보이스피싱 통합 신고 1394 안내 (fsc.go.kr)', url: 'https://www.fsc.go.kr/no010101/86332' },
    { label: '한국인터넷진흥원 118 상담센터 (kisa.or.kr)', url: 'https://www.kisa.or.kr/118' },
  ],
  'gov24-print-refund': [
    { label: '정부24 전자결제 안내 (gov.kr)', url: 'https://www.gov.kr/new_info/customer/AA090_info_customer_elect.jsp' },
    { label: '정부24 자주묻는질문 — 수수료 구성 (gov.kr)', url: 'https://m.gov.kr/portal/faq/500' },
  ],
  'delegation-form-rejected': [
    { label: '국가법령정보센터 주민등록법 (law.go.kr)', url: 'https://www.law.go.kr/법령/주민등록법' },
    { label: '국가법령정보센터 주민등록법 시행규칙 (law.go.kr)', url: 'https://www.law.go.kr/법령/주민등록법시행규칙' },
    { label: '국가법령정보센터 인감증명법 시행령 (law.go.kr)', url: 'https://www.law.go.kr/법령/인감증명법시행령' },
    { label: '정부24 인감증명서 발급 안내 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000025' },
    { label: '정책브리핑 인감증명서 온라인 발급 (korea.kr)', url: 'https://www.korea.kr/news/policyNewsView.do?newsId=148928691' },
  ],
  'moving-report-mistake': [
    { label: '정부24 FAQ — 온라인 전입신고 세대주확인 (gov.kr)', url: 'https://www.gov.kr/portal/faq/869' },
    { label: '찾기쉬운 생활법령정보 — 전입신고 (easylaw.go.kr)', url: 'https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=666&csmfldClsfSeq=3&itrfldNo=4&itritmNo=1&itrrlNo=1' },
    { label: '정부24 전입신고 민원안내 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000016' },
  ],
  'sibling-document-issuance': [
    { label: '전자가족관계등록시스템 (efamily.scourt.go.kr)', url: 'https://efamily.scourt.go.kr' },
    { label: '정부24 주민등록표 등본(초본) 발급 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000015' },
    { label: '국가법령정보센터 주민등록법 (law.go.kr)', url: 'https://www.law.go.kr/법령/주민등록법' },
    { label: '국가법령정보센터 가족관계의 등록 등에 관한 법률 (law.go.kr)', url: 'https://www.law.go.kr/법령/가족관계의등록등에관한법률' },
  ],
  'basic-pension-history-management': [
    { label: '정책브리핑 기초연금 신청간주 제도 시행 (korea.kr)', url: 'https://www.korea.kr/multi/visualNewsView.do?newsId=148969138' },
    { label: '보건복지부 2026년 기초연금 선정기준액 (mohw.go.kr)', url: 'https://www.mohw.go.kr/board.es?mid=a10503010100&bid=0027&act=view&list_no=1488478' },
    { label: '보건복지부 기초연금 온라인 신청 개선 안내 (kdi.re.kr)', url: 'https://eiec.kdi.re.kr/policy/materialView.do?num=288747' },
    { label: '보건복지부 2026년 기초연금 사업안내 개정본 PDF — 경상남도 게시 (gyeongnam.go.kr)', url: 'https://welfare.gyeongnam.go.kr/board/atchDown.do?no=318' },
    { label: '사회보장정보시스템 수급희망 이력관리제 (ssis.or.kr)', url: 'https://www.ssis.or.kr/lay1/bbs/S1T67C101/B/101/view.do?article_seq=115442' },
  ],
  'seizure-protected-account': [
    { label: '찾기쉬운 생활법령정보 — 압류방지 전용통장 (easylaw.go.kr)', url: 'https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=1533&csmfldClsfSeq=13&itrfldNo=3&itritmNo=1&itrrlNo=1' },
    { label: '법무부 생계비계좌 안내 (moj.go.kr)', url: 'https://www.moj.go.kr/bbs/moj/189/603060/artclView.do' },
    { label: '법무부 민사집행법 시행령 개정 안내 (moj.go.kr)', url: 'https://www.moj.go.kr/bbs/moj/182/602667/artclView.do' },
    { label: '법무부 생계비계좌 초과분 분리송금 (moj.go.kr)', url: 'https://www.moj.go.kr/bbs/moj/182/611141/artclView.do' },
    { label: '복지로 행복지킴이통장 통합 안내 (bokjiro.go.kr)', url: 'https://www.bokjiro.go.kr/ssis-tbu/cms/pc/news/news/1307137_1114.html' },
    { label: '국민연금공단 안심통장 (nps.or.kr)', url: 'https://www.nps.or.kr' },
  ],
  'deceased-family-affairs': [
    { label: '정부24 안심상속 원스톱 서비스 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=17400000001' },
    { label: '행정안전부 안심상속 신청 기한 연장 안내 (korea.kr)', url: 'https://www.korea.kr/briefing/pressReleaseView.do?newsId=156793530' },
    { label: '금융위원회 사망자 명의 금융거래 차단 안내 (fsc.go.kr)', url: 'https://www.fsc.go.kr/no010101/87657' },
    { label: '금융감독원 상속인 금융거래조회 (fss.or.kr)', url: 'https://fss.or.kr/fss/cvpl/inhCerEc/main.do?menuNo=200010' },
    { label: '국세청 상속세 신고 안내 (nts.go.kr)', url: 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2328&cntntsId=7722' },
    { label: '국민콜110 취득세 지분 전자신고 문답 (110.go.kr)', url: 'https://www.110.go.kr/data/counselView.do?num=A01_720906' },
    { label: '국가법령정보센터 자동차등록령 (law.go.kr)', url: 'https://www.law.go.kr/법령/자동차등록령' },
  ],
  'voluntary-continuous-insurance': [
    { label: '국민건강보험 임의계속가입 안내 (nhis.or.kr)', url: 'https://www.nhis.or.kr/nhis/policy/wbhada05500m01.do' },
    { label: '국민건강보험 소득 정산제도 안내 (nhis.or.kr)', url: 'https://www.nhis.or.kr/nhis/minwon/wbhapa01000m01.do?mode=view&articleNo=10946867' },
    { label: '국가법령정보센터 국민건강보험법 시행령 (law.go.kr)', url: 'https://www.law.go.kr/법령/국민건강보험법시행령' },
    { label: '국가법령정보센터 국민건강보험법 시행규칙 (law.go.kr)', url: 'https://www.law.go.kr/법령/국민건강보험법시행규칙' },
    { label: '찾기쉬운 생활법령정보 — 실업자의 직장가입자 자격 유지 (easylaw.go.kr)', url: 'https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=1063&csmfldClsfSeq=13&itrfldNo=2&itritmNo=1&itrrlNo=3' },
  ],
  'minor-child-documents': [
    { label: '전자가족관계등록시스템 발급 안내 (efamily.scourt.go.kr)', url: 'https://efamily.scourt.go.kr' },
    { label: '정부24 출입국에 관한 사실증명 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12700000024' },
    { label: '행정안전부 자녀 출입국 증명 온라인 대리 발급 안내 (korea.kr)', url: 'https://www.korea.kr/briefing/pressReleaseView.do?newsId=156773550' },
    { label: '정부24 주민등록표 등본(초본) 발급 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000015' },
    { label: '찾기쉬운 생활법령정보 — 가족관계등록부 발급·열람 (easylaw.go.kr)', url: 'https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=707&csmfldClsfSeq=1&itrfldNo=1&itritmNo=1&itrrlNo=2' },
    { label: '국가법령정보센터 주민등록법 (law.go.kr)', url: 'https://www.law.go.kr/법령/주민등록법' },
    { label: '행정안전부 등·초본 관계 표시 변경 안내 (korea.kr)', url: 'https://www.korea.kr/briefing/pressReleaseView.do?newsId=156786805' },
  ],
  'auto-debit-still-charged': [
    { label: '계좌정보통합관리서비스 페이인포 (payinfo.or.kr)', url: 'https://www.payinfo.or.kr' },
    { label: '페이인포 이용안내 — 계좌·자동이체 통합관리 (payinfo.or.kr)', url: 'https://www.payinfo.or.kr/guide/useguideAcntcb.do?menu=4' },
    { label: '금융감독원 (fss.or.kr)', url: 'https://www.fss.or.kr' },
  ],
  'car-transfer-seller-proxy': [
    { label: '찾기쉬운 생활법령정보 자동차 이전등록 (easylaw.go.kr)', url: 'https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=675&csmfldClsfSeq=11&itrfldNo=1&itritmNo=2&itrrlNo=3' },
    { label: '정부24 자동차 이전등록 신청 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?HighCtgCD=A09006&CappBizCD=15000000370' },
    { label: '국가법령정보센터 지방세법 제130조 (law.go.kr)', url: 'https://www.law.go.kr/법령/지방세법/제130조' },
    { label: '국가법령정보센터 지방세법 제132조 (law.go.kr)', url: 'https://www.law.go.kr/법령/지방세법/제132조' },
    { label: '국가법령정보센터 질서위반행위규제법 (law.go.kr)', url: 'https://www.law.go.kr/법령/질서위반행위규제법' },
  ],
  'school-entry-notice': [
    { label: '정부24 취학통지서 온라인 신청·발급 (gov.kr)', url: 'https://www.gov.kr/portal/service/serviceInfo/134200005008' },
    { label: '정책브리핑 2027학년도 취학통지 안내 (korea.kr)', url: 'https://www.korea.kr/multi/visualNewsView.do?newsId=148975545' },
    { label: '교육부 2027학년도 초등학교 취학통지·예비소집 안내 (kdi.re.kr)', url: 'https://eiec.kdi.re.kr/policy/materialView.do?num=289994' },
    { label: '학구도안내서비스 초등학교 취학 사무 절차 (schoolzone.emac.kr)', url: 'https://schoolzone.emac.kr/institution/procedures.do' },
  ],
  'residence-unknown-registration': [
    { label: '국가법령정보센터 주민등록법 (law.go.kr)', url: 'https://www.law.go.kr/LSW/lsInfoP.do?urlMode=lsInfoP&lsId=001655' },
    { label: '정부24 주민등록 재등록 신고 (gov.kr)', url: 'https://www.gov.kr/mw/AA020InfoCappView.do?HighCtgCD=A01010&CappBizCD=13100000011' },
  ],
  'unemployment-pension-credit': [
    { label: '국민연금공단 실업크레딧 신청 (nps.or.kr)', url: 'https://www.nps.or.kr/elctcvlcpt/comm/getOHAC0000M5.do?menuId=MN24001073' },
    { label: '정부24 실업크레딧 지원 (gov.kr)', url: 'https://www.gov.kr/portal/service/serviceInfo/B55201500004' },
    { label: '국민연금공단 실업크레딧 부담액 안내 (npsonair.kr)', url: 'https://www.npsonair.kr/advantages/detail.html?strIdx=4033' },
    { label: '국가법령정보센터 국민연금법 시행령 (law.go.kr)', url: 'https://www.law.go.kr/법령/국민연금법시행령' },
  ],
  'energy-voucher-overlap': [
    { label: '에너지바우처 지원 안내 (energyv.or.kr)', url: 'https://www.energyv.or.kr/info/support_info.do' },
    { label: '연탄전환 에너지바우처 안내 (energyv.or.kr)', url: 'https://www.energyv.or.kr/info/coal_support_info.do' },
    { label: '연탄전환 에너지바우처 신청안내 (energyv.or.kr)', url: 'https://www.energyv.or.kr/info/coal_apl_info.do' },
    { label: '등유바우처 안내 — 2024년도 신청 종료 (energyv.or.kr)', url: 'https://www.energyv.or.kr/info/heato_info.do' },
    { label: '정부24 연탄쿠폰 신청 안내 — 금액은 2025년 기준 (gov.kr)', url: 'https://www.gov.kr/portal/service/serviceInfo/145000000111' },
    { label: '국가법령정보센터 에너지법 (law.go.kr)', url: 'https://www.law.go.kr/법령/에너지법' },
  ],
  'lease-report-fixed-date': [
    { label: '부동산거래관리시스템 주택임대차계약신고 (rtms.molit.go.kr)', url: 'https://rtms.molit.go.kr/main/serviceInfo.do' },
    { label: '찾기쉬운 생활법령정보 주택 임대차 계약 신고제 (easylaw.go.kr)', url: 'https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=629&csmfldClsfSeq=3&itrfldNo=2&itritmNo=2&itrrlNo=5' },
    { label: '국가법령정보센터 부동산 거래신고 등에 관한 법률 시행령 (law.go.kr)', url: 'https://www.law.go.kr/법령/부동산거래신고등에관한법률시행령' },
    { label: '국가법령정보센터 전남광주통합특별시 설치를 위한 특별법 (law.go.kr)', url: 'https://www.law.go.kr/법령/전남광주통합특별시설치를위한특별법' },
  ],
  'utility-discount-reapply': [
    { label: '한국전력공사 복지할인 안내 (kepco.co.kr)', url: 'https://online.kepco.co.kr/MIM021D00' },
    { label: '정부24 요금감면 일괄신청 (gov.kr)', url: 'https://www.gov.kr/portal/service/serviceInfo/174100000049' },
    { label: '한국가스공사 도시가스요금경감 안내 (kogas.or.kr)', url: 'https://www.kogas.or.kr/site/koGas/1020408010000' },
  ],
  'health-checkup-target-check': [
    { label: '국민건강보험 일반건강검진 실시안내 (nhis.or.kr)', url: 'https://www.nhis.or.kr/nhis/healthin/wbhaca04500m01.do' },
    { label: '국민건강보험 검진대상 조회 (nhis.or.kr)', url: 'https://www.nhis.or.kr/nhis/healthin/retrieveHealthinCheckUpTargetPerson.do' },
  ],
  'subsidy24-missing-benefits': [
    { label: '정부24 보조금24 맞춤안내 (gov.kr)', url: 'https://www.gov.kr/portal/rcvfvrSvc/main' },
    { label: '행정안전부 보조금24 안내 (mois.go.kr)', url: 'https://www.mois.go.kr' },
  ],
  'car-tax-exemption-clawback': [
    { label: '국가법령정보센터 지방세특례제한법 (law.go.kr)', url: 'https://www.law.go.kr/법령/지방세특례제한법' },
    { label: '찾기쉬운 생활법령정보 다자녀가구 자동차 취득세 감면 (easylaw.go.kr)', url: 'https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=1126&csmfldClsfSeq=13&itrfldNo=6&itritmNo=1&itrrlNo=1' },
  ],
  'bulky-waste-fee-analysis': [
    { label: '공공데이터포털 전국대형폐기물수거수수료정보표준데이터 (data.go.kr)', url: 'https://www.data.go.kr/data/15114146/standard.do' },
    { label: '폐가전제품 무상방문수거 (15990903.or.kr)', url: 'https://www.15990903.or.kr' },
  ],
  'trash-bag-price-analysis': [
    { label: '공공데이터포털 전국종량제봉투가격표준데이터 (data.go.kr)', url: 'https://www.data.go.kr/tcs/dss/selectStdDataDetailView.do?publicDataPk=15025538' },
    { label: '행정안전부 지방물가정보 (mois.go.kr)', url: 'https://www.mois.go.kr/frt/sub/a02/lpid010102/screen.do' },
  ],
};
