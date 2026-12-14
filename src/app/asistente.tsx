import { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdvisorAvatar } from '@/components/advisor-avatar';
import { Icon } from '@/components/icon';
import { CONNECTED_COMPANY } from '@/constants/company';
import { Brand } from '@/constants/theme';
import { getAdvisorReply, typingDelay } from '@/utils/advisor-replies';
import { goBack } from '@/utils/navigation';

type Message = { id: number; from: 'asesor' | 'usuario'; text: string };

const SUGGESTIONS = [
  '¿Cómo van mis ventas?',
  '¿Cómo van mis ganancias?',
  '¿Cuál es mi mejor producto?',
  '¿Qué productos están por agotarse?',
  'Ideas para mis redes',
];

export default function AsistenteScreen() {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const nextId = useRef(1);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      from: 'asesor',
      text: `¡Hola! Soy tu asesora 360 👋. Conozco los datos de ${CONNECTED_COMPANY.nombre}. ¿En qué te ayudo hoy?`,
    },
  ]);

  // Cancela una respuesta pendiente si se cierra el chat.
  useEffect(() => {
    return () => {
      if (replyTimer.current) clearTimeout(replyTimer.current);
    };
  }, []);

  function addMessage(from: Message['from'], text: string) {
    const id = nextId.current++;
    setMessages((prev) => [...prev, { id, from, text }]);
  }

  function send(text: string) {
    const clean = text.trim();
    if (!clean || typing) return;

    addMessage('usuario', clean);
    setDraft('');
    setTyping(true);

    const reply = getAdvisorReply(clean);
    replyTimer.current = setTimeout(() => {
      addMessage('asesor', reply);
      setTyping(false);
      replyTimer.current = null;
    }, typingDelay(reply));
  }

  const canSend = draft.trim().length > 0 && !typing;

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.header, { paddingTop: Platform.OS === 'ios' ? 16 : insets.top + 12 }]}>
        <AdvisorAvatar size={44} />
        <View style={styles.headerBody}>
          <Text style={styles.headerTitle}>Asesora 360</Text>
          <View style={styles.onlineRow}>
            <View style={styles.onlineDot} />
            <Text style={styles.headerSubtitle}>{typing ? 'Escribiendo…' : 'En línea'}</Text>
          </View>
        </View>
        <Pressable
          onPress={() => goBack()}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Cerrar chat"
          style={styles.close}>
          <Icon icon={{ ios: 'xmark', android: 'close' }} size={16} color={Brand.navy} />
        </Pressable>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.messagesScroll}
        contentContainerStyle={styles.messages}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}>
        {messages.map((m) =>
          m.from === 'asesor' ? (
            <View key={m.id} style={styles.advisorRow}>
              <AdvisorAvatar size={28} />
              <View style={[styles.message, styles.advisor]}>
                <Text style={styles.messageText}>{m.text}</Text>
              </View>
            </View>
          ) : (
            <View key={m.id} style={[styles.message, styles.user]}>
              <Text style={[styles.messageText, styles.userText]}>{m.text}</Text>
            </View>
          ),
        )}

        {typing && (
          <View style={styles.advisorRow}>
            <AdvisorAvatar size={28} />
            <View style={[styles.message, styles.advisor, styles.typingBubble]}>
              <Text style={styles.typingText}>Escribiendo…</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        style={styles.suggestionsScroll}
        contentContainerStyle={styles.suggestions}>
        {SUGGESTIONS.map((s) => (
          <Pressable
            key={s}
            onPress={() => send(s)}
            disabled={typing}
            style={[styles.chip, typing && styles.disabled]}>
            <Text style={styles.chipText}>{s}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={[styles.inputBar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={() => send(draft)}
          placeholder="Escribe tu pregunta…"
          placeholderTextColor={Brand.textMuted}
          returnKeyType="send"
          submitBehavior="submit"
          style={styles.input}
        />
        <Pressable
          onPress={() => send(draft)}
          disabled={!canSend}
          accessibilityRole="button"
          accessibilityLabel="Enviar mensaje"
          style={[styles.send, !canSend && styles.disabled]}>
          <Icon icon={{ ios: 'paperplane.fill', android: 'send' }} size={18} color="#FFFFFF" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Brand.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 18,
    paddingBottom: 14,
    backgroundColor: Brand.card,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Brand.border,
  },
  headerBody: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Brand.navy,
  },
  onlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Brand.success,
  },
  headerSubtitle: {
    fontSize: 13,
    color: Brand.textMuted,
  },
  close: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Brand.blueSoft,
  },
  messagesScroll: {
    flex: 1,
  },
  messages: {
    padding: 18,
    gap: 12,
  },
  advisorRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  message: {
    maxWidth: '80%',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 18,
  },
  advisor: {
    flexShrink: 1,
    backgroundColor: Brand.card,
    borderBottomLeftRadius: 6,
    boxShadow: '0 2px 8px rgba(11, 27, 63, 0.06)',
  },
  user: {
    alignSelf: 'flex-end',
    backgroundColor: Brand.blue,
    borderBottomRightRadius: 6,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 21,
    color: Brand.navy,
  },
  userText: {
    color: '#FFFFFF',
  },
  typingBubble: {
    paddingVertical: 8,
  },
  typingText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: Brand.textMuted,
  },
  suggestionsScroll: {
    flexGrow: 0,
  },
  suggestions: {
    paddingHorizontal: 18,
    paddingBottom: 10,
    gap: 8,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: Brand.blueSoft,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Brand.blue,
  },
  disabled: {
    opacity: 0.45,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingTop: 10,
    backgroundColor: Brand.card,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Brand.border,
  },
  input: {
    flex: 1,
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 22,
    fontSize: 15,
    color: Brand.navy,
    backgroundColor: Brand.background,
  },
  send: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Brand.blue,
  },
});
