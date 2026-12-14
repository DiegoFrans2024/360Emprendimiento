import { router } from 'expo-router';

import { ListScreen } from '@/components/list-screen';

export default function AyudaScreen() {
  return (
    <ListScreen
      title="Ayuda"
      subtitle="Estamos para acompañarte."
      items={[
        {
          title: 'Habla con tu asesora 360',
          description: 'Resuelve tus dudas sobre el negocio al instante.',
          icon: { ios: 'bubble.left.and.text.bubble.right.fill', android: 'smart_toy' },
          onPress: () => router.push('/asistente'),
        },
        {
          title: 'Primeros pasos',
          description: 'Configura tu negocio en pocos minutos.',
          icon: { ios: 'flag.checkered', android: 'flag' },
        },
        {
          title: 'Preguntas frecuentes',
          description: 'Respuestas a las dudas más comunes.',
          icon: { ios: 'questionmark.circle.fill', android: 'help' },
        },
        {
          title: 'Contactar a soporte',
          description: 'Escríbenos y te responderemos pronto.',
          icon: { ios: 'envelope.fill', android: 'mail' },
        },
      ]}
    />
  );
}
