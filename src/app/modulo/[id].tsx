import { useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdvisorAvatar } from '@/components/advisor-avatar';
import { Icon } from '@/components/icon';
import { getModule, MODULES, type ModuleFeature } from '@/constants/modules';
import { Brand } from '@/constants/theme';
import { goBack } from '@/utils/navigation';

// Para la exportación web estática (GitHub Pages): genera una página por módulo.
export function generateStaticParams() {
  return MODULES.map((m) => ({ id: m.id }));
}

export default function ModuloScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const module = getModule(id);

  if (!module) {
    return (
      <View style={[styles.notFound, { paddingTop: insets.top + 24 }]}>
        <Text style={styles.notFoundText}>No encontramos este módulo.</Text>
        <Pressable onPress={() => goBack()}>
          <Text style={styles.link}>Volver al inicio</Text>
        </Pressable>
      </View>
    );
  }

  const [from, to] = module.gradient;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      showsVerticalScrollIndicator={false}>
      {/* Cabecera con el color del módulo. backgroundColor es el respaldo si el degradado no se dibuja. */}
      <View
        style={[
          styles.hero,
          {
            paddingTop: insets.top + 12,
            backgroundColor: to,
            experimental_backgroundImage: `linear-gradient(135deg, ${from}, ${to})`,
          },
        ]}>
        <Pressable
          onPress={() => goBack()}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Volver al inicio"
          style={styles.back}>
          <Icon icon={{ ios: 'chevron.left', android: 'chevron_left' }} size={16} color="#FFFFFF" />
          <Text style={styles.backText}>Inicio</Text>
        </Pressable>

        <View style={styles.heroRow}>
          <View style={styles.heroIcon}>
            <Icon icon={module.icon} size={32} color={to} />
          </View>
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>{module.title}</Text>
            <Text style={styles.heroSubtitle}>{module.subtitle}</Text>
          </View>
        </View>

        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>{module.features.length} herramientas disponibles</Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>¿Qué puedes hacer aquí?</Text>
          <Text style={styles.sectionText}>Elige una herramienta para empezar.</Text>
        </View>

        <View style={styles.list}>
          {module.features.map((feature, i) => (
            <FeatureRow key={feature.title} feature={feature} index={i + 1} color={module.accent} />
          ))}
        </View>

        <View style={[styles.tip, { backgroundColor: `${module.accent}14`, borderColor: `${module.accent}40` }]}>
          <AdvisorAvatar size={48} />
          <View style={styles.tipBody}>
            <Text style={[styles.tipTitle, { color: module.accent }]}>Consejo de tu asesora 360</Text>
            <Text style={styles.tipText}>{module.tip}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function FeatureRow({ feature, index, color }: { feature: ModuleFeature; index: number; color: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${feature.title}. ${feature.description}`}
      style={[styles.row, { borderLeftColor: color }]}>
      <View style={[styles.rowIcon, { backgroundColor: color }]}>
        <Icon icon={feature.icon} size={22} color="#FFFFFF" />
      </View>
      <View style={styles.rowBody}>
        <Text style={styles.rowStep}>
          <Text style={{ color }}>{index}.</Text> {feature.title}
        </Text>
        <Text style={styles.rowDescription}>{feature.description}</Text>
      </View>
      <View style={[styles.rowChevron, { backgroundColor: `${color}1A` }]}>
        <Icon icon={{ ios: 'chevron.right', android: 'chevron_right' }} size={12} color={color} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Brand.background,
  },
  hero: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    gap: 16,
  },
  back: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 7,
    paddingLeft: 8,
    paddingRight: 12,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  backText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  heroIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  heroText: {
    flex: 1,
    gap: 2,
  },
  heroTitle: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  heroSubtitle: {
    fontSize: 15,
    lineHeight: 20,
    color: '#FFFFFF',
    opacity: 0.95,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  heroBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  body: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    padding: 18,
    gap: 14,
  },
  sectionHeader: {
    gap: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Brand.navy,
  },
  sectionText: {
    fontSize: 14,
    color: Brand.textMuted,
  },
  list: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 18,
    borderLeftWidth: 4,
    backgroundColor: Brand.card,
    boxShadow: '0 4px 14px rgba(11, 27, 63, 0.06)',
  },
  rowIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBody: {
    flex: 1,
    gap: 3,
  },
  rowStep: {
    fontSize: 16,
    fontWeight: '700',
    color: Brand.navy,
  },
  rowDescription: {
    fontSize: 13,
    lineHeight: 18,
    color: Brand.textMuted,
  },
  rowChevron: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    marginTop: 4,
  },
  tipBody: {
    flex: 1,
    gap: 3,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  tipText: {
    fontSize: 14,
    lineHeight: 19,
    color: Brand.navy,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    gap: 12,
    backgroundColor: Brand.background,
  },
  notFoundText: {
    fontSize: 16,
    color: Brand.navy,
  },
  link: {
    fontSize: 16,
    fontWeight: '700',
    color: Brand.blue,
  },
});
