import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import type { BusinessModule } from '@/constants/modules';

export function ModuleCard({ module }: { module: BusinessModule }) {
  const [from, to] = module.gradient;

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/modulo/[id]', params: { id: module.id } })}
      accessibilityRole="button"
      accessibilityLabel={`${module.title}. ${module.subtitle}`}
      style={styles.pressable}>
      <View
        style={[
          styles.card,
          {
            // Color sólido de respaldo por si el degradado no se renderiza.
            backgroundColor: to,
            experimental_backgroundImage: `linear-gradient(135deg, ${from}, ${to})`,
            boxShadow: `0 6px 14px ${to}40`,
          },
        ]}>
        <View style={styles.iconTile}>
          <Icon icon={module.icon} size={24} color="#FFFFFF" />
        </View>

        <View style={styles.text}>
          <Text
            style={[styles.title, hasLongWord(module.title) && styles.titleLong]}
            numberOfLines={2}
            adjustsFontSizeToFit
            minimumFontScale={0.8}>
            {module.title}
          </Text>
          <Text style={styles.subtitle} numberOfLines={2}>
            {module.subtitle}
          </Text>
        </View>

        <View style={styles.arrow}>
          <Icon icon={{ ios: 'chevron.right', android: 'chevron_right' }} size={12} color="#FFFFFF" />
        </View>
      </View>
    </Pressable>
  );
}

/** En web no existe adjustsFontSizeToFit: una palabra larga ("Posicionamiento") se partiría. */
function hasLongWord(title: string) {
  return title.split(' ').some((word) => word.length > 12);
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
  },
  card: {
    flex: 1,
    minHeight: 160,
    padding: 14,
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  iconTile: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  text: {
    gap: 4,
    paddingRight: 18,
  },
  title: {
    fontSize: 17,
    lineHeight: 21,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  titleLong: {
    fontSize: 14.5,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  arrow: {
    position: 'absolute',
    right: 12,
    bottom: 14,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
});
