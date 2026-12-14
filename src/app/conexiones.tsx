import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CompanyLogo } from '@/components/home/company-welcome';
import { Icon, type IconSpec } from '@/components/icon';
import {
  CONTENIDOS,
  DATA_CHANNELS,
  getDataChannel,
  SOCIAL_CHANNELS,
  type DataChannelInfo,
  type SocialChannelInfo,
} from '@/constants/channels';
import { CONNECTED_COMPANY } from '@/constants/company';
import { Brand } from '@/constants/theme';
import { addConnection, removeConnection, useConnections, type Connection } from '@/state/connections';
import { goBack } from '@/utils/navigation';

const PASOS = [
  'Elige un canal: una red social, tus archivos en la nube o el sistema que ya usas.',
  'Inicia sesión o pega el enlace. Solo pedimos permiso de lectura.',
  'Listo: tus datos aparecen en los módulos y la asesora 360 los usa para aconsejarte.',
];

export default function ConexionesScreen() {
  const insets = useSafeAreaInsets();
  const connections = useConnections();
  const scrollRef = useRef<ScrollViewInstance>(null);

  /** null: cerrado · 'elegir': selector de tipo · otro: formulario de ese tipo. */
  const [agregando, setAgregando] = useState<null | 'elegir' | DataChannelInfo['kind']>(null);

  const conectadas = connections.filter((c) => c.estado === 'conectado').length;
  const datos = connections.filter((c) => !SOCIAL_CHANNELS.some((s) => s.kind === c.kind));

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Cabecera */}
        <View style={[styles.hero, { paddingTop: insets.top + 12 }]}>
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
            <CompanyLogo company={CONNECTED_COMPANY} size={60} />
            <View style={styles.heroText}>
              <Text style={styles.heroTitle}>Conexiones</Text>
              <Text style={styles.heroSubtitle}>
                {CONNECTED_COMPANY.nombre} · {conectadas} {conectadas === 1 ? 'canal conectado' : 'canales conectados'}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          {/* Cómo funciona */}
          <View style={styles.howTo}>
            <Text style={styles.howToTitle}>Conecta tu negocio en 3 pasos</Text>
            {PASOS.map((paso, i) => (
              <View key={i} style={styles.step}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{i + 1}</Text>
                </View>
                <Text style={styles.stepText}>{paso}</Text>
              </View>
            ))}
          </View>

          {/* Redes sociales */}
          <Section title="Redes sociales" text="Inicia sesión y verás tus publicaciones y resultados en Posicionamiento." />
          <View style={styles.list}>
            {SOCIAL_CHANNELS.map((info) => (
              <SocialRow key={info.kind} info={info} connection={connections.find((c) => c.kind === info.kind)} />
            ))}
          </View>

          {/* Datos de la empresa */}
          <Section
            title="Datos de tu empresa"
            text="Archivos en la nube, tu ERP, tu CRM o un servidor MCP. Toca + para agregar todos los que quieras."
          />
          <View style={styles.list}>
            {datos.map((c) => (
              <DataRow key={c.id} connection={c} />
            ))}
          </View>

          {agregando === null && (
            <Pressable
              onPress={() => setAgregando('elegir')}
              accessibilityRole="button"
              accessibilityLabel="Agregar un canal"
              style={styles.addButton}>
              <View style={styles.addIcon}>
                <Icon icon={{ ios: 'plus', android: 'add' }} size={26} color="#FFFFFF" />
              </View>
              <View style={styles.flex}>
                <Text style={styles.addTitle}>Agregar canal</Text>
                <Text style={styles.addText}>Drive, ERP, CRM, MCP o cualquier API</Text>
              </View>
            </Pressable>
          )}

          {agregando === 'elegir' && (
            <TypePicker onPick={(kind) => setAgregando(kind)} onCancel={() => setAgregando(null)} />
          )}

          {agregando !== null && agregando !== 'elegir' && (
            <AddForm
              key={agregando}
              info={getDataChannel(agregando)!}
              onBack={() => setAgregando('elegir')}
              onDone={() => {
                setAgregando(null);
                scrollRef.current?.scrollTo({ y: 0, animated: true });
              }}
            />
          )}

          {/* Seguridad */}
          <View style={styles.note}>
            <Icon icon={{ ios: 'lock.fill', android: 'lock' }} size={18} color={Brand.success} />
            <Text style={styles.noteText}>
              <Text style={styles.bold}>Solo lectura. </Text>
              360Emprendimiento lee tus datos para darte reportes y consejos; nunca publica, paga ni cambia nada sin tu
              permiso. Puedes desconectar un canal cuando quieras.
            </Text>
          </View>
          <Text style={styles.prototype}>Prototipo: las conexiones son simuladas y no se envía ningún dato.</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Section({ title, text }: { title: string; text: string }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionText}>{text}</Text>
    </View>
  );
}

