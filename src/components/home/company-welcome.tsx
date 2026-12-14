import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import type { ConnectedCompany } from '@/constants/company';
import { Brand } from '@/constants/theme';
import { useConnections } from '@/state/connections';

/** Logo de la empresa. Sin imagen, muestra sus iniciales sobre un degradado. */
export function CompanyLogo({ company, size = 56 }: { company: ConnectedCompany; size?: number }) {
  if (company.logo) {
    return (
      <View
        style={[
          styles.logo,
          styles.logoImageFrame,
          { width: size, height: size, borderRadius: size * 0.3, backgroundColor: company.fondoLogo },
        ]}>
        <Image
          source={company.logo}
          contentFit="contain"
          accessibilityLabel={`Logo de ${company.nombre}`}
          style={{ width: size * 0.86, height: size * 0.86 }}
        />
      </View>
    );
  }

  const [from, to] = company.colores;
  return (
    <View
      accessibilityLabel={`Logo de ${company.nombre}`}
      style={[
        styles.logo,
        {
          width: size,
          height: size,
          borderRadius: size * 0.3,
          backgroundColor: to,
          experimental_backgroundImage: `linear-gradient(135deg, ${from}, ${to})`,
        },
      ]}>
      <Text style={[styles.logoText, { fontSize: size * 0.38 }]}>{company.iniciales}</Text>
      <View style={[styles.logoAccent, { width: size * 0.22, height: size * 0.22, borderRadius: size * 0.11 }]} />
    </View>
  );
}

/** Bloque de bienvenida con la empresa conectada. Al tocarlo abre la pantalla de conexiones. */
export function CompanyWelcome({ company }: { company: ConnectedCompany }) {
  const canales = useConnections().filter((c) => c.estado === 'conectado').length;

  return (
    <Pressable
      onPress={() => router.push('/conexiones')}
      accessibilityRole="button"
      accessibilityLabel={`${company.nombre}. ${canales} canales conectados. Abrir conexiones`}
      style={styles.card}>
      <CompanyLogo company={company} />

      <View style={styles.body}>
        <Text style={styles.welcome}>Bienvenido</Text>
        <Text style={styles.name} numberOfLines={1}>
          {company.nombre}
        </Text>
        <Text style={styles.manage} numberOfLines={1}>
          {canales} {canales === 1 ? 'canal' : 'canales'} · Gestionar
        </Text>
      </View>

      <View style={styles.side}>
        <View
          style={[styles.status, !company.conectada && styles.statusOff]}
          accessibilityLabel={company.conectada ? 'Empresa conectada' : 'Empresa desconectada'}>
          <Icon
            icon={
              company.conectada
                ? { ios: 'checkmark.circle.fill', android: 'check_circle' }
                : { ios: 'xmark.circle.fill', android: 'cancel' }
            }
            size={14}
            color={company.conectada ? Brand.success : '#DC2626'}
          />
          <Text style={[styles.statusText, !company.conectada && styles.statusTextOff]}>
            {company.conectada ? 'Conectado' : 'Desconectado'}
          </Text>
        </View>
        <View style={styles.chevron}>
          <Icon icon={{ ios: 'chevron.right', android: 'chevron_right' }} size={12} color={Brand.blue} />
        </View>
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
    borderRadius: 22,
    backgroundColor: Brand.card,
    boxShadow: '0 6px 18px rgba(11, 27, 63, 0.06)',
  },
  logo: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logoImageFrame: {
    borderWidth: 1,
    borderColor: 'rgba(19, 32, 43, 0.08)',
  },
  logoText: {
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  logoAccent: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  body: {
    flex: 1,
    gap: 1,
  },
  welcome: {
    fontSize: 13,
    color: Brand.textMuted,
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: Brand.navy,
  },
  manage: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '700',
    color: Brand.blue,
  },
  side: {
    alignItems: 'flex-end',
    gap: 8,
  },
  chevron: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Brand.blueSoft,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: '#E8F8EE',
  },
  statusOff: {
    backgroundColor: '#FDECEC',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: Brand.success,
  },
  statusTextOff: {
    color: '#DC2626',
  },
});
