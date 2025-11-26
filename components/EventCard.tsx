import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import type { EventItem } from '@/data/events';

type Props = {
  event: EventItem & { isFavorite?: boolean };
  onPress: () => void;
  onFavorite?: () => void;
};

export function EventCard({ event, onPress, onFavorite }: Props) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.cardPressed]} onPress={onPress}>
      <LinearGradient
        colors={[event.heroColor, event.heroAccent]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      />

      <View style={styles.topRow}>
        <View>
          <Text style={styles.tagline}>{event.tagline}</Text>
          <Text style={styles.title}>{event.title}</Text>
        </View>
        <Pressable style={styles.hypeBubble} onPress={onFavorite}>
          <Text style={styles.hypeLabel}>{event.category}</Text>
          <Text style={styles.hypeScore}>{event.isFavorite ? '★' : event.hypeScore}</Text>
        </Pressable>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.metaText}>{event.city}</Text>
        <View style={styles.dot} />
        <Text style={styles.metaText}>
          {new Date(event.startTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </Text>
      </View>

      <View style={styles.footer}>
        <Image source={{ uri: event.cover }} style={styles.cover} />
        <View style={styles.footerCopy}>
          <Text style={styles.footerTitle}>{event.venue}</Text>
          <Text style={styles.footerTag}>{event.tags.slice(0, 2).join(' · ')}</Text>
        </View>
        <View style={styles.cta}>
          <Text style={styles.ctaText}>View</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    marginBottom: 18,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  cardPressed: {
    transform: [{ scale: 0.99 }],
    opacity: 0.95,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  topRow: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  tagline: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    letterSpacing: 0.2,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '600',
    marginTop: 4,
    letterSpacing: -0.3,
  },
  hypeBubble: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.28)',
    alignItems: 'center',
  },
  hypeLabel: {
    color: Colors.light.background,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  hypeScore: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '700',
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 8,
  },
  metaText: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 15,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.65)',
  },
  footer: {
    marginTop: 22,
    marginBottom: 20,
    marginHorizontal: 18,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.18)',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  cover: {
    width: 52,
    height: 52,
    borderRadius: 16,
  },
  footerCopy: {
    flex: 1,
  },
  footerTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footerTag: {
    color: 'rgba(255,255,255,0.78)',
    marginTop: 2,
  },
  cta: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: Colors.light.background,
  },
  ctaText: {
    color: Colors.light.text,
    fontWeight: '600',
    fontSize: 15,
  },
});

