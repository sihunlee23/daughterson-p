import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSettings } from '../state/settings';
import { colors } from '../theme/colors';

export function ScreenHeader({ title, subtitle, right }: { title: string; subtitle?: ReactNode; right?: ReactNode }) {
  const { fs } = useSettings();
  return (
    <View style={styles.wrap}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, { fontSize: fs(17) }]} accessibilityRole="header">
          {title}
        </Text>
        {subtitle}
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: { fontWeight: '800', color: colors.navy },
});
