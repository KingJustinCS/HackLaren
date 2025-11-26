import { BlurView } from 'expo-blur';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { getEventById } from '@/data/events';

const formatCountdown = (ms: number) => {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;
};

export default function PassScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = id ? getEventById(id) : undefined;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!event) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Pass unavailable</Text>
      </View>
    );
  }

  const countdown = useMemo(() => {
    const start = new Date(event.startTime).getTime();
    return start - now;
  }, [event.startTime, now]);

  return (
    <>
      <Stack.Screen options={{ title: '', presentation: 'modal', headerTransparent: true }} />
      <View style={styles.modal}>
        <BlurView intensity={45} tint="light" style={styles.card}>
          <Text style={styles.overline}>Digital Pass</Text>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.meta}>{event.venue}</Text>
          <Text style={styles.meta}>{event.city}</Text>

          <View style={styles.qr}>
            <View style={styles.qrInner}>
              {Array.from({ length: 7 }).map((_, row) => (
                <View key={row} style={styles.qrRow}>
                  {Array.from({ length: 7 }).map((__, col) => (
                    <View key={col} style={[styles.qrPixel, (row + col) % 2 === 0 && styles.qrPixelActive]} />
                  ))}
                </View>
              ))}
            </View>
          </View>

          <View style={styles.countdown}>
            <Text style={styles.countdownLabel}>Check-in unlocks in</Text>
            <Text style={styles.countdownValue}>{formatCountdown(countdown)}</Text>
          </View>

          <Pressable style={styles.primary}>
            <Text style={styles.primaryText}>Add to Wallet</Text>
          </Pressable>
          <Pressable style={styles.secondary}>
            <Text style={styles.secondaryText}>Share pass link</Text>
          </Pressable>
        </BlurView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    borderRadius: 32,
    padding: 24,
    gap: 14,
  },
  overline: {
    color: Colors.light.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.light.text,
  },
  meta: {
    color: Colors.light.muted,
  },
  qr: {
    borderRadius: 20,
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    marginVertical: 12,
  },
  qrInner: {
    gap: 4,
  },
  qrRow: {
    flexDirection: 'row',
    gap: 4,
  },
  qrPixel: {
    width: 14,
    height: 14,
    borderRadius: 4,
    backgroundColor: Colors.light.accentSoft,
  },
  qrPixelActive: {
    backgroundColor: Colors.light.text,
  },
  countdown: {
    borderRadius: 22,
    backgroundColor: Colors.light.surface,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  countdownLabel: {
    color: Colors.light.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: 12,
  },
  countdownValue: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.light.text,
    marginTop: 6,
  },
  primary: {
    borderRadius: 999,
    backgroundColor: Colors.light.text,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryText: {
    color: Colors.light.background,
    fontSize: 16,
    fontWeight: '600',
  },
  secondary: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.light.text,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryText: {
    color: Colors.light.text,
    fontSize: 16,
    fontWeight: '600',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: Colors.light.muted,
  },
});

