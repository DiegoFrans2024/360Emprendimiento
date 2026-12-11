import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CompanyWelcome } from '@/components/home/company-welcome';
import { HomeHeader } from '@/components/home/header';
import { HighlightsCarousel } from '@/components/home/highlights-carousel';
import { ModuleCard } from '@/components/home/module-card';
import { CONNECTED_COMPANY } from '@/constants/company';
import { SAMPLE_HIGHLIGHTS } from '@/constants/highlights';
import { MODULES } from '@/constants/modules';
import { Brand } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <HomeHeader />

        <CompanyWelcome company={CONNECTED_COMPANY} />

        {/* Datos de ejemplo hasta conectar los datos reales del negocio. */}
        <HighlightsCarousel data={SAMPLE_HIGHLIGHTS} />

        <View style={styles.grid}>
          {[MODULES.slice(0, 2), MODULES.slice(2, 4)].map((row, i) => (
            <View key={i} style={styles.row}>
              {row.map((module) => (
                <ModuleCard key={module.id} module={module} />
              ))}
            </View>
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
    paddingHorizontal: 18,
    paddingBottom: 32,
    gap: 16,
  },
  grid: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
});
