import { PermissionLevel, TaskKind, TaskProposal } from './types';

/**
 * 작업 종류 → 권한 레벨. 모델이 레벨을 스스로 정하지 못하게 앱이 고정해서 매깁니다.
 * 모르는 작업은 가장 엄격한 L4로 취급합니다.
 */
const LEVEL_BY_KIND: Record<TaskKind, PermissionLevel> = {
  info: 1,
  reminder: 2,
  hospital_booking: 3,
  pharmacy_order: 3,
  payment: 4,
};

export const levelFor = (kind: TaskKind): PermissionLevel => LEVEL_BY_KIND[kind] ?? 4;

export const requiresApproval = (level: PermissionLevel) => level >= 3;

/** 승인 요청 유효 시간: 오래된 요청이 나중에 실수로 승인되지 않도록 */
export const APPROVAL_TTL_MS = 10 * 60 * 1000;

export const isActionable = (p: TaskProposal, now = Date.now()) =>
  p.status === 'pending' && now < p.expiresAt;

/** 현재 대화에서 자동으로 할 수 있는 최대 레벨 (와이어프레임의 "L1~L2" 칩) */
export const AUTO_LEVEL_LABEL = 'L1~L2';
