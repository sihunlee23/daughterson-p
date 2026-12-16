import { Pressable, StyleSheet, Text, View } from 'react-native';
import { TaskProposal } from '../agent/types';
import { useSettings } from '../state/settings';
import { colors, withAlpha } from '../theme/colors';
import { Chip } from './Chip';

const STATUS_TEXT: Record<TaskProposal['status'], string> = {
  pending: '',
  approved: '승인했어요',
  declined: '진행하지 않았어요',
  expired: '시간이 지나 취소됐어요',
};

export function ApprovalCard({ proposal, onDecide }: { proposal: TaskProposal; onDecide: (approve: boolean) => void }) {
  const { fs } = useSettings();
  const pending = proposal.status === 'pending';
  const tone = proposal.level >= 4 ? colors.danger : colors.warn;

  return (
    <View
      style={[styles.card, { backgroundColor: proposal.level >= 4 ? colors.dangerBg : colors.warnBg, borderColor: withAlpha(tone, 0.25) }]}
    >
      <Chip text={`L${proposal.level} · 승인 필요`} color={tone} />
      <Text style={[styles.title, { fontSize: fs(15) }]}>{proposal.title}</Text>
      <Text style={[styles.detail, { fontSize: fs(13) }]}>{proposal.detail}</Text>
      {proposal.reason ? <Text style={[styles.reason, { fontSize: fs(12) }]}>따라들 메모 · {proposal.reason}</Text> : null}

      {pending ? (
        <View style={styles.buttons}>
          <Pressable
            style={({ pressed }) => [styles.yes, pressed && { opacity: 0.8 }]}
            onPress={() => onDecide(true)}
            accessibilityRole="button"
            accessibilityLabel={`${proposal.title} 승인하기`}
          >
            <Text style={[styles.yesText, { fontSize: fs(15) }]}>네, 해줘</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.no, pressed && { opacity: 0.8 }]}
            onPress={() => onDecide(false)}
            accessibilityRole="button"
            accessibilityLabel={`${proposal.title} 거절하기`}
          >
            <Text style={[styles.noText, { fontSize: fs(14) }]}>아니요</Text>
          </Pressable>
        </View>
      ) : (
        <Text style={[styles.done, { fontSize: fs(13) }]}>{STATUS_TEXT[proposal.status]}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 14, padding: 14, marginTop: 8, borderWidth: 1, gap: 4 },
  title: { fontWeight: '700', color: colors.text, marginTop: 6 },
  detail: { color: colors.sub },
  reason: { color: colors.sub, marginTop: 4 },
  buttons: { flexDirection: 'row', gap: 6, marginTop: 10 },
  yes: { flex: 1, minHeight: 48, backgroundColor: colors.safe, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  yesText: { color: colors.white, fontWeight: '800' },
  no: { minHeight: 48, paddingHorizontal: 18, backgroundColor: colors.surfaceAlt, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  noText: { color: colors.sub, fontWeight: '600' },
  done: { color: colors.sub, fontWeight: '700', marginTop: 8 },
});
