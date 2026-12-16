import * as Speech from 'expo-speech';
import { useRef, useState } from 'react';
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AUTO_LEVEL_LABEL } from '../../agent/policy';
import { ChatMessage } from '../../agent/types';
import { ApprovalCard } from '../../components/ApprovalCard';
import { Chip } from '../../components/Chip';
import { SafeDot } from '../../components/SafeDot';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useAgent } from '../../state/agentStore';
import { useSettings } from '../../state/settings';
import { colors } from '../../theme/colors';

const timeOf = (at: number) => {
  const d = new Date(at);
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
};

function speak(text: string) {
  Speech.stop();
  Speech.speak(text, { language: 'ko-KR', rate: 0.9 });
}

export default function ChatScreen() {
  const { fs } = useSettings();
  const { messages, proposals, busy, send, decide } = useAgent();
  const [draft, setDraft] = useState('');
  const listRef = useRef<FlatList<ChatMessage>>(null);

  const submit = () => {
    const t = draft;
    setDraft('');
    send(t);
  };

  const renderItem = ({ item }: { item: ChatMessage }) => {
    if (item.role === 'user') {
      return (
        <View style={styles.userRow}>
          <View style={styles.userBubble}>
            <Text style={[styles.userText, { fontSize: fs(16) }]}>{item.text}</Text>
          </View>
        </View>
      );
    }
    const proposal = item.proposalId ? proposals[item.proposalId] : undefined;
    return (
      <View style={styles.agentRow}>
        <View style={styles.avatar}>
          <Text style={{ fontSize: 16 }}>🧡</Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.agentBubble}>
            <Text style={[styles.agentText, { fontSize: fs(16), lineHeight: fs(26) }]}>{item.text}</Text>
          </View>
          {proposal && <ApprovalCard proposal={proposal} onDecide={(ok) => decide(proposal.id, ok)} />}
          <View style={styles.meta}>
            <Pressable
              style={styles.speak}
              onPress={() => speak(item.text)}
              accessibilityRole="button"
              accessibilityLabel="소리로 듣기"
              hitSlop={8}
            >
              <Text style={{ fontSize: 14 }}>🔊</Text>
            </Pressable>
            <Text style={styles.time}>{timeOf(item.at)}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScreenHeader title="따라들" subtitle={<SafeDot label="안전 모드" />} right={<Chip text={AUTO_LEVEL_LABEL} color={colors.safe} />} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          ListFooterComponent={busy ? <ActivityIndicator color={colors.coral} style={{ marginTop: 8 }} /> : undefined}
        />
        <View style={styles.inputBar}>
          <Pressable
            style={[styles.mic, styles.disabled]}
            disabled
            accessibilityRole="button"
            accessibilityLabel="음성 입력, 준비 중"
          >
            <Text style={{ fontSize: 22 }}>🎤</Text>
          </Pressable>
          <TextInput
            style={[styles.input, { fontSize: fs(15) }]}
            value={draft}
            onChangeText={setDraft}
            placeholder="글자로 입력하기..."
            placeholderTextColor={colors.hint}
            maxLength={500}
            returnKeyType="send"
            onSubmitEditing={submit}
            editable={!busy}
          />
          <Pressable
            style={[styles.send, (!draft.trim() || busy) && styles.disabled]}
            onPress={submit}
            disabled={!draft.trim() || busy}
            accessibilityRole="button"
            accessibilityLabel="보내기"
          >
            <Text style={styles.sendText}>보내기</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  list: { padding: 14, gap: 12 },
  agentRow: { flexDirection: 'row', gap: 10, maxWidth: '90%' },
  avatar: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.coralSoft, alignItems: 'center', justifyContent: 'center' },
  agentBubble: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    borderTopLeftRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  agentText: { color: colors.text },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 5 },
  speak: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  time: { fontSize: 11, color: colors.hint },
  userRow: { flexDirection: 'row', justifyContent: 'flex-end' },
  userBubble: { backgroundColor: colors.navy, borderRadius: 18, borderTopRightRadius: 4, paddingHorizontal: 16, paddingVertical: 12, maxWidth: '80%' },
  userText: { color: colors.white, lineHeight: 24 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  mic: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, minWidth: 0, minHeight: 48, backgroundColor: colors.surfaceAlt, borderRadius: 24, paddingHorizontal: 16, color: colors.text },
  send: { minHeight: 48, paddingHorizontal: 14, borderRadius: 24, backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center' },
  sendText: { color: colors.white, fontWeight: '800', fontSize: 15 },
  disabled: { opacity: 0.4 },
});
