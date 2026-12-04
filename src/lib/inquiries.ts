import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  Unsubscribe,
  updateDoc,
} from 'firebase/firestore';
import { TopicOption } from '../data/content';
import { db, handleFirestoreError, OperationType } from './firebase';

export type InquiryStatus = '대기중' | '연락완료' | '세션확정';

export const INQUIRY_STATUSES: InquiryStatus[] = ['대기중', '연락완료', '세션확정'];

export const INQUIRY_CONSTRAINTS = {
  NAME_MIN_LENGTH: 1,
  NAME_MAX_LENGTH: 80,
  CONTACT_MIN_LENGTH: 3,
  CONTACT_MAX_LENGTH: 120,
  SITUATION_MIN_LENGTH: 10,
  SITUATION_MAX_LENGTH: 3000,
  TOPICS: ['직장 내 관계', '커리어 전환', '리더십', '기타'] as const,
  COMMUNICATION_MODES: ['전화', '카카오톡', '온라인 화상', '방식 추후 협의'] as const,
  SCHEDULE_WINDOWS: [
    '평일 낮·점심 시간',
    '평일 저녁 (19:00~22:00)',
    '주말 오전·오후',
    '일정 추후 협의',
  ] as const,
};

export interface InquirySubmissionInput {
  name: string;
  contact: string;
  topic: TopicOption;
  situation: string;
  communicationMode: string;
  scheduleWindow: string;
}

export interface InquiryRecord {
  id: string;
  name: string;
  contact: string;
  topic: TopicOption;
  situation: string;
  communicationMode: string;
  scheduleWindow: string;
  status: InquiryStatus;
  createdAt: Date | null;
  updatedAt: Date | null;
}

function toDate(value: unknown): Date | null {
  if (value instanceof Timestamp) {
    return value.toDate();
  }
  if (value instanceof Date) {
    return value;
  }
  return null;
}

export async function submitInquiry(input: InquirySubmissionInput): Promise<string> {
  const sanitizedName = input.name.trim().slice(0, INQUIRY_CONSTRAINTS.NAME_MAX_LENGTH);
  const sanitizedContact = input.contact.trim().slice(0, INQUIRY_CONSTRAINTS.CONTACT_MAX_LENGTH);
  const sanitizedSituation = input.situation
    .trim()
    .slice(0, INQUIRY_CONSTRAINTS.SITUATION_MAX_LENGTH);

  const safeTopic = INQUIRY_CONSTRAINTS.TOPICS.includes(input.topic)
    ? input.topic
    : '기타';

  const safeCommunicationMode = (
    INQUIRY_CONSTRAINTS.COMMUNICATION_MODES as readonly string[]
  ).includes(input.communicationMode)
    ? input.communicationMode
    : '방식 추후 협의';

  const safeScheduleWindow = (
    INQUIRY_CONSTRAINTS.SCHEDULE_WINDOWS as readonly string[]
  ).includes(input.scheduleWindow)
    ? input.scheduleWindow
    : '일정 추후 협의';

  const inquiriesCol = collection(db, 'inquiries');
  const newDocRef = doc(inquiriesCol);

  try {
    await setDoc(newDocRef, {
      name: sanitizedName,
      contact: sanitizedContact,
      topic: safeTopic,
      situation: sanitizedSituation,
      communicationMode: safeCommunicationMode,
      scheduleWindow: safeScheduleWindow,
      status: '대기중',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return newDocRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `inquiries/${newDocRef.id}`);
  }
}

export function subscribeInquiries(
  onData: (records: InquiryRecord[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = 'inquiries';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));

  return onSnapshot(
    q,
    (snapshot) => {
      const records: InquiryRecord[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          name: typeof data.name === 'string' ? data.name : '',
          contact: typeof data.contact === 'string' ? data.contact : '',
          topic: INQUIRY_CONSTRAINTS.TOPICS.includes(data.topic) ? data.topic : '기타',
          situation: typeof data.situation === 'string' ? data.situation : '',
          communicationMode:
            typeof data.communicationMode === 'string' ? data.communicationMode : '',
          scheduleWindow: typeof data.scheduleWindow === 'string' ? data.scheduleWindow : '',
          status: INQUIRY_STATUSES.includes(data.status) ? data.status : '대기중',
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      });
      onData(records);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error('Failed to load inquiries'));
      }
    }
  );
}

export async function updateInquiryStatus(
  inquiryId: string,
  nextStatus: InquiryStatus
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
