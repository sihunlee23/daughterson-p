import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useAgent } from '../../state/agentStore';
import { useSettings } from '../../state/settings';
import { colors, withAlpha } from '../../theme/colors';
import { fontScaleOptions } from '../../theme/typography';

type Row = { icon: string; label: string; value?: string };

// 아직 연결되지 않은 항목은 "준비 중"으로 정직하게 표시합니다.
const SECURITY: Row[] = [
  { icon: '🔑', label: '가족 암호', value: '준비 중' },
  { icon: '📱', label: '딥페이크 감지', value: '준비 중' },
  { icon: '👨‍👩‍👧', label: '보호자', value: '준비 중' },
  { icon: '🛡', label: '따라들 권한', value: '표준 (L3부터 승인)' },
];

const GENERAL: Row[] = [
  { icon: '🔊', label: '음성 설정' },
  { icon: '🌐', label: '언어', value: '한국어' },
  { icon: '♿', label: '접근성' },
  { icon: '👤', label: '내 정보' },
];

export default function SettingsScreen() {
  const { fs, fontScale, setFontScale } = useSettings();
  const { audit } = useAgent();

  const RowList = ({ rows }: { rows: Row[] }) => (
    <>
      {rows.map((r, i) => (
        <View key={r.label} style={[styles.row, i > 0 && styles.rowDivider]}>
          <Text style={{ fontSize: 18 }}>{r.icon}</Text>
          <Text style={[styles.rowLabel, { fontSize: fs(14) }]}>{r.label}</Text>
          <Text style={[styles.rowValue, { fontSize: fs(12) }]}>{r.value ?? ''} ›</Text>
        </View>
      ))}
    </>
  );

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScreenHeader title="⚙ 설정" />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.status}>
          <View style={{ flex: 1 }}>
            <Text style={styles.statusLabel}>보안 상태</Text>
            <Text style={[styles.statusValue, { fontSize: fs(20) }]}>안전 모드 켜짐</Text>
            <Text style={styles.statusSub}>위험한 작업은 항상 먼저 여쭤봐요</Text>
          </View>
          <Text style={{ fontSize: 40 }}>🛡</Text>
        </View>

        <View style={styles.card}>
          <Text style={[styles.cardTitle, { fontSize: fs(14) }]}>글씨 크기</Text>
          <View style={styles.scaleRow}>
            {fontScaleOptions.map((o, i) => {
              const on = o.key === fontScale;
              return (
                <Pressable
                  key={o.key}
                  onPress={() => setFontScale(o.key)}
                  style={[styles.scaleBtn, on && styles.scaleOn]}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  accessibilityLabel={`글씨 크기 ${o.label}`}
                >
                  <Text style={[styles.scaleText, { fontSize: 13 + i * 2 }, on && { color: colors.white }]}>{o.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={[styles.cardTitle, { fontSize: fs(14) }]}>🔒 보안</Text>
          <RowList rows={SECURITY} />
          <View style={[styles.row, styles.rowDivider]}>
            <Text style={{ fontSize: 18 }}>📋</Text>
            <Text style={[styles.rowLabel, { fontSize: fs(14) }]}>보안 로그</Text>
            <Text style={[styles.rowValue, { fontSize: fs(12) }]}>승인 기록 {audit.filter((a) => a.action !== 'proposed').length}건 ›</Text>
          </View>
        </View>

        <View style={styles.card}>
          <RowList rows={GENERAL} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  body: { padding: 14, gap: 10, paddingBottom: 32 },
  status: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.safe, borderRadius: 18, padding: 16 },
  statusLabel: { fontSize: 12, color: withAlpha(colors.white, 0.9), fontWeight: '600' },
  statusValue: { color: colors.white, fontWeight: '800', marginTop: 2 },
  statusSub: { fontSize: 12, color: withAlpha(colors.white, 0.8), marginTop: 4 },
  card: { backgroundColor: colors.surface, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border },
  cardTitle: { fontWeight: '700', color: colors.navy, marginBottom: 12 },
  scaleRow: { flexDirection: 'row', gap: 6 },
  scaleBtn: { flex: 1, minHeight: 48, borderRadius: 10, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  scaleOn: { backgroundColor: colors.navy },
  scaleText: { fontWeight: '700', color: colors.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  rowDivider: { borderTopWidth: 1, borderTopColor: colors.surfaceAlt },
  rowLabel: { flex: 1, color: colors.text },
  rowValue: { color: colors.hint },
});
