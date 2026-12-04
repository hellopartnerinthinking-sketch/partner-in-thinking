import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Lock,
  LogOut,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { BRAND_ASSETS } from '../data/content';
import {
  auth,
  googleProvider,
  isAdminUser,
  PRIMARY_ADMIN_EMAIL,
} from '../lib/firebase';
import {
  INQUIRY_STATUSES,
  InquiryRecord,
  InquiryStatus,
  subscribeInquiries,
  updateInquiryStatus,
} from '../lib/inquiries';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AdminTab = 'inquiries' | 'meta';
type StatusFilter = '전체' | InquiryStatus;

function formatKoreanDateTime(date: Date | null): string {
  if (!date) return '접수 시각 기록 중';
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${y}.${m}.${d} ${hh}:${mm}`;
}

function escapeCsvCell(value: string): string {
  const escaped = value.replace(/"/g, '""');
  return `"${escaped}"`;
}

function getMetaTagContent(selector: string, attr = 'content'): string {
  if (typeof document === 'undefined') return '';
  const el = document.querySelector(selector);
  return el?.getAttribute(attr) ?? '';
}

export function AdminDashboardModal({ isOpen, onClose }: AdminDashboardModalProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('전체');
  const [searchQuery, setSearchQuery] = useState('');

  const isAuthorizedAdmin = isAdminUser(user);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Subscribe to Firestore inquiries ONLY when modal is open, auth is ready, and user is a verified admin
  useEffect(() => {
    if (!isOpen || !authReady || !isAuthorizedAdmin) {
      setInquiries([]);
      setLoadingInquiries(false);
      return;
    }

    setLoadingInquiries(true);
    setFetchError(null);

    const unsubscribe = subscribeInquiries(
      (records) => {
        setInquiries(records);
        setLoadingInquiries(false);
      },
      () => {
        setFetchError(
          '신청 내역을 불러오는 중 권한 또는 연결 오류가 발생했습니다. 관리자 계정 로그인 상태를 확인해 주세요.'
        );
        setLoadingInquiries(false);
      }
    );

    return () => unsubscribe();
  }, [isOpen, authReady, isAuthorizedAdmin]);

  const counts = useMemo(() => {
    return {
      all: inquiries.length,
      pending: inquiries.filter((item) => item.status === '대기중').length,
      contacted: inquiries.filter((item) => item.status === '연락완료').length,
      confirmed: inquiries.filter((item) => item.status === '세션확정').length,
    };
  }, [inquiries]);

  const filteredInquiries = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      const matchesStatus = statusFilter === '전체' || item.status === statusFilter;
      if (!matchesStatus) return false;
      if (!keyword) return true;
      return (
        item.name.toLowerCase().includes(keyword) ||
        item.contact.toLowerCase().includes(keyword) ||
        item.topic.toLowerCase().includes(keyword) ||
        item.situation.toLowerCase().includes(keyword) ||
        item.communicationMode.toLowerCase().includes(keyword) ||
        item.scheduleWindow.toLowerCase().includes(keyword)
      );
    });
  }, [inquiries, statusFilter, searchQuery]);

  const metaPreview = useMemo(() => {
    if (typeof document === 'undefined') {
      return {
        title: 'PARTNER IN THINKING | 생각 파트너 — Complexity to Clarity',
        description:
          '커리어의 기로와 복잡한 직장 내 관계 속에서 지금 상황을 진단하고 현실적인 선택지와 실행 전략을 설계하는 1:1 전략 파트너.',
        ogTitle: 'PARTNER IN THINKING | 생각 파트너',
        ogDescription:
          'Complexity to Clarity. 상사·팀원 관계, 이직·커리어 전환, 리더십 포지셔닝을 위한 1:1 전략 파트너십.',
        ogUrl: 'https://partnerinthinking.com/',
        googleVerification: '',
        naverVerification: '',
      };
    }
    return {
      title: document.title,
      description: getMetaTagContent('meta[name="description"]'),
      ogTitle: getMetaTagContent('meta[property="og:title"]'),
      ogDescription: getMetaTagContent('meta[property="og:description"]'),
      ogUrl: getMetaTagContent('meta[property="og:url"]') || 'https://partnerinthinking.com/',
      googleVerification: getMetaTagContent('meta[name="google-site-verification"]'),
      naverVerification: getMetaTagContent('meta[name="naver-site-verification"]'),
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAdminSignIn = async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      if (message.includes('popup-closed-by-user')) {
        setAuthError('로그인이 취소되었습니다. 관리자 계정으로 다시 시도해 주세요.');
      } else {
        setAuthError('Google 로그인 중 문제가 발생했습니다. 팝업 차단 여부를 확인해 주세요.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    await signOut(auth);
  };

  const handleStatusChange = async (inquiryId: string, nextStatus: InquiryStatus) => {
    setUpdatingId(inquiryId);
    setFetchError(null);
    try {
      await updateInquiryStatus(inquiryId, nextStatus);
    } catch {
      setFetchError('상태 변경 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDownloadCsv = () => {
    const targetList = filteredInquiries.length > 0 ? filteredInquiries : inquiries;
    const headers = [
      '접수일시',
      '상태',
      '성함(닉네임)',
      '연락처/이메일',
      '관심 주제',
      '희망 진행 방식',
      '희망 일정/시간대',
      '현재 상황 메모',
    ];
    const rows = targetList.map((item) => [
      formatKoreanDateTime(item.createdAt),
      item.status,
      item.name,
      item.contact,
      item.topic,
      item.communicationMode,
      item.scheduleWindow,
      item.situation,
    ]);

    const csvContent =
      '\uFEFF' +
      [headers, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `partner-in-thinking-inquiries-${dateStamp}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getStatusBadgeClasses = (status: InquiryStatus) => {
    if (status === '세션확정') {
      return 'bg-[#3A4F41] text-[#F7F5F0] border-[#3A4F41]';
    }
    if (status === '연락완료') {
      return 'bg-[#EFECE4] text-[#231F20] border-[#231F20]/25';
    }
    return 'bg-[#FAF9F5] text-[#6E6763] border-[#231F20]/15';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-dashboard-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#231F20]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-[#F7F5F0] border border-[#231F20]/18 rounded-sm shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dark Brown / Charcoal Admin Header */}
        <header className="bg-[#231F20] text-[#F7F5F0] px-5 sm:px-8 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <h2
                id="admin-dashboard-title"
                className="font-sans-ui text-base sm:text-lg font-semibold tracking-tight text-[#F7F5F0]"
              >
                1:1 파트너십 신청 관리
              </h2>
              <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-semibold tracking-wider bg-[#3A4F41] text-[#F7F5F0] rounded-sm">
                Admin
              </span>
            </div>
            {isAuthorizedAdmin && user?.email ? (
              <p className="text-xs text-[#F7F5F0]/75 tabular-nums">
                {user.email} · 총 {inquiries.length}건
              </p>
            ) : (
              <p className="text-xs text-[#F7F5F0]/70">
                PARTNER IN THINKING · 관리자 전용 콘솔
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            {isAuthorizedAdmin && (
              <>
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  disabled={inquiries.length === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#3A4F41] text-[#F7F5F0] hover:bg-[#4B6353] disabled:opacity-45 disabled:cursor-not-allowed rounded-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>CSV 다운로드</span>
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#F7F5F0]/25 text-[#F7F5F0] hover:bg-[#F7F5F0]/10 rounded-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>로그아웃</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="관리자 창 닫기"
              className="w-9 h-9 inline-flex items-center justify-center text-[#F7F5F0]/80 hover:text-[#F7F5F0] hover:bg-[#F7F5F0]/10 rounded-sm transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto">
          {!authReady ? (
            <div className="py-20 text-center text-sm text-[#6E6763]">
              인증 상태를 확인하고 있습니다...
            </div>
          ) : !user ? (
            /* Sign-in View */
            <div className="p-8 sm:p-14 flex items-center justify-center">
              <div className="max-w-md w-full bg-[#FAF9F5] border border-[#231F20]/12 rounded-sm p-7 sm:p-9 text-center space-y-5">
                <div className="w-10 h-10 mx-auto rounded-sm bg-[#3A4F41] text-[#F7F5F0] flex items-center justify-center">
                  <Lock className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans-ui text-lg font-semibold text-[#231F20]">
                    관리자 인증이 필요합니다
                  </h3>
                  <p className="text-sm leading-[1.65] text-[#4A4442]">
                    고객의 비밀 보장을 위해 허가된 관리자 계정(
                    <span className="font-medium text-[#231F20]">{PRIMARY_ADMIN_EMAIL}</span>)으로
                    로그인한 경우에만 신청 내역을 열람할 수 있습니다.
                  </p>
                </div>

                {authError && (
                  <p role="alert" className="text-xs text-[#9E2A2B] font-medium">
                    {authError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleAdminSignIn}
                  disabled={authLoading}
                  className="w-full py-3 px-5 text-sm font-medium bg-[#231F20] text-[#F7F5F0] hover:bg-[#3A4F41] disabled:opacity-60 rounded-sm transition-colors cursor-pointer"
                >
                  {authLoading ? '로그인 창 여는 중...' : 'Google 계정으로 관리자 로그인'}
                </button>
              </div>
            </div>
          ) : !isAuthorizedAdmin ? (
            /* Signed in as non-admin account */
            <div className="p-8 sm:p-14 flex items-center justify-center">
              <div className="max-w-md w-full bg-[#FAF9F5] border border-[#9E2A2B]/25 rounded-sm p-7 sm:p-9 text-center space-y-5">
                <div className="w-10 h-10 mx-auto rounded-sm bg-[#9E2A2B]/10 text-[#9E2A2B] flex items-center justify-center">
                  <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans-ui text-lg font-semibold text-[#231F20]">
                    접근 권한이 없는 계정입니다
                  </h3>
                  <p className="text-sm leading-[1.65] text-[#4A4442]">
                    현재 <span className="font-medium text-[#231F20]">{user.email}</span> 계정으로
                    로그인되어 있습니다. 관리자 계정(
                    <span className="font-medium text-[#231F20]">{PRIMARY_ADMIN_EMAIL}</span>)으로
                    다시 로그인해 주세요.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={handleAdminSignIn}
                    disabled={authLoading}
                    className="flex-1 py-2.5 px-4 text-xs font-medium bg-[#231F20] text-[#F7F5F0] hover:bg-[#3A4F41] rounded-sm transition-colors cursor-pointer"
                  >
                    다른 계정으로 로그인
                  </button>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="flex-1 py-2.5 px-4 text-xs font-medium border border-[#231F20]/20 text-[#231F20] hover:bg-[#EFECE4] rounded-sm transition-colors cursor-pointer"
                  >
                    로그아웃
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Authorized Admin Dashboard View */
            <div>
              {/* Primary Tabs */}
              <div className="bg-[#FAF9F5] border-b border-[#231F20]/12 px-5 sm:px-8 flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => setActiveTab('inquiries')}
                  className={`py-3.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'inquiries'
                      ? 'border-[#3A4F41] text-[#231F20]'
                      : 'border-transparent text-[#6E6763] hover:text-[#231F20]'
                  }`}
                >
                  신청 내역 관리 ({inquiries.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('meta')}
                  className={`py-3.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'meta'
                      ? 'border-[#3A4F41] text-[#231F20]'
                      : 'border-transparent text-[#6E6763] hover:text-[#231F20]'
                  }`}
                >
                  SNS 썸네일 &amp; 메타태그 미리보기
                </button>
              </div>

              {activeTab === 'inquiries' ? (
                <div className="p-5 sm:p-8 space-y-6">
                  {/* Status Filter Tabs & Search Input */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {(
                        [
                          { key: '전체', label: `전체 (${counts.all})` },
                          { key: '대기중', label: `대기중 (${counts.pending})` },
                          { key: '연락완료', label: `연락완료 (${counts.contacted})` },
                          { key: '세션확정', label: `세션확정 (${counts.confirmed})` },
                        ] as { key: StatusFilter; label: string }[]
                      ).map((tab) => {
                        const isSelected = statusFilter === tab.key;
                        return (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => setStatusFilter(tab.key)}
                            className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                              isSelected
                                ? 'bg-[#3A4F41] text-[#F7F5F0] border-[#3A4F41]'
                                : 'bg-[#FAF9F5] text-[#4A4442] border-[#231F20]/15 hover:border-[#231F20]/35'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative w-full md:w-72">
                      <Search
                        className="w-4 h-4 text-[#6E6763] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="이름, 연락처, 고민 검색..."
                        aria-label="신청 내역 검색"
                        className="w-full pl-10 pr-3.5 py-2 text-xs sm:text-sm bg-[#FAF9F5] border border-[#231F20]/18 rounded-sm text-[#231F20] placeholder:text-[#6E6763]/75 focus:border-[#3A4F41] transition-colors"
                      />
                    </div>
                  </div>

                  {fetchError && (
                    <div
                      role="alert"
                      className="p-4 text-xs text-[#9E2A2B] bg-[#9E2A2B]/8 border border-[#9E2A2B]/25 rounded-sm"
                    >
                      {fetchError}
                    </div>
                  )}

                  {/* Inquiry List / Loading / Empty State */}
                  {loadingInquiries ? (
                    <div className="py-16 text-center text-sm text-[#6E6763]">
                      실시간 신청 내역을 불러오는 중입니다...
                    </div>
                  ) : filteredInquiries.length === 0 ? (
                    <div className="bg-[#FAF9F5] border border-[#231F20]/12 rounded-sm py-16 px-6 text-center space-y-2">
                      <p className="text-sm font-semibold text-[#231F20]">
                        해당 조건의 신청 내역이 없습니다.
                      </p>
                      <p className="text-xs text-[#6E6763]">
                        고객이 1:1 파트너십을 신청하면 이곳에 즉시 실시간으로 등록됩니다.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredInquiries.map((item) => {
                        const isUpdating = updatingId === item.id;
                        return (
                          <article
                            key={item.id}
                            className="bg-[#FAF9F5] border border-[#231F20]/12 rounded-sm p-5 sm:p-6 space-y-4"
                          >
                            {/* Top Row: Applicant Info & Status Control */}
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#231F20]/10">
                              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                <span
                                  className={`inline-flex items-center px-2.5 py-0.5 text-[11px] font-semibold border rounded-sm ${getStatusBadgeClasses(
                                    item.status
                                  )}`}
                                >
                                  {item.status}
                                </span>
                                <h3 className="font-sans-ui text-base font-semibold text-[#231F20]">
                                  {item.name}
                                </h3>
                                <span className="text-sm font-medium text-[#3A4F41]">
                                  {item.contact}
                                </span>
                                <span className="text-xs text-[#6E6763] tabular-nums">
                                  {formatKoreanDateTime(item.createdAt)}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <span className="text-xs text-[#6E6763]">상태 변경:</span>
                                <div className="inline-flex rounded-sm border border-[#231F20]/15 overflow-hidden">
                                  {INQUIRY_STATUSES.map((statusOption) => {
                                    const active = item.status === statusOption;
                                    return (
                                      <button
                                        key={statusOption}
                                        type="button"
                                        disabled={isUpdating || active}
                                        onClick={() => handleStatusChange(item.id, statusOption)}
                                        className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer disabled:cursor-default ${
                                          active
                                            ? 'bg-[#231F20] text-[#F7F5F0]'
                                            : 'bg-[#F7F5F0] text-[#4A4442] hover:bg-[#EFECE4]'
                                        }`}
                                      >
                                        {statusOption}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>

                            {/* Metadata Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-[#EFECE4]/55 px-4 py-3 rounded-sm">
                              <div>
                                <span className="text-[#6E6763] block mb-0.5">관심 주제</span>
                                <span className="font-semibold text-[#231F20]">{item.topic}</span>
                              </div>
                              <div>
                                <span className="text-[#6E6763] block mb-0.5">희망 진행 방식</span>
                                <span className="font-semibold text-[#231F20]">
                                  {item.communicationMode}
                                </span>
                              </div>
                              <div>
                                <span className="text-[#6E6763] block mb-0.5">희망 일정 / 시간대</span>
                                <span className="font-semibold text-[#231F20]">
                                  {item.scheduleWindow}
                                </span>
                              </div>
                            </div>

                            {/* Situation Note */}
                            <div>
                              <p className="text-xs font-semibold text-[#6E6763] mb-1.5">
                                현재 상황 메모
                              </p>
                              <p className="text-sm leading-[1.68] text-[#231F20] whitespace-pre-wrap">
                                {item.situation}
                              </p>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                /* Tab 2: SNS Thumbnail & Meta Tags Preview */
                <div className="p-5 sm:p-8 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* OpenGraph Card Preview */}
                    <div className="lg:col-span-6 space-y-3">
                      <p className="text-xs font-semibold text-[#3A4F41] tracking-wide">
                        카카오톡 · 링크드인 · 네이버 공유 카드 미리보기
                      </p>
                      <div className="bg-[#FAF9F5] border border-[#231F20]/15 rounded-sm overflow-hidden max-w-md">
                        <div className="aspect-[1.91/1] bg-[#EFECE4] overflow-hidden border-b border-[#231F20]/10">
                          <img
                            src={BRAND_ASSETS.heroImage}
                            alt="PARTNER IN THINKING OpenGraph 썸네일 미리보기"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4 space-y-1.5">
                          <p className="text-[11px] text-[#6E6763] truncate">
                            {metaPreview.ogUrl}
                          </p>
                          <p className="font-sans-ui text-sm font-semibold text-[#231F20]">
                            {metaPreview.ogTitle}
                          </p>
                          <p className="text-xs leading-[1.55] text-[#4A4442] line-clamp-2">
                            {metaPreview.ogDescription}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Meta Tag & Search Verification Checklist */}
                    <div className="lg:col-span-6 bg-[#FAF9F5] border border-[#231F20]/12 rounded-sm p-5 sm:p-6 space-y-4">
                      <p className="text-xs font-semibold text-[#3A4F41] tracking-wide">
                        검색엔진 등록 &amp; 메타태그 적용 현황
                      </p>

                      <dl className="space-y-3 text-xs">
                        <div>
                          <dt className="text-[#6E6763] mb-0.5">Title</dt>
                          <dd className="font-medium text-[#231F20]">{metaPreview.title}</dd>
                        </div>
                        <div>
                          <dt className="text-[#6E6763] mb-0.5">Meta Description</dt>
                          <dd className="text-[#4A4442] leading-[1.6]">
                            {metaPreview.description}
                          </dd>
                        </div>
                        <div className="pt-3 border-t border-[#231F20]/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 text-[#3A4F41] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="font-semibold text-[#231F20]">Google Search Console</p>
                              <p className="text-[11px] text-[#6E6763] break-all">
                                {metaPreview.googleVerification ? '인증 메타태그 적용됨' : '미설정'}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 text-[#3A4F41] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="font-semibold text-[#231F20]">Naver Search Advisor</p>
                              <p className="text-[11px] text-[#6E6763] break-all">
                                {metaPreview.naverVerification ? '인증 메타태그 적용됨' : '미설정'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </dl>

                      <div className="pt-3 border-t border-[#231F20]/10 flex flex-wrap gap-4 text-xs">
                        <a
                          href="/robots.txt"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#3A4F41] hover:underline"
                        >
                          <span>robots.txt 확인</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                        <a
                          href="/sitemap.xml"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#3A4F41] hover:underline"
                        >
                          <span>sitemap.xml 확인</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Security Notice Bar */}
        <footer className="bg-[#EFECE4] border-t border-[#231F20]/12 px-5 sm:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#6E6763] shrink-0">
          <p>
            모든 접수 데이터는 Firebase에 저장되며, 관리자 계정({PRIMARY_ADMIN_EMAIL})으로 로그인한 경우에만 열람할 수 있습니다.
          </p>
          <p className="font-medium text-[#4A4442] shrink-0">{PRIMARY_ADMIN_EMAIL}</p>
        </footer>
      </div>
    </div>
  );
}
