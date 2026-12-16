import { createContext, ReactNode, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { mockAgent } from '../agent/mockAgent';
import { APPROVAL_TTL_MS, isActionable, levelFor } from '../agent/policy';
import { AgentClient, ChatMessage, TaskProposal } from '../agent/types';

/** 승인·거절 기록. 나중에 보안 로그 화면과 보호자 대시보드에서 씁니다. */
export type AuditEntry = { at: number; taskId: string; action: 'proposed' | 'approved' | 'declined' | 'expired' };

type Ctx = {
  messages: ChatMessage[];
  proposals: Record<string, TaskProposal>;
  pending: TaskProposal[];
  audit: AuditEntry[];
  busy: boolean;
  send: (text: string) => Promise<void>;
  decide: (id: string, approve: boolean) => void;
};

const AgentContext = createContext<Ctx | null>(null);

let seq = 0;
const newId = (p: string) => `${p}_${Date.now().toString(36)}_${(seq++).toString(36)}`;

const GREETING: ChatMessage = {
  id: 'greeting',
  role: 'agent',
  text: '어머니 안녕하세요! 따라들이에요. 오늘 뭐 도와드릴까요? 병원 예약이나 약 궁금한 거 있으시면 편하게 말씀해주세요.',
  at: Date.now(),
};

const MAX_INPUT = 500;

export function AgentProvider({ children, client = mockAgent }: { children: ReactNode; client?: AgentClient }) {
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [proposals, setProposals] = useState<Record<string, TaskProposal>>({});
  const [audit, setAudit] = useState<AuditEntry[]>([]);
  const [busy, setBusy] = useState(false);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  const log = useCallback((taskId: string, action: AuditEntry['action']) => {
    setAudit((a) => [...a, { at: Date.now(), taskId, action }]);
  }, []);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim().slice(0, MAX_INPUT);
      if (!text || busy) return;
      const userMsg: ChatMessage = { id: newId('m'), role: 'user', text, at: Date.now() };
      setMessages((m) => [...m, userMsg]);
      setBusy(true);
      try {
        const reply = await client.reply([...messagesRef.current, userMsg], text);
        let proposalId: string | undefined;
        if (reply.proposal) {
          const now = Date.now();
          const p: TaskProposal = {
            ...reply.proposal,
            id: newId('t'),
            level: levelFor(reply.proposal.kind), // 레벨은 앱 정책으로만 결정
            status: 'pending',
            createdAt: now,
            expiresAt: now + APPROVAL_TTL_MS,
          };
          proposalId = p.id;
          setProposals((ps) => ({ ...ps, [p.id]: p }));
          log(p.id, 'proposed');
        }
        setMessages((m) => [...m, { id: newId('m'), role: 'agent', text: reply.text, at: Date.now(), proposalId }]);
      } catch {
        setMessages((m) => [
          ...m,
          { id: newId('m'), role: 'agent', text: '죄송해요, 지금은 연결이 잘 안 돼요. 잠시 후에 다시 말씀해 주세요.', at: Date.now() },
        ]);
      } finally {
        setBusy(false);
      }
    },
    [busy, client, log],
  );

  /** 사람이 화면에서 누른 경우에만 호출됩니다. 에이전트 응답으로는 승인되지 않아요. */
  const decide = useCallback(
    (id: string, approve: boolean) => {
      const p = proposals[id];
      if (!p || p.status !== 'pending') return;
      if (!isActionable(p)) {
        setProposals((ps) => ({ ...ps, [id]: { ...p, status: 'expired' } }));
        log(id, 'expired');
        return;
      }
      const status = approve ? 'approved' : 'declined';
      setProposals((ps) => ({ ...ps, [id]: { ...p, status } }));
      log(id, status);
      setMessages((m) => [
        ...m,
        {
          id: newId('m'),
          role: 'agent',
          text: approve
            ? `${p.title} 요청을 접수했어요. (데모라서 실제로 예약되지는 않아요)`
            : '알겠어요, 진행하지 않을게요. 다른 곳을 찾아볼까요?',
          at: Date.now(),
        },
      ]);
    },
    [proposals, log],
  );

  const value = useMemo<Ctx>(
    () => ({
      messages,
      proposals,
      pending: Object.values(proposals).filter((p) => p.status === 'pending'),
      audit,
      busy,
      send,
      decide,
    }),
    [messages, proposals, audit, busy, send, decide],
  );

  return <AgentContext.Provider value={value}>{children}</AgentContext.Provider>;
}

export function useAgent() {
  const ctx = useContext(AgentContext);
  if (!ctx) throw new Error('useAgent must be used inside AgentProvider');
  return ctx;
}
