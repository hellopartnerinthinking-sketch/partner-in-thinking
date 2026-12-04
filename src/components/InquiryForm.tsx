import { useState, useEffect, FormEvent } from 'react';
import { Check, Copy, Lock } from 'lucide-react';
import { TopicOption } from '../data/content';
import { INQUIRY_CONSTRAINTS, submitInquiry } from '../lib/inquiries';

interface InquiryFormProps {
  initialTopic?: TopicOption;
  idPrefix?: string;
  onSuccessDone?: () => void;
}

const TOPICS: TopicOption[] = [...INQUIRY_CONSTRAINTS.TOPICS];
const COMMUNICATION_MODES = [...INQUIRY_CONSTRAINTS.COMMUNICATION_MODES];
const SCHEDULE_WINDOWS = [...INQUIRY_CONSTRAINTS.SCHEDULE_WINDOWS];

interface FormValues {
  name: string;
  contact: string;
  topic: TopicOption;
  situation: string;
  communicationMode: string;
  scheduleWindow: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  situation?: string;
}

export function InquiryForm({
  initialTopic = '직장 내 관계',
  idPrefix = 'inquiry',
  onSuccessDone,
}: InquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    contact: '',
    topic: initialTopic,
    situation: '',
    communicationMode: COMMUNICATION_MODES[0],
    scheduleWindow: SCHEDULE_WINDOWS[0],
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setValues((prev) => ({ ...prev, topic: initialTopic }));
  }, [initialTopic]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const nameTrimmed = values.name.trim();
    if (!nameTrimmed) {
      nextErrors.name = '성함 또는 닉네임을 입력해 주세요.';
    } else if (nameTrimmed.length > INQUIRY_CONSTRAINTS.NAME_MAX_LENGTH) {
      nextErrors.name = `성함은 ${INQUIRY_CONSTRAINTS.NAME_MAX_LENGTH}자 이내로 입력해 주세요.`;
    }

    const contactTrimmed = values.contact.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9+\-\s]{9,18}$/;
    if (!contactTrimmed) {
      nextErrors.contact = '회신받으실 연락처 또는 이메일을 입력해 주세요.';
    } else if (contactTrimmed.length > INQUIRY_CONSTRAINTS.CONTACT_MAX_LENGTH) {
      nextErrors.contact = `연락처는 ${INQUIRY_CONSTRAINTS.CONTACT_MAX_LENGTH}자 이내로 입력해 주세요.`;
    } else if (!emailPattern.test(contactTrimmed) && !phonePattern.test(contactTrimmed)) {
      nextErrors.contact = '유효한 이메일 주소 또는 연락처(숫자 9자리 이상)를 입력해 주세요.';
    }

    const situationTrimmed = values.situation.trim();
    if (situationTrimmed.length < INQUIRY_CONSTRAINTS.SITUATION_MIN_LENGTH) {
      nextErrors.situation = '현재 고민이나 나누고 싶은 상황을 10자 이상 간략히 적어 주세요.';
    } else if (situationTrimmed.length > INQUIRY_CONSTRAINTS.SITUATION_MAX_LENGTH) {
      nextErrors.situation = `상황 메모는 ${INQUIRY_CONSTRAINTS.SITUATION_MAX_LENGTH}자 이내로 입력해 주세요.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await submitInquiry(values);
      setSubmittedData({ ...values });
    } catch {
      setSubmitError(
        '신청 내역 저장 중 일시적인 문제가 발생했습니다. 잠시 후 다시 시도하시거나 이메일(hello.partnerinthinking@gmail.com)로 직접 문의해 주세요.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    const summaryText = [
      `[PARTNER IN THINKING 사전 대화 신청 내역]`,
      `성함(닉네임): ${submittedData.name}`,
      `연락처/이메일: ${submittedData.contact}`,
      `관심 주제: ${submittedData.topic}`,
      `희망 진행 방식: ${submittedData.communicationMode}`,
      `희망 일정 / 시간대: ${submittedData.scheduleWindow}`,
      `현재 상황 메모: ${submittedData.situation}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setErrors({});
    setValues({
      name: '',
      contact: '',
      topic: initialTopic,
      situation: '',
      communicationMode: COMMUNICATION_MODES[0],
      scheduleWindow: SCHEDULE_WINDOWS[0],
    });
  };

  if (submittedData) {
    return (
      <div className="bg-[#FAF9F5] border border-[#3A4F41]/35 rounded-sm p-7 sm:p-9 space-y-6">
        <div className="flex items-start gap-3 pb-5 border-b border-[#231F20]/10">
          <div className="w-8 h-8 rounded-sm bg-[#3A4F41] text-[#F7F5F0] flex items-center justify-center shrink-0 mt-0.5">
            <Check className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#3A4F41] tracking-wide mb-1">
              사전 대화 신청 접수 완료
            </p>
            <h3 className="font-editorial text-2xl font-semibold text-[#231F20]">
              {submittedData.name}님의 사전 대화 요청이 안전하게 접수되었습니다.
            </h3>
            <p className="mt-2 text-sm leading-[1.65] text-[#4A4442]">
              남겨주신 내용을 바탕으로 영업일 기준 24시간 이내에 입력하신 연락처({submittedData.contact})로 조용히 회신드리겠습니다.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#EFECE4]/60 p-5 rounded-sm border border-[#231F20]/8">
          <div>
            <dt className="text-xs text-[#6E6763] mb-1">관심 주제</dt>
            <dd className="font-medium text-[#231F20]">{submittedData.topic}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#6E6763] mb-1">희망 진행 방식 / 일정</dt>
            <dd className="font-medium text-[#231F20]">
              {submittedData.communicationMode} · {submittedData.scheduleWindow}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-[#6E6763] mb-1">남겨주신 상황 메모</dt>
            <dd className="text-[#4A4442] leading-[1.6] whitespace-pre-wrap">
              {submittedData.situation}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#231F20]/20 text-[#231F20] hover:bg-[#EFECE4] rounded-sm transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#3A4F41]" aria-hidden="true" />
                <span>신청 내역 복사됨</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>신청 내역 복사하기</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 text-xs font-medium text-[#4A4442] hover:text-[#231F20] transition-colors cursor-pointer"
            >
              새 문의 작성하기
            </button>
            {onSuccessDone && (
              <button
                type="button"
                onClick={onSuccessDone}
                className="px-5 py-2.5 text-xs font-medium bg-[#231F20] text-[#F7F5F0] hover:bg-[#3A4F41] rounded-sm transition-colors cursor-pointer"
              >
                닫기
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Confidentiality Banner */}
      <div className="p-4 sm:p-5 bg-[#EFECE4] border border-[#3A4F41]/25 rounded-sm flex items-start gap-3">
        <Lock className="w-4 h-4 text-[#3A4F41] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-[13px] leading-[1.6] text-[#231F20] font-medium">
          모든 내용은 철저히 비밀이 보장됩니다. 등록 강요 없이 현재 문제의 핵심을 짚고, 1+3 전략 세션으로 풀어낼 사안인지 전문가 관점에서 냉정하게 판별해 드리는 20~30분 사전 대화입니다.
        </p>
      </div>

      {/* Name & Contact Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-semibold text-[#231F20] mb-2"
          >
            성함 (또는 닉네임) <span className="text-[#3A4F41]">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            maxLength={INQUIRY_CONSTRAINTS.NAME_MAX_LENGTH}
            value={values.name}
            onChange={(e) => {
              setValues({ ...values, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder="예: 김OO / 혹은 원하시는 호칭"
            className="w-full px-4 py-3 text-sm bg-[#FAF9F5] border border-[#231F20]/20 rounded-sm text-[#231F20] placeholder:text-[#6E6763]/70 focus:border-[#3A4F41] transition-colors"
          />
          {errors.name && (
            <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B] font-medium">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-contact`}
            className="block text-xs font-semibold text-[#231F20] mb-2"
          >
            연락처 / 이메일 <span className="text-[#3A4F41]">*</span>
          </label>
          <input
            id={`${idPrefix}-contact`}
            type="text"
            maxLength={INQUIRY_CONSTRAINTS.CONTACT_MAX_LENGTH}
            value={values.contact}
            onChange={(e) => {
              setValues({ ...values, contact: e.target.value });
              if (errors.contact) setErrors({ ...errors, contact: undefined });
            }}
            placeholder="예: name@company.com 또는 010-0000-0000"
            className="w-full px-4 py-3 text-sm bg-[#FAF9F5] border border-[#231F20]/20 rounded-sm text-[#231F20] placeholder:text-[#6E6763]/70 focus:border-[#3A4F41] transition-colors"
          />
          {errors.contact && (
            <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B] font-medium">
              {errors.contact}
            </p>
          )}
        </div>
      </div>

      {/* Topic Selection */}
      <div>
        <span className="block text-xs font-semibold text-[#231F20] mb-2.5">
          관심 주제 선택
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {TOPICS.map((topic) => {
            const isSelected = values.topic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setValues({ ...values, topic })}
                className={`px-3 py-2.5 text-xs sm:text-[13px] font-medium rounded-sm border transition-colors text-center whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#3A4F41] text-[#F7F5F0] border-[#3A4F41]'
                    : 'bg-[#FAF9F5] text-[#4A4442] border-[#231F20]/15 hover:border-[#231F20]/40'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      {/* Situation Memo */}
      <div>
        <label
          htmlFor={`${idPrefix}-situation`}
          className="block text-xs font-semibold text-[#231F20] mb-2"
        >
          현재 고민이나 나누고 싶은 상황 (간략 메모) <span className="text-[#3A4F41]">*</span>
        </label>
        <textarea
          id={`${idPrefix}-situation`}
          rows={4}
          maxLength={INQUIRY_CONSTRAINTS.SITUATION_MAX_LENGTH}
          value={values.situation}
          onChange={(e) => {
            setValues({ ...values, situation: e.target.value });
            if (errors.situation) setErrors({ ...errors, situation: undefined });
          }}
          placeholder="상사·팀원과의 관계, 이직/잔류 기로, 역할 전환 등 현재 직면한 상황과 함께 지금 가장 걸리는 지점, 이번 대화에서 꼭 짚고 싶은 변화 한 가지를 두세 줄로 적어 주세요."
          className="w-full px-4 py-3 text-sm leading-[1.65] bg-[#FAF9F5] border border-[#231F20]/20 rounded-sm text-[#231F20] placeholder:text-[#6E6763]/70 focus:border-[#3A4F41] transition-colors resize-y"
        />
        {errors.situation && (
          <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B] font-medium">
            {errors.situation}
          </p>
        )}
      </div>

      {/* Preferred Mode & Schedule */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${idPrefix}-mode`}
            className="block text-xs font-semibold text-[#231F20] mb-2"
          >
            희망 진행 방식
          </label>
          <select
            id={`${idPrefix}-mode`}
            value={values.communicationMode}
            onChange={(e) => setValues({ ...values, communicationMode: e.target.value })}
            className="w-full px-4 py-3 text-sm bg-[#FAF9F5] border border-[#231F20]/20 rounded-sm text-[#231F20] focus:border-[#3A4F41] transition-colors"
          >
            {COMMUNICATION_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-schedule`}
            className="block text-xs font-semibold text-[#231F20] mb-2"
          >
            희망 일정 / 시간대
          </label>
          <select
            id={`${idPrefix}-schedule`}
            value={values.scheduleWindow}
            onChange={(e) => setValues({ ...values, scheduleWindow: e.target.value })}
            className="w-full px-4 py-3 text-sm bg-[#FAF9F5] border border-[#231F20]/20 rounded-sm text-[#231F20] focus:border-[#3A4F41] transition-colors"
          >
            {SCHEDULE_WINDOWS.map((windowOption) => (
              <option key={windowOption} value={windowOption}>
                {windowOption}
              </option>
            ))}
          </select>
        </div>
      </div>

      {submitError && (
        <div
          role="alert"
          className="p-3.5 text-xs leading-[1.6] text-[#9E2A2B] bg-[#9E2A2B]/8 border border-[#9E2A2B]/25 rounded-sm"
        >
          {submitError}
        </div>
      )}

      {/* Submit */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#6E6763]">
          제출 후 영업일 기준 24시간 이내에 비공개로 회신드립니다.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-7 py-3.5 text-sm font-medium bg-[#231F20] text-[#F7F5F0] hover:bg-[#3A4F41] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isSubmitting ? '접수 중...' : '사전 대화 신청하기 →'}
        </button>
      </div>
    </form>
  );
}
