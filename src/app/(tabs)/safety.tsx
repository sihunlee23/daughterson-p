import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useSettings } from '../../state/settings';
import { colors } from '../../theme/colors';

// 사기 방지(S4)는 MVP 다음 단계. 탭 자리만 잡아둡니다.
export default function SafetyScreen() {
  const { fs } = useSettings();
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScreenHeader title="🛡 안심" />
      <View style={styles.body}>
        <Text style={{ fontSize: 48 }}>🛡</Text>
        <Text style={[styles.title, { fontSize: fs(18) }]}>사기 방지 기능을 준비하고 있어요</Text>
        <Text style={[styles.sub, { fontSize: fs(14) }]}>
          모르는 사람이 돈을 보내라고 하면, 보내기 전에 꼭 가족에게 먼저 확인하세요.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 12 },
  title: { fontWeight: '800', color: colors.navy, textAlign: 'center' },
  sub: { color: colors.sub, textAlign: 'center', lineHeight: 22 },
});
