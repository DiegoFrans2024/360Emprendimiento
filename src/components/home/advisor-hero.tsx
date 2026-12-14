import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AdvisorAvatar } from '@/components/advisor-avatar';
import { Icon } from '@/components/icon';
import { Brand } from '@/constants/theme';

/**
 * Asesora 360 centrado como protagonista de la pantalla, con acceso por voz.
 */
export function AdvisorHero() {
  const openAssistant = () => router.push('/asistente');

  return (
    <View style={styles.container}>
      <Pressable
        onPress={openAssistant}
        accessibilityRole="button"
        accessibilityLabel="Hablar con tu asesora 360"
        style={styles.avatarGlow}>
        <View style={styles.avatarRing}>
          <AdvisorAvatar size={AVATAR - 10} />
        </View>
        <View style={styles.micBadge}>
          <Icon icon={{ ios: 'mic.fill', android: 'mic' }} size={20} color="#FFFFFF" />
        </View>
      </Pressable>

      <Text style={styles.hello}>¡Hola! 👋 Soy tu asesora 360</Text>
      <Text style={styles.text}>Te ayudo a gestionar y hacer crecer tu negocio.</Text>

      <Pressable onPress={openAssistant} accessibilityRole="button" style={styles.talkButton}>
        <Icon icon={{ ios: 'mic.fill', android: 'mic' }} size={16} color={Brand.blue} />
        <Text style={styles.talkText}>Pregúntame lo que necesites</Text>
      </Pressable>
    </View>
  );
}

const AVATAR = 148;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 4,
    gap: 6,
  },
  avatarGlow: {
    width: AVATAR + 24,
    height: AVATAR + 24,
    borderRadius: (AVATAR + 24) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(59, 167, 255, 0.12)',
    marginBottom: 6,
  },
  avatarRing: {
    width: AVATAR,
    height: AVATAR,
    borderRadius: AVATAR / 2,
    borderWidth: 5,
    borderColor: '#BFE0FF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#E3F0FF',
    experimental_backgroundImage: 'linear-gradient(180deg, #F2F8FF, #D6EAFF)',
  },
  micBadge: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Brand.background,
    backgroundColor: Brand.blue,
    boxShadow: '0 4px 12px rgba(31, 111, 235, 0.4)',
  },
  hello: {
    fontSize: 20,
    fontWeight: '800',
    color: Brand.navy,
    textAlign: 'center',
  },
  text: {
    fontSize: 14,
    lineHeight: 19,
    color: Brand.textMuted,
    textAlign: 'center',
  },
  talkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 22,
    backgroundColor: Brand.blueSoft,
  },
  talkText: {
    fontSize: 14,
    fontWeight: '700',
    color: Brand.blue,
  },
});
