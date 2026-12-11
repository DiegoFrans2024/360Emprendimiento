import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import { Brand } from '@/constants/theme';

type HealthCardProps = {
  /** Puntaje de 0 a 100. */
  score: number;
  label: string;
  trend: string;
};

/** Indicador de salud empresarial. */
export function HealthCard({ score, label, trend }: HealthCardProps) {
  const clamped = Math.max(0, Math.min(100, score));

  return (
    <Pressable
      onPress={() => router.push('/reportes')}
      style={styles.card}
      accessibilityLabel={`Salud de tu negocio: ${clamped} de 100, ${label}`}>
      <View style={styles.scoreCircle}>
        <Text style={styles.score}>{clamped}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Salud de tu negocio</Text>
          <Icon icon={{ ios: 'chevron.right', android: 'chevron_right' }} size={14} color={Brand.textMuted} />
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${clamped}%` }]} />
        </View>
        <Text style={styles.caption}>
          <Text style={styles.label}>{label}</Text> · {trend}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 20,
    backgroundColor: Brand.card,
    boxShadow: '0 6px 18px rgba(11, 27, 63, 0.06)',
  },
  scoreCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 5,
    borderColor: Brand.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  score: {
    fontSize: 18,
    fontWeight: '800',
    color: Brand.navy,
  },
  body: {
    flex: 1,
    gap: 6,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Brand.navy,
  },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: Brand.border,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#16A34A',
    experimental_backgroundImage: 'linear-gradient(90deg, #22C55E, #16A34A)',
  },
  caption: {
    fontSize: 12,
    color: Brand.textMuted,
  },
  label: {
    fontWeight: '700',
    color: Brand.success,
  },
});
