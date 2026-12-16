import { StyleSheet, Text, View } from 'react-native';
import { colors, withAlpha } from '../theme/colors';

export function Chip({ text, color = colors.coral }: { text: string; color?: string }) {
  return (
    <View style={[styles.chip, { backgroundColor: withAlpha(color, 0.1) }]}>
      <Text style={[styles.text, { color }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, alignSelf: 'flex-start' },
  text: { fontSize: 11, fontWeight: '700' },
});
