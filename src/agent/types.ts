/**
 * 권한 레벨
 * L1 정보 제공(날씨, 설명) · L2 기기 안 작업(알림 등록) — 자동 실행
 * L3 외부에 영향 가는 작업(예약, 주문) · L4 돈·개인정보가 오가는 작업 — 반드시 승인
 */
export type PermissionLevel = 1 | 2 | 3 | 4;

export type TaskKind = 'info' | 'reminder' | 'hospital_booking' | 'pharmacy_order' | 'payment';

export type TaskStatus = 'pending' | 'approved' | 'declined' | 'expired';

export type TaskProposal = {
  id: string;
  kind: TaskKind;
  level: PermissionLevel;
  title: string;
  detail: string;
  /** 따라들이 이렇게 판단한 이유 (승인 화면에 그대로 보여줌) */
  reason?: string;
  status: TaskStatus;
  createdAt: number;
  expiresAt: number;
};

export type ChatMessage = {
  id: string;
  role: 'agent' | 'user';
  text: string;
  at: number;
  proposalId?: string;
};

/** 에이전트가 돌려주는 응답. 레벨은 받지 않고 policy가 kind로 정합니다. */
export type AgentReply = {
  text: string;
  proposal?: { kind: TaskKind; title: string; detail: string; reason?: string };
};

export interface AgentClient {
  reply(history: ChatMessage[], userText: string): Promise<AgentReply>;
}