function Tile({ color, degradado, icon, letra }: { color: string; degradado?: string; icon?: IconSpec; letra?: string }) {
  return (
    <View style={[styles.tile, { backgroundColor: color, experimental_backgroundImage: degradado }]}>
      {icon ? <Icon icon={icon} size={22} color="#FFFFFF" /> : <Text style={styles.tileLetter}>{letra}</Text>}
    </View>
  );
}

function StatusPill({ estado }: { estado: Connection['estado'] }) {
  if (estado === 'conectando') {
    return (
      <View style={[styles.pill, styles.pillWait]}>
        <ActivityIndicator size="small" color={Brand.blue} />
        <Text style={[styles.pillText, { color: Brand.blue }]}>Conectando…</Text>
      </View>
    );
  }
  return (
    <View style={styles.pill}>
      <Icon icon={{ ios: 'checkmark.circle.fill', android: 'check_circle' }} size={13} color={Brand.success} />
      <Text style={styles.pillText}>Conectado</Text>
    </View>
  );
}

function SocialRow({ info, connection }: { info: SocialChannelInfo; connection?: Connection }) {
  return (
    <View style={styles.row}>
      <Tile color={info.color} degradado={info.degradado} icon={info.icon} letra={info.letra} />
      <View style={styles.flex}>
        <Text style={styles.rowTitle}>{info.nombre}</Text>
        <Text style={styles.rowText}>{connection ? connection.detalle : info.queTrae}</Text>
        {connection && <StatusPill estado={connection.estado} />}
      </View>
      {connection ? (
        connection.estado === 'conectado' && (
          <Pressable
            onPress={() => removeConnection(connection.id)}
            accessibilityRole="button"
            accessibilityLabel={`Desconectar ${info.nombre}`}
            style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Desconectar</Text>
          </Pressable>
        )
      ) : (
        <Pressable
          onPress={() =>
            addConnection({
              kind: info.kind,
              nombre: info.nombre,
              detalle: `${CONNECTED_COMPANY.nombre} · cuenta de empresa`,
            })
          }
          accessibilityRole="button"
          accessibilityLabel={`Iniciar sesión con ${info.nombre}`}
          style={[styles.primaryButton, { backgroundColor: info.color, experimental_backgroundImage: info.degradado }]}>
          <Text style={styles.primaryButtonText}>Iniciar sesión</Text>
        </Pressable>
      )}
    </View>
  );
}

