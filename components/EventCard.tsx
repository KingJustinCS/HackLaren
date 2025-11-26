import Animated, { interpolate, interpolateColor, useAnimatedStyle, useDerivedValue, withSpring } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { Image, ImageBackground, ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import type { EventItem } from '@/data/events';

type Props = {
  event: EventItem & { isFavorite?: boolean };
  onPress: () => void;
  onFavorite?: () => void;
};

export function EventCard({ event, onPress, onFavorite }: Props) {
  const coverSource: ImageSourcePropType = typeof event.cover === 'string' ? { uri: event.cover } : event.cover;
  const pulse = useDerivedValue(() => withSpring(event.isFavorite ? 1 : 0));

  const animatedBubble = useAnimatedStyle(() => {
    return {
      transform: [{ scale: interpolate(pulse.value, [0, 1], [1, 1.1]) }],
      backgroundColor: interpolateColor(pulse.value, [0, 1], ['rgba(0,0,0,0.28)', Colors.light.accent]),
    };
  });

  const animatedCard = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(1) }],
  }));

  return (
    <Animated.View style={[styles.card, animatedCard]}>
      <Pressable style={({ pressed }) => [styles.touch, pressed && styles.cardPressed]} onPress={onPress}>
        <ImageBackground
          source={coverSource}
          style={styles.media}
          imageStyle={[styles.image, styles.imageZoom]}
          resizeMode="cover"
          defaultSource={require('@/assets/images/icon.png')}
        >
          <View style={styles.overlay} />

          <View style={styles.topRow}>
            <View>
              <Text style={styles.tagline}>{event.tagline}</Text>
              <Text style={styles.title}>{event.title}</Text>
            </View>
            <Animated.View style={[styles.hypeBubble, animatedBubble]}>
              <Text style={styles.hypeLabel}>{event.category}</Text>
              <Pressable onPress={onFavorite}>
                <Text style={styles.hypeScore}>{event.isFavorite ? '★' : event.hypeScore}</Text>
              </Pressable>
            </Animated.View>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.metaText}>{event.city}</Text>
            <View style={styles.dot} />
            <Text style={styles.metaText}>
              {new Date(event.startTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </Text>
          </View>

          <BlurView intensity={40} tint="light" style={styles.footer}>
            <Image source={coverSource} style={styles.cover} />
            <View style={styles.footerCopy}>
              <Text style={styles.footerTitle}>{event.venue}</Text>
              <Text style={styles.footerTag}>{event.tags.slice(0, 2).join(' · ')}</Text>
            </View>
            <Pressable style={styles.cta}>
              <Text style={styles.ctaText}>View drop</Text>
            </Pressable>
          </BlurView>
        </ImageBackground>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 32,
    marginBottom: 20,
    shadowColor: Colors.light.shadow,
    shadowOpacity: 0.15,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 14 },
    elevation: 8,
  },
  touch: {
    borderRadius: 32,
    overflow: 'hidden',
    minHeight: 210,
    width: '100%',
  },
  cardPressed: {
    opacity: 0.92,
  },
  media: {
    borderRadius: 32,
    overflow: 'hidden',
    height: 234,
    width: '100%',
    justifyContent: 'flex-end',
  },
  image: {
    borderRadius: 32,
  },
  imageZoom: {
    transform: [{ scale: 1.08 }],
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(6,10,16,0.18)',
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
    marginHorizontal: 18,
    marginBottom: 18,
    borderRadius: 24,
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
    backgroundColor: Colors.light.accent,
  },
  ctaText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});

