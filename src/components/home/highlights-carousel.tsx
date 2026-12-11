import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Icon, type IconSpec } from '@/components/icon';
import type { Highlights } from '@/constants/highlights';
import { Brand } from '@/constants/theme';

const GAP = 12;
/** Debe coincidir con el padding horizontal de la pantalla de inicio. */
const SCREEN_PADDING = 18;
/** Cuánto se asoma la siguiente tarjeta para invitar a deslizar. */
const PEEK = 28;

const money = (n: number) => `$${Math.abs(n).toLocaleString('es-MX')}`;
const compact = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')} mil` : String(n);

export function HighlightsCarousel({ data }: { data: Highlights }) {
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const cardWidth = Math.max(0, width - SCREEN_PADDING * 2 - PEEK);

  const cards = [
    <FinanceCard key="finanzas" data={data.finanzas} />,
    <AchievementCard key="logro" data={data.logro} />,
    <PostCard key="publicacion" data={data.publicacion} />,
    <ProductCard key="producto" data={data.producto} />,
  ];

  return (
    <View style={styles.container} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      <Text style={styles.sectionTitle}>Lo más destacado</Text>

      {width > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={cardWidth + GAP}
          decelerationRate="fast"
          scrollEventThrottle={16}
          onScroll={(e) =>
            setIndex(Math.round(e.nativeEvent.contentOffset.x / (cardWidth + GAP)))
          }
          contentContainerStyle={styles.track}>
          {cards.map((card) => (
            <View key={card.key} style={{ width: cardWidth }}>
              {card}
            </View>
          ))}
        </ScrollView>
      )}

      <View style={styles.dots}>
        {cards.map((card, i) => (
          <View key={card.key} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

function HighlightCard({
  label,
  icon,
  accent,
  children,
}: {
  label: string;
  icon: IconSpec;
  accent: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.card}>
      <View style={[styles.pill, { backgroundColor: `${accent}1A` }]}>
        <Icon icon={icon} size={14} color={accent} />
        <Text style={[styles.pillText, { color: accent }]}>{label}</Text>
      </View>
      {children}
    </View>
  );
}

function FinanceCard({ data }: { data: Highlights['finanzas'] }) {
  const utilidad = data.ingresos - data.gastos;
  const ganancia = utilidad >= 0;
  const accent = ganancia ? Brand.success : '#DC2626';
  const total = Math.max(data.ingresos, data.gastos, 1);

  return (
    <HighlightCard
      label={ganancia ? `Ganancias · ${data.periodo}` : `Pérdidas · ${data.periodo}`}
      icon={
        ganancia
          ? { ios: 'chart.line.uptrend.xyaxis', android: 'trending_up' }
          : { ios: 'chart.line.downtrend.xyaxis', android: 'trending_down' }
      }
      accent={accent}>
      <View style={styles.amountRow}>
        <Text style={[styles.amount, { color: accent }]}>
          {ganancia ? '+' : '−'}
          {money(utilidad)}
        </Text>
        <Text style={[styles.delta, { color: data.variacion >= 0 ? Brand.success : '#DC2626' }]}>
          {data.variacion >= 0 ? '▲' : '▼'} {Math.abs(data.variacion)}% vs mes anterior
        </Text>
      </View>

      <View style={styles.bars}>
        <BarRow label="Ingresos" value={data.ingresos} ratio={data.ingresos / total} color={Brand.blue} />
        <BarRow label="Gastos" value={data.gastos} ratio={data.gastos / total} color="#F59E0B" />
      </View>
    </HighlightCard>
  );
}

function BarRow({ label, value, ratio, color }: { label: string; value: number; ratio: number; color: string }) {
  return (
    <View style={styles.barRow}>
      <Text style={styles.barLabel}>{label}</Text>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${Math.round(ratio * 100)}%`, backgroundColor: color }]} />
      </View>
      <Text style={styles.barValue}>{money(value)}</Text>
    </View>
  );
}

function AchievementCard({ data }: { data: Highlights['logro'] }) {
  return (
    <HighlightCard label="Logro del mes" icon={{ ios: 'trophy.fill', android: 'emoji_events' }} accent="#D97706">
      <View style={styles.centerRow}>
        <Text style={styles.bigEmoji}>🏆</Text>
        <View style={styles.flex}>
          <Text style={styles.cardTitle}>{data.titulo}</Text>
          <Text style={styles.cardText}>{data.detalle}</Text>
        </View>
      </View>
    </HighlightCard>
  );
}

function PostCard({ data }: { data: Highlights['publicacion'] }) {
  return (
    <HighlightCard
      label={`Mejor publicación · ${data.red}`}
      icon={{ ios: 'camera.fill', android: 'photo_camera' }}
      accent="#7A3FE4">
      <Text style={styles.cardText} numberOfLines={2}>
        “{data.texto}”
      </Text>
      <View style={styles.stats}>
        <Stat icon={{ ios: 'heart.fill', android: 'favorite' }} value={compact(data.meGusta)} label="Me gusta" />
        <Stat icon={{ ios: 'bubble.left.fill', android: 'chat_bubble' }} value={compact(data.comentarios)} label="Comentarios" />
        <Stat icon={{ ios: 'eye.fill', android: 'visibility' }} value={compact(data.alcance)} label="Alcance" />
      </View>
    </HighlightCard>
  );
}

function ProductCard({ data }: { data: Highlights['producto'] }) {
  return (
    <HighlightCard label="Producto estrella" icon={{ ios: 'star.fill', android: 'star' }} accent="#F5761F">
      <View style={styles.centerRow}>
        <View style={styles.productTile}>
          <Text style={styles.productEmoji}>{data.emoji}</Text>
        </View>
        <View style={styles.flex}>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {data.nombre}
          </Text>
          <Text style={styles.cardText}>{data.participacion}% de tus ventas totales</Text>
        </View>
      </View>
      <View style={styles.stats}>
        <Stat icon={{ ios: 'shippingbox.fill', android: 'inventory_2' }} value={String(data.unidades)} label="Unidades" />
        <Stat icon={{ ios: 'dollarsign.circle.fill', android: 'payments' }} value={money(data.ingresos)} label="Ingresos" />
      </View>
    </HighlightCard>
  );
}

function Stat({ icon, value, label }: { icon: IconSpec; value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Icon icon={icon} size={14} color={Brand.textMuted} />
      <View>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: -SCREEN_PADDING,
    gap: 10,
  },
  sectionTitle: {
    paddingHorizontal: SCREEN_PADDING,
    fontSize: 18,
    fontWeight: '800',
    color: Brand.navy,
  },
  track: {
    paddingHorizontal: SCREEN_PADDING,
    paddingVertical: 4,
    gap: GAP,
  },
  card: {
    flex: 1,
    minHeight: 172,
    padding: 16,
    gap: 12,
    borderRadius: 22,
    backgroundColor: Brand.card,
    boxShadow: '0 6px 18px rgba(11, 27, 63, 0.07)',
  },
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  amountRow: {
    gap: 2,
  },
  amount: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  delta: {
    fontSize: 12,
    fontWeight: '600',
  },
  bars: {
    gap: 6,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  barLabel: {
    width: 62,
    fontSize: 12,
    color: Brand.textMuted,
  },
  barTrack: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: Brand.border,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
  },
  barValue: {
    minWidth: 64,
    textAlign: 'right',
    fontSize: 12,
    fontWeight: '700',
    color: Brand.navy,
  },
  centerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  flex: {
    flex: 1,
    gap: 4,
  },
  bigEmoji: {
    fontSize: 52,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Brand.navy,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 19,
    color: Brand.textMuted,
  },
  stats: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 'auto',
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '800',
    color: Brand.navy,
  },
  statLabel: {
    fontSize: 11,
    color: Brand.textMuted,
  },
  productTile: {
    width: 58,
    height: 58,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF1E6',
  },
  productEmoji: {
    fontSize: 32,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Brand.border,
  },
  dotActive: {
    width: 18,
    backgroundColor: Brand.blue,
  },
});
