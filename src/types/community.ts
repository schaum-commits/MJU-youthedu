import { Timestamp } from 'firebase/firestore';

export type DegreeProgram = '석사과정' | '박사과정' | '석박사통합과정';
export type AcademicStatus = '재학' | '수료' | '졸업';
export type MembershipStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export type ActivityCategory = '학술·세미나' | '원우 교류' | '현장 탐방' | '공지사항' | '외부 학술 행사';
export type BoardCategory = '공지사항' | '스터디 모집' | '학사·논문 Q&A' | '자유게시판';
export type RecruitStatus = '모집중' | '마감' | '해당없음';
export type TrendCategory =
  | '청소년정책·제도'
  | '상담·심리지원'
  | '디지털·미디어'
  | '진로·자립지원'
  | '학술논문·방법론'
  | '학회·공모전';

export type PageTab =
  | 'home'
  | 'activities'
  | 'board'
  | 'youthTrends'
  | 'kakao'
  | 'directory'
  | 'admin';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'schaum@mju.ac.kr';

export const DEFAULT_KAKAO_CHAT_URL = 'https://invite.kakao.com/tc/sFZLj874sv';

export function resolveKakaoChatUrl(url?: string): string {
  const trimmed = url?.trim();
  if (!trimmed || trimmed === 'https://open.kakao.com/o/mju-youth-council-demo') {
    return DEFAULT_KAKAO_CHAT_URL;
  }
  return trimmed;
}

export function formatAdmissionTerm(value?: string): string {
  const trimmed = value?.trim() || '';
  if (!trimmed || trimmed === '제18대 원우회') {
    return '2026학년도 1학기';
  }
  return trimmed;
}

export const COVER_IMAGE_URL = './src/assets/images/mju_bangmok_campus_1794821245874.jpg';

export const ACTIVITY_PRESET_IMAGES = [
  {
    label: '명지대 방목학술정보관',
    url: './src/assets/images/mju_bangmok_campus_1794821245874.jpg',
  },
  {
    label: '대학원 오리엔테이션',
    url: './src/assets/images/activity_orientation_1794820293430.jpg',
  },
  {
    label: '학술 콜로퀴엄·세미나',
    url: './src/assets/images/activity_colloquium_1794820293288.jpg',
  },
  {
    label: '청소년기관 현장 탐방',
    url: './src/assets/images/activity_fieldtrip_1794820292222.jpg',
  },
  {
    label: '명지대 캠퍼스 교정',
    url: './src/assets/images/mju_campus_cover_1794820292268.jpg',
  },
];

export const LIMITS = {
  displayName: 60,
  cohort: 40,
  studentId: 30,
  researchInterest: 200,
  applicationNote: 400,
  roleTitle: 60,
  title: 120,
  trendTitle: 150,
  summary: 300,
  activityContent: 6000,
  boardContent: 10000,
  trendSummary: 5000,
  keyTakeaway: 500,
  commentContent: 1500,
  studySchedule: 120,
  source: 100,
  publishedPeriod: 30,
  url: 400,
  trendUrl: 500,
  location: 120,
  eventDate: 40,
} as const;

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  cohort: string;
  program: DegreeProgram;
  academicStatus: AcademicStatus;
  studentId: string;
  researchInterest?: string;
  applicationNote?: string;
  status: MembershipStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface MemberPublic {
  uid: string;
  displayName: string;
  cohort: string;
  program: DegreeProgram;
  academicStatus: AcademicStatus;
  researchInterest?: string;
  roleTitle: string;
  updatedAt: Timestamp;
}

export interface AdminRecord {
  uid: string;
  email: string;
  displayName: string;
  grantedBy: string;
  createdAt: Timestamp;
}

export interface PublicSettings {
  councilName: string;
  semesterLabel: string;
  welcomeHeadline: string;
  welcomeSummary: string;
  executiveNotice?: string;
  departmentIntro?: string;
  coverImageUrl?: string;
  updatedAt: Timestamp;
}

