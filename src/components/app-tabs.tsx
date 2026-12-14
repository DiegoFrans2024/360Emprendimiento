import { router } from 'expo-router';
import { TabList, TabSlot, TabTrigger, Tabs, type TabListProps, type TabTriggerSlotProps } from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdvisorAvatar } from '@/components/advisor-avatar';
import { Icon, type IconSpec } from '@/components/icon';
import { Brand } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={styles.slot} />
      <TabList asChild>
        <TabBar>
          <TabTrigger name="index" href="/" asChild>
            <TabButton label="Inicio" icon={{ ios: 'house.fill', android: 'home' }} />
          </TabTrigger>
          <TabTrigger name="reportes" href="/reportes" asChild>
            <TabButton label="Reportes" icon={{ ios: 'chart.bar.fill', android: 'bar_chart' }} />
          </TabTrigger>

          <AssistantButton />

          <TabTrigger name="ayuda" href="/ayuda" asChild>
            <TabButton label="Ayuda" icon={{ ios: 'questionmark.circle', android: 'help' }} />
          </TabTrigger>
          <TabTrigger name="perfil" href="/perfil" asChild>
            <TabButton label="Perfil" icon={{ ios: 'person', android: 'person' }} />
          </TabTrigger>
        </TabBar>
      </TabList>
    </Tabs>
  );
}

function TabBar(props: TabListProps) {
  const insets = useSafeAreaInsets();
  return (
    <View {...props} style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 10) }]} />
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> &
  Pick<ComponentProps<typeof Pressable>, 'ref'> & {
    label: string;
    icon: IconSpec;
  };

function TabButton({ label, icon, isFocused, ...props }: TabButtonProps) {
  const color = isFocused ? Brand.blue : '#A3ADBF';
  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      style={({ pressed }) => [styles.tab, pressed && styles.pressed]}>
      <View style={[styles.activeDot, !isFocused && styles.hidden]} />
      <Icon icon={icon} size={24} color={color} />
      <Text style={[styles.tabLabel, { color }, isFocused && styles.tabLabelActive]}>{label}</Text>
    </Pressable>
  );
}

function AssistantButton() {
  return (
    <View style={styles.tab}>
        <Pressable
          onPress={() => router.push('/asistente')}
          accessibilityRole="button"
          accessibilityLabel="Hablar con tu asesora 360"
          style={styles.assistant}>
          <AdvisorAvatar size={76} />
          <View style={styles.assistantMic}>
            <Icon icon={{ ios: 'mic.fill', android: 'mic' }} size={14} color="#FFFFFF" />
          </View>
        </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  slot: {
    flex: 1,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingTop: 6,
    paddingHorizontal: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Brand.border,
    boxShadow: '0 -2px 12px rgba(11, 27, 63, 0.03)',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  pressed: {
    opacity: 0.6,
  },
  activeDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: Brand.blue,
    marginBottom: 2,
  },
  hidden: {
    opacity: 0,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  tabLabelActive: {
    fontWeight: '700',
  },
  assistantMic: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Brand.card,
    backgroundColor: Brand.blue,
  },
  assistant: {
    width: 84,
    height: 84,
    borderRadius: 42,
    marginTop: -50,
    marginBottom: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: Brand.card,
    backgroundColor: '#DCEBFF',
    experimental_backgroundImage: 'linear-gradient(180deg, #F2F8FF, #CFE4FF)',
    boxShadow: '0 6px 16px rgba(90, 174, 255, 0.35)',
  },
});
