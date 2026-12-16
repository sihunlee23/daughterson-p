import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export function SafeDot({ label, boxed }: { label: string; boxed?: boolean }) {
  return (
    <View style={[styles.row, boxed && styles.box]}>
      <View style={styles.dot} />
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  box: {
    backgroundColor: colors.safeBg,
    borderWidth: 1,
    borderColor: colors.safe,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginTop: 0,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.safe },
  text: { fontSize: 12, color: colors.safe, fontWeight: '700' },
});
