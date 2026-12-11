import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon, type IconSpec } from '@/components/icon';
import { Brand } from '@/constants/theme';

export type ListItem = {
  title: string;
  description?: string;
  icon: IconSpec;
  /** Color del icono y de su fondo. */
  accent?: string;
  onPress?: () => void;
};

export function ListRow({ title, description, icon, accent = Brand.blue, onPress }: ListItem) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={[styles.rowIcon, { backgroundColor: `${accent}1A` }]}>
        <Icon icon={icon} size={22} color={accent} />
      </View>
      <View style={styles.rowBody}>
        <Text style={styles.rowTitle}>{title}</Text>
        {description ? <Text style={styles.rowDescription}>{description}</Text> : null}
      </View>
      <Icon icon={{ ios: 'chevron.right', android: 'chevron_right' }} size={14} color={Brand.textMuted} />
    </Pressable>
  );
}

type ListScreenProps = {
  title: string;
  subtitle?: string;
  items: ListItem[];
  header?: ReactNode;
};

/** Pantalla simple de pestaña: título, contenido opcional y una lista de opciones. */
export function ListScreen({ title, subtitle, items, header }: ListScreenProps) {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heading}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {header}
        <View style={styles.list}>
          {items.map((item) => (
            <ListRow key={item.title} {...item} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Brand.background,
  },
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    padding: 18,
    paddingBottom: 32,
    gap: 16,
  },
  heading: {
    gap: 4,
    paddingTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Brand.navy,
  },
  subtitle: {
    fontSize: 15,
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
    backgroundColor: Brand.card,
    boxShadow: '0 4px 14px rgba(11, 27, 63, 0.05)',
  },
  pressed: {
    opacity: 0.7,
  },
  rowIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBody: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Brand.navy,
  },
  rowDescription: {
    fontSize: 13,
    lineHeight: 18,
    color: Brand.textMuted,
  },
});
