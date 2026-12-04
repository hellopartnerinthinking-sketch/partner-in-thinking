import { useEffect } from 'react';
import { X } from 'lucide-react';
import { TopicOption } from '../data/content';
import { InquiryForm } from './InquiryForm';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic: TopicOption;
}

export function InquiryModal({ isOpen, onClose, initialTopic }: InquiryModalProps) {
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

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#231F20]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F7F5F0] border border-[#231F20]/15 rounded-sm p-6 sm:p-9 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#231F20]/12">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#3A4F41] mb-1.5">
              PARTNER IN THINKING
            </p>
            <h2
              id="inquiry-modal-title"
              className="font-editorial text-2xl font-semibold text-[#231F20]"
            >
              현재 상황을 함께 점검하는 1:1 사전 대화
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="사전 대화 신청 창 닫기"
            className="w-10 h-10 inline-flex items-center justify-center text-[#231F20] hover:bg-[#EFECE4] rounded-sm transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <InquiryForm
          initialTopic={initialTopic}
          idPrefix="modal-contact"
          onSuccessDone={onClose}
        />
      </div>
    </div>
  );
}