function DataRow({ connection }: { connection: Connection }) {
  const info = getDataChannel(connection.kind);
  if (!info) return null;
  return (
    <View style={styles.row}>
      <Tile color={info.color} icon={info.icon} />
      <View style={styles.flex}>
        <Text style={styles.rowKind}>{info.titulo}</Text>
        <Text style={styles.rowTitle} numberOfLines={1}>
          {connection.nombre}
        </Text>
        <Text style={styles.rowText} numberOfLines={1}>
          {connection.detalle}
        </Text>
        {connection.contenido && connection.contenido.length > 0 && (
          <View style={styles.chips}>
            {connection.contenido.map((c) => (
              <View key={c} style={styles.chipSmall}>
                <Text style={styles.chipSmallText}>{c}</Text>
              </View>
            ))}
          </View>
        )}
        <StatusPill estado={connection.estado} />
      </View>
      <Pressable
        onPress={() => removeConnection(connection.id)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={`Quitar ${connection.nombre}`}
        style={styles.removeButton}>
        <Icon icon={{ ios: 'trash', android: 'delete' }} size={18} color={Brand.textMuted} />
      </Pressable>
    </View>
  );
}

function TypePicker({ onPick, onCancel }: { onPick: (kind: DataChannelInfo['kind']) => void; onCancel: () => void }) {
  return (
    <View style={styles.panel}>
      <View style={styles.panelHeader}>
        <Text style={styles.panelTitle}>¿Qué quieres conectar?</Text>
        <Pressable onPress={onCancel} hitSlop={8} accessibilityRole="button" accessibilityLabel="Cancelar">
          <Text style={styles.link}>Cancelar</Text>
        </Pressable>
      </View>
      {DATA_CHANNELS.map((info) => (
        <Pressable
          key={info.kind}
          onPress={() => onPick(info.kind)}
          accessibilityRole="button"
          accessibilityLabel={`${info.titulo}. ${info.corto}`}
          style={styles.typeRow}>
          <Tile color={info.color} icon={info.icon} />
          <View style={styles.flex}>
            <Text style={styles.rowTitle}>{info.titulo}</Text>
            <Text style={styles.rowText}>{info.corto}</Text>
          </View>
          <Icon icon={{ ios: 'chevron.right', android: 'chevron_right' }} size={14} color={Brand.textMuted} />
        </Pressable>
      ))}
    </View>
  );
}

function isUrl(value: string) {
  return /^https?:\/\/[^\s/]+\.[^\s]+/i.test(value.trim());
}

function hostOf(value: string) {
  return value.trim().replace(/^https?:\/\//i, '').split('/')[0];
}

function AddForm({ info, onBack, onDone }: { info: DataChannelInfo; onBack: () => void; onDone: () => void }) {
  const [nombre, setNombre] = useState('');
  const [url, setUrl] = useState('');
  const [llave, setLlave] = useState('');
  const [contenido, setContenido] = useState<string[]>([]);
  const [error, setError] = useState('');

  function toggle(item: string) {
    setContenido((prev) => (prev.includes(item) ? prev.filter((c) => c !== item) : [...prev, item]));
  }

  function conectar() {
    if (!isUrl(url)) {
      setError('Revisa el enlace: debe empezar con https:// y venir completo, como en el ejemplo.');
      return;
    }
    if (info.pideContenido && contenido.length === 0) {
      setError('Marca qué hay en el archivo, así la asesora sabe dónde buscar.');
      return;
    }
    addConnection({
      kind: info.kind,
      nombre: nombre.trim() || (info.pideContenido ? contenido.join(' y ') : info.titulo),
      detalle: hostOf(url),
      contenido: info.pideContenido ? contenido : undefined,
    });
    onDone();
  }

  return (
    <View style={styles.panel}>
      <View style={styles.panelHeader}>
        <Pressable onPress={onBack} hitSlop={8} accessibilityRole="button" accessibilityLabel="Elegir otro tipo">
          <Text style={styles.link}>‹ Otro tipo</Text>
        </Pressable>
      </View>

      <View style={styles.formHead}>
        <Tile color={info.color} icon={info.icon} />
        <Text style={[styles.panelTitle, styles.flex]}>{info.titulo}</Text>
      </View>
      <Text style={styles.explain}>{info.explicacion}</Text>
      <Text style={styles.examples}>
        <Text style={styles.bold}>Funciona con: </Text>
        {info.ejemplos}
      </Text>

      {info.pideContenido && (
        <View style={styles.field}>
          <Text style={styles.label}>¿Qué hay en este archivo?</Text>
          <View style={styles.chips}>
            {CONTENIDOS.map((c) => {
              const on = contenido.includes(c);
              return (
                <Pressable
                  key={c}
                  onPress={() => toggle(c)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  style={[styles.chip, on && styles.chipOn]}>
                  <Text style={[styles.chipText, on && styles.chipTextOn]}>
                    {on ? '✓ ' : ''}
                    {c}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}

      <View style={styles.field}>
        <Text style={styles.label}>{info.urlLabel}</Text>
        <TextInput
          value={url}
          onChangeText={(v) => {
            setUrl(v);
            setError('');
          }}
          placeholder={info.urlPlaceholder}
          placeholderTextColor="#A3ADBF"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          accessibilityLabel={info.urlLabel}
          style={styles.input}
        />
      </View>

      {info.pideLlave && (
        <View style={styles.field}>
          <Text style={styles.label}>Llave de acceso (API key o token)</Text>
          <TextInput
            value={llave}
            onChangeText={setLlave}
            placeholder="Si tu sistema la pide"
            placeholderTextColor="#A3ADBF"
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry
            accessibilityLabel="Llave de acceso"
            style={styles.input}
          />
        </View>
      )}

      <View style={styles.field}>
        <Text style={styles.label}>Nombre para reconocerlo (opcional)</Text>
        <TextInput
          value={nombre}
          onChangeText={setNombre}
          placeholder={info.pideContenido ? 'Ej.: Nómina de diciembre' : `Ej.: ${info.ejemplos.split(',')[0]}`}
          placeholderTextColor="#A3ADBF"
          accessibilityLabel="Nombre de la conexión"
          style={styles.input}
        />
      </View>

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <Pressable
        onPress={conectar}
        accessibilityRole="button"
        accessibilityLabel={`Conectar ${info.titulo}`}
        style={[styles.connectButton, { backgroundColor: info.color }]}>
        <Icon icon={{ ios: 'link', android: 'link' }} size={18} color="#FFFFFF" />
        <Text style={styles.connectText}>Conectar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Brand.background },
  flex: { flex: 1 },
  bold: { fontWeight: '800' },
  hero: {
    paddingHorizontal: 20,
    paddingBottom: 22,
    gap: 16,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    backgroundColor: '#1F4FB0',
    experimental_backgroundImage: 'linear-gradient(135deg, #1F6FEB, #0B1B3F)',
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
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  backText: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  heroText: { flex: 1, gap: 2 },
  heroTitle: { fontSize: 28, fontWeight: '800', color: '#FFFFFF' },
  heroSubtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },
  body: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 18, gap: 12 },
  howTo: {
    padding: 16,
    gap: 10,
    borderRadius: 20,
    backgroundColor: Brand.blueSoft,
    borderWidth: 1,
    borderColor: '#CFE0FB',
  },
  howToTitle: { fontSize: 16, fontWeight: '800', color: Brand.navy },
  step: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Brand.blue,
  },
  stepNumberText: { fontSize: 13, fontWeight: '800', color: '#FFFFFF' },
  stepText: { flex: 1, fontSize: 14, lineHeight: 20, color: Brand.navy },
  section: { gap: 2, marginTop: 8 },
  sectionTitle: { fontSize: 19, fontWeight: '800', color: Brand.navy },
  sectionText: { fontSize: 13, lineHeight: 18, color: Brand.textMuted },
  list: { gap: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    backgroundColor: Brand.card,
    boxShadow: '0 4px 14px rgba(11, 27, 63, 0.06)',
  },
  tile: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  tileLetter: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', marginTop: -2 },
  rowKind: { fontSize: 11, fontWeight: '700', color: Brand.textMuted, textTransform: 'uppercase', letterSpacing: 0.4 },
  rowTitle: { fontSize: 16, fontWeight: '700', color: Brand.navy },
  rowText: { fontSize: 13, lineHeight: 18, color: Brand.textMuted },
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 10,
    backgroundColor: '#E8F8EE',
  },
  pillWait: { backgroundColor: Brand.blueSoft },
  pillText: { fontSize: 11, fontWeight: '700', color: Brand.success },
  primaryButton: { paddingVertical: 9, paddingHorizontal: 12, borderRadius: 12 },
  primaryButtonText: { fontSize: 13, fontWeight: '800', color: '#FFFFFF' },
  secondaryButton: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Brand.border,
  },
  secondaryButtonText: { fontSize: 12, fontWeight: '700', color: Brand.textMuted },
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Brand.background,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  chipSmall: { paddingVertical: 2, paddingHorizontal: 8, borderRadius: 8, backgroundColor: '#E7F6EE' },
  chipSmallText: { fontSize: 11, fontWeight: '700', color: '#0F7A45' },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 18,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#9DBEF5',
    backgroundColor: '#FFFFFF',
  },
  addIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Brand.blue,
  },
  addTitle: { fontSize: 16, fontWeight: '800', color: Brand.blue },
  addText: { fontSize: 13, color: Brand.textMuted },
  panel: {
    padding: 16,
    gap: 12,
    borderRadius: 20,
    backgroundColor: Brand.card,
    borderWidth: 1,
    borderColor: '#CFE0FB',
    boxShadow: '0 6px 18px rgba(11, 27, 63, 0.08)',
  },
  panelHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  panelTitle: { fontSize: 17, fontWeight: '800', color: Brand.navy },
  link: { fontSize: 14, fontWeight: '700', color: Brand.blue },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 14,
    backgroundColor: Brand.background,
  },
  formHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  explain: { fontSize: 14, lineHeight: 20, color: Brand.navy },
  examples: { fontSize: 13, lineHeight: 18, color: Brand.textMuted },
  field: { gap: 6 },
  label: { fontSize: 13, fontWeight: '700', color: Brand.navy },
  input: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Brand.border,
    backgroundColor: Brand.background,
    fontSize: 15,
    color: Brand.navy,
  },
  chip: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Brand.border,
    backgroundColor: '#FFFFFF',
  },
  chipOn: { backgroundColor: Brand.blue, borderColor: Brand.blue },
  chipText: { fontSize: 13, fontWeight: '600', color: Brand.navy },
  chipTextOn: { color: '#FFFFFF' },
  error: { fontSize: 13, lineHeight: 18, fontWeight: '600', color: '#DC2626' },
  connectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  connectText: { fontSize: 16, fontWeight: '800', color: '#FFFFFF' },
  note: {
    flexDirection: 'row',
    gap: 10,
    padding: 14,
    marginTop: 8,
    borderRadius: 16,
    backgroundColor: '#E8F8EE',
  },
  noteText: { flex: 1, fontSize: 13, lineHeight: 19, color: Brand.navy },
  prototype: { fontSize: 12, textAlign: 'center', color: Brand.textMuted },
});
