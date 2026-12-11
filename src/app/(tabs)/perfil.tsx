import { StyleSheet, Text, View } from 'react-native';

import { ListScreen } from '@/components/list-screen';

export default function PerfilScreen() {
  return (
    <ListScreen
      title="Perfil"
      header={
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>MN</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.name}>Mi negocio</Text>
            <Text style={styles.meta}>Completa los datos de tu emprendimiento</Text>
          </View>
        </View>
      }
      items={[
        {
          title: 'Datos del negocio',
          description: 'Nombre, rubro, ubicación y logo.',
          icon: { ios: 'building.2.fill', android: 'store' },
        },
        {
          title: 'Notificaciones',
          description: 'Elige qué alertas quieres recibir.',
          icon: { ios: 'bell.fill', android: 'notifications' },
        },
        {
          title: 'Seguridad',
          description: 'Contraseña y acceso a tu cuenta.',
          icon: { ios: 'lock.fill', android: 'lock' },
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 22,
    backgroundColor: '#1F4FB0',
    experimental_backgroundImage: 'linear-gradient(135deg, #1F6FEB, #0B1B3F)',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  meta: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.85)',
  },
});
