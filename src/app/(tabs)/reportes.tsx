import { router } from 'expo-router';

import { ListScreen } from '@/components/list-screen';
import { MODULES } from '@/constants/modules';

export default function ReportesScreen() {
  return (
    <ListScreen
      title="Reportes"
      subtitle="Revisa cómo va cada área de tu negocio."
      items={MODULES.map((m) => ({
        title: `Reporte de ${m.title}`,
        description: m.subtitle,
        icon: m.icon,
        accent: m.accent,
        onPress: () => router.push({ pathname: '/modulo/[id]', params: { id: m.id } }),
      }))}
    />
  );
}
