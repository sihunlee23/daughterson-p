import { Alert, Linking, Platform, Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';

/** 실수로 눌러도 바로 전화가 걸리지 않도록 한 번 더 확인합니다. */
export function SosButton() {
  const call = () => Linking.openURL('tel:119').catch(() => {});
  const onPress = () => {
    if (Platform.OS === 'web') return; // 웹 미리보기에서는 동작하지 않음
    Alert.alert('긴급 전화', '119에 전화할까요?', [
      { text: '아니요', style: 'cancel' },
      { text: '전화하기', style: 'destructive', onPress: call },
    ]);
  };
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.btn, pressed && { opacity: 0.85 }]}
      accessibilityRole="button"
      accessibilityLabel="긴급 SOS, 119에 전화"
    >
      <Text style={styles.text}>SOS</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    position: 'absolute',
    right: 18,
    bottom: 18,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.danger,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  text: { color: colors.white, fontWeight: '900', fontSize: 16 },
});
