import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeDot } from '../../components/SafeDot';
import { SosButton } from '../../components/SosButton';
import { useAgent } from '../../state/agentStore';
import { useSettings } from '../../state/settings';
import { colors, withAlpha } from '../../theme/colors';

const QUICK = [
  { icon: '🏥', label: '병원 예약', desc: '근처 검색·예약', prompt: '병원 예약해줘' },
  { icon: '🛡', label: '사기 확인', desc: '의심 전화 분석', prompt: null },
  { icon: '💊', label: '약 관리', desc: '복용 알림·기록', prompt: '오늘 약 뭐 먹어야 해?' },
  { icon: '🎁', label: '복지 찾기', desc: '받을 수 있는 혜택', prompt: null },
] as const;

function greeting(h = new Date().getHours()) {
  if (h < 11) return '좋은 아침이에요';
  if (h < 17) return '좋은 오후예요';
  return '편안한 저녁이에요';
}

export default function HomeScreen() {
  const { fs } = useSettings();
  const { pending, send } = useAgent();

  const ask = (prompt: string | null) => {
    if (prompt) send(prompt);
    router.navigate('/chat');
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.sub, { fontSize: fs(13) }]}>따라들이 함께해요</Text>
          <Text style={[styles.hello, { fontSize: fs(21) }]}>어머니, {greeting()}</Text>
        </View>
        <SafeDot label="보호 중" boxed />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>오늘의 요약</Text>
          <Text style={[styles.summary, { fontSize: fs(15) }]}>
            혈압약 <Text style={{ fontWeight: '800' }}>1종 복용 남았어요</Text>. 오후 3시에 이비인후과 예약 있어요. 오늘 날씨는 맑고 24도예요.
          </Text>
        </View>

        {pending.length > 0 && (
          <Pressable
            style={styles.pending}
            onPress={() => router.navigate('/chat')}
            accessibilityRole="button"
            accessibilityLabel={`승인 대기 ${pending.length}건, 대화에서 확인`}
          >
            <Text style={{ fontSize: 22 }}>✋</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.pendingTitle, { fontSize: fs(14) }]}>승인 대기 {pending.length}건</Text>
              <Text style={[styles.sub, { fontSize: fs(13) }]}>{pending[0].title} — 확인이 필요해요</Text>
            </View>
            <Text style={styles.chev}>›</Text>
          </Pressable>
        )}

        <Pressable
          style={({ pressed }) => [styles.cta, pressed && { opacity: 0.9 }]}
          onPress={() => ask(null)}
          accessibilityRole="button"
        >
          <View style={styles.ctaIcon}>
            <Text style={{ fontSize: 24 }}>💬</Text>
          </View>
          <View>
            <Text style={[styles.ctaTitle, { fontSize: fs(18) }]}>따라들아, 도와줘</Text>
            <Text style={[styles.ctaSub, { fontSize: fs(13) }]}>말하거나 글자로 물어보세요</Text>
          </View>
        </Pressable>

        <View style={styles.grid}>
          {QUICK.map((q) => {
            const ready = q.prompt !== null;
            return (
              <Pressable
                key={q.label}
                style={[styles.quick, !ready && { opacity: 0.55 }]}
                onPress={() => ready && ask(q.prompt)}
                disabled={!ready}
                accessibilityRole="button"
                accessibilityLabel={ready ? q.label : `${q.label}, 준비 중`}
              >
                <Text style={{ fontSize: 26 }}>{q.icon}</Text>
                <Text style={[styles.quickLabel, { fontSize: fs(15) }]}>{q.label}</Text>
                <Text style={[styles.sub, { fontSize: fs(12) }]}>{ready ? q.desc : '준비 중이에요'}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
      <SosButton />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 20, paddingTop: 18, paddingBottom: 12, backgroundColor: colors.surface },
  sub: { color: colors.sub },
  hello: { fontWeight: '800', color: colors.navy, marginTop: 2 },
  body: { padding: 16, paddingBottom: 100, gap: 10 },
  card: { backgroundColor: colors.surface, borderRadius: 18, padding: 16, borderWidth: 1, borderColor: colors.border },
  cardLabel: { fontSize: 12, fontWeight: '700', color: colors.coral, marginBottom: 8 },
  summary: { color: colors.text, lineHeight: 26 },
  pending: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.warnBg,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: withAlpha(colors.warn, 0.25),
  },
  pendingTitle: { fontWeight: '800', color: colors.text },
  chev: { fontSize: 22, color: colors.hint },
  cta: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.navy, borderRadius: 20, padding: 18 },
  ctaIcon: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center' },
  ctaTitle: { color: colors.white, fontWeight: '800' },
  ctaSub: { color: withAlpha(colors.white, 0.7), marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  quick: { width: '48%', flexGrow: 1, backgroundColor: colors.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.border, gap: 4 },
  quickLabel: { fontWeight: '800', color: colors.navy },
});
