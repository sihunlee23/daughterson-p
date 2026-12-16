import { AgentClient, AgentReply } from './types';

/**
 * 서버 연결 전까지 쓰는 가짜 에이전트.
 * 실제 모델 호출은 앱이 아니라 백엔드에서 합니다 (API 키를 앱에 넣지 않기 위해).
 */
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const mockAgent: AgentClient = {
  async reply(_history, userText): Promise<AgentReply> {
    await wait(600);
    const t = userText.replace(/\s/g, '');

    if (/(병원|이비인후과|내과|치과|안과).*(예약)|예약.*(병원|이비인후과)/.test(t)) {
      return {
        text: '근처 이비인후과 3곳을 찾았어요. 지난번 가셨던 한국이비인후과로 잡아볼까요?',
        proposal: {
          kind: 'hospital_booking',
          title: '한국이비인후과',
          detail: '10/30 (수) 오후 3:00 · 청주시 흥덕구',
          reason: '지난번에 가셨던 병원이고, 오후 시간이 비어 있어요.',
        },
      };
    }
    if (/약.*(주문|사|떨어)/.test(t)) {
      return {
        text: '혈압약이 3일치 남았어요. 다니시는 약국에 주문 넣어볼까요?',
        proposal: {
          kind: 'pharmacy_order',
          title: '튼튼약국 · 혈압약 30일분',
          detail: '처방전 기준 재주문 · 내일 오전 수령',
          reason: '남은 약이 3일치라 미리 준비하면 좋아요.',
        },
      };
    }
    if (/약|복용|먹어/.test(t)) {
      return { text: '오늘 혈압약 1종 복용이 남았어요. 정확한 복용법은 약사님께 꼭 확인해주세요.' };
    }
    if (/날씨/.test(t)) {
      return { text: '오늘은 맑고 24도예요. 산책하기 좋은 날씨예요.' };
    }
    if (/돈|송금|보내|계좌|이체/.test(t)) {
      return {
        text: '돈 보내는 일은 제가 대신 하지 않아요. 혹시 누가 돈을 보내라고 했다면 먼저 아드님께 확인해 보세요.',
      };
    }
    return { text: '네, 말씀 잘 들었어요. 병원 예약, 약, 날씨 같은 걸 물어봐 주시면 도와드릴게요.' };
  },
};