export interface CommunityLinks {
  mainChatTitle: string;
  mainChatUrl: string;
  mainChatPasscode?: string;
  studyChatTitle?: string;
  studyChatUrl?: string;
  roomRules?: string;
  updatedAt: Timestamp;
}

export interface CouncilActivity {
  id: string;
  title: string;
  category: ActivityCategory;
  eventDate: string;
  location: string;
  summary: string;
  content: string;
  imageUrl?: string;
  isPublished: boolean;
  authorUid: string;
  authorName: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface BoardPost {
  id: string;
  title: string;
  category: BoardCategory;
  content: string;
  isPinned: boolean;
  recruitStatus: RecruitStatus;
  studySchedule?: string;
  authorUid: string;
  authorName: string;
  authorCohort: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface BoardComment {
  id: string;
  postId: string;
  authorUid: string;
  authorName: string;
  authorCohort: string;
  content: string;
  createdAt: Timestamp;
}

export interface ResearchTrend {
  id: string;
  title: string;
  category: TrendCategory;
  source: string;
  publishedPeriod: string;
  externalUrl?: string;
  summary: string;
  keyTakeaway?: string;
  isPinned: boolean;
  authorUid: string;
  authorName: string;
  authorCohort: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ResearchComment {
  id: string;
  trendId: string;
  authorUid: string;
  authorName: string;
  authorCohort: string;
  content: string;
  createdAt: Timestamp;
}

export interface TrendBookmark {
  trendId: string;
  title: string;
  createdAt: Timestamp;
}

export type ResearchSyncStatusType = 'idle' | 'syncing' | 'success' | 'error';
export type ResearchSyncMode = 'initial_1y' | 'biweekly' | 'monthly' | 'manual';

export interface ResearchSyncStatus {
  autoEnabled: boolean;
  intervalDays: number;
  lastSyncedAt?: Timestamp;
  nextSyncAt?: Timestamp;
  lastSyncStatus: ResearchSyncStatusType;
  lastSyncMode?: ResearchSyncMode;
  lastSyncCount: number;
  lastSyncMessage?: string;
  windowLabel?: string;
  scheduleCron?: string;
  timezone?: string;
  koreanCoverageNotice?: string;
  updatedByUid: string;
  updatedByName: string;
  updatedAt: Timestamp;
}

export const YOUTH_RESEARCH_CATEGORIES = [
  '청소년지도 및 청소년 활동',
  '청소년 진로 및 리더십',
  '청소년 참여 및 사회적 성장',
  'AI 및 디지털 시대의 청소년',
  '청소년 교육 및 평생학습',
  '청소년 문제 및 사회 변화',
] as const;

export type YouthResearchCategory = (typeof YOUTH_RESEARCH_CATEGORIES)[number];

export const PUBLICATION_STATUSES = [
  '정식 게재 확인',
  '온라인 선출판 확인',
  '게재 확정(정식 권·호 배정 전)',
  '프리프린트',
  '학위논문',
  '학술대회 발표자료',
  '미출판 자료',
  '게재 여부 미확인',
] as const;

export type PublicationStatus = (typeof PUBLICATION_STATUSES)[number];
export type DoiCheckStatus = 'verified' | 'mismatch' | 'unreachable' | 'missing' | 'unverified';
export type MetadataVerificationResult = 'verified' | 'partial' | 'failed' | 'pending';
export type PdfSourceType = 'official_publisher' | 'official_repository' | 'none';

export const PUBLICATION_STATUS_BADGE_MAP: Record<
  PublicationStatus,
  {
    label: string;
    group: 'formal' | 'online_first' | 'accepted' | 'unverified' | 'separate';
    description: string;
  }
> = {
  '정식 게재 확인': {
    label: '확인 완료',
    group: 'formal',
    description: '공인 학술 데이터베이스(Crossref/OpenAlex/KCI)에서 DOI·학술지·권·호·저자 등 정식 게재 서지정보가 확인된 논문',
  },
  '온라인 선출판 확인': {
    label: '온라인 선출판',
    group: 'online_first',
    description: '정식 권·호 배정 전 온라인으로 먼저 공개(Online First / Early View)된 학술지 논문',
  },
  '게재 확정(정식 권·호 배정 전)': {
    label: '게재 확정',
    group: 'accepted',
    description: '학술지 게재가 확정되었으나 정식 권·호·페이지 배정 전인 논문',
  },
  '프리프린트': {
    label: '프리프린트',
    group: 'separate',
    description: '동료심사 및 정식 학술지 게재 전 사전 공개 원고 (정식 게재 통계 제외)',
  },
  '학위논문': {
    label: '학위논문',
    group: 'separate',
    description: '석사·박사 학위논문 자료 (정식 학술지 게재 통계 제외)',
  },
  '학술대회 발표자료': {
    label: '학술대회 발표자료',
    group: 'separate',
    description: '학술대회 프로시딩·발표자료 (정식 학술지 게재 통계 제외)',
  },
  '미출판 자료': {
    label: '미출판 자료',
    group: 'separate',
    description: '정식 출판 여부가 확인되지 않은 작업논문·미출판 원고 (정식 게재 통계 제외)',
  },
  '게재 여부 미확인': {
    label: '검증 필요',
    group: 'unverified',
    description: 'DOI 연결 또는 학술지 서지정보 교차 확인이 완료되지 않은 자료 (정식 게재 통계 제외)',
  },
};

export interface PaperRecord {
  paperId: string;
  title: string;
  authors: string[];
  journalName: string;
  publicationDate: string;
  language: string;
  region: 'domestic' | 'international';
  abstract: string;
  keywords: string[];
  doi?: string;
  openAlexId?: string;
  crossrefId?: string;
  paperUrl?: string;
  source: string;
  openAccess: boolean;
  citedByCount?: number;
  mainCategory: YouthResearchCategory;
  relatedCategories: YouthResearchCategory[];
  researchPurpose?: string;
  researchBackground?: string;
  researchQuestion?: string;
  researchMethod?: string;
  researchTarget?: string;
  researchFindings?: string;
  researchLimitations?: string;
  practicalImplications?: string;
  policyImplications?: string;
  easySummary?: string;
  analysisBasis: string;
  analysisStatus: 'completed' | 'failed' | 'pending';
  analysisError?: string;
  isPublished: boolean;
  aiAnalysisDate?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  initialCollectionSource?: string;
  officialJournalUrl?: string;
  doiCheckStatus?: DoiCheckStatus;
  doiCheckResult?: string;
  metadataVerificationResult?: MetadataVerificationResult;
  publicationStatus?: PublicationStatus;
  lastVerifiedAt?: string;
  officialPdfUrl?: string;
  pdfSource?: string;
  pdfSourceType?: PdfSourceType;
  verificationFailureReason?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface MonthlyTrendReport {
  reportId: string;
  monthLabel: string;
  periodRange: string;
  totalPapersCount: number;
  newPapersCount: number;
  domesticCount: number;
  internationalCount: number;
  categoryFlows: string;
  notablePapers: string;
  keyThemes: string;
  commonFindings: string;
  researchGaps: string;
  fieldImplications: string;
  isPublished: boolean;
  createdByUid: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ResearchSyncLog {
  logId: string;
  triggerType: 'manual' | 'scheduled_monthly' | 'retry_failed';
  status: 'success' | 'partial' | 'error';
  collectedCount: number;
  newPapersCount: number;
  domesticCount: number;
  internationalCount: number;
  analyzedSuccessCount: number;
  analyzedFailedCount: number;
  openAlexCalls: number;
  crossrefCalls: number;
  geminiCalls: number;
  estimatedTokens: number;
  collectionErrors: string[];
  analysisErrors: string[];
  koreanCoverageNotice?: string;
  executedByUid: string;
  executedByName: string;
  createdAt: Timestamp;
}


