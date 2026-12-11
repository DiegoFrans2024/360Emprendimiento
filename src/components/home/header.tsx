import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import { Brand } from '@/constants/theme';

export function Logo() {
  return (
    <View style={styles.logo} accessibilityRole="header" accessibilityLabel="360Emprendimiento">
      <View style={styles.ringWrap}>
        <View style={styles.ring} />
        <Text style={styles.logo360}>360</Text>
      </View>
      <Text style={styles.logoText}>Emprendimiento</Text>
    </View>
  );
}

export function HomeHeader({ hasNotifications = true }: { hasNotifications?: boolean }) {
  return (
    <View style={styles.header}>
      <Pressable hitSlop={12} accessibilityLabel="Abrir menú" style={styles.iconButton}>
        <Icon icon={{ ios: 'line.3.horizontal', android: 'menu' }} size={26} color={Brand.navy} />
      </Pressable>

      <Logo />

      <Pressable hitSlop={12} accessibilityLabel="Notificaciones" style={styles.iconButton}>
        <Icon icon={{ ios: 'bell', android: 'notifications' }} size={24} color={Brand.navy} />
        {hasNotifications && <View style={styles.badge} />}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Brand.notification,
    borderWidth: 2,
    borderColor: Brand.background,
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ringWrap: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ring: {
    position: 'absolute',
    width: 54,
    height: 38,
    borderRadius: 27,
    borderWidth: 3,
    borderColor: '#3BA7FF',
    borderRightColor: 'transparent',
    transform: [{ rotate: '-18deg' }],
  },
  logo360: {
    fontSize: 24,
    fontWeight: '900',
    fontStyle: 'italic',
    color: Brand.blue,
    letterSpacing: -1,
  },
  logoText: {
    fontSize: 21,
    fontWeight: '800',
    fontStyle: 'italic',
    color: Brand.navy,
    letterSpacing: -0.5,
  },
});
