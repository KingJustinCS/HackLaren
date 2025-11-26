import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { HypeMeter } from '@/components/HypeMeter';
import { TicketTierList } from '@/components/TicketTierList';
import { formatEventDate, getEventById, hypeLabelCopy } from '@/data/events';

export default function EventDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = id ? getEventById(id) : undefined;

  if (!event) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Event not found.</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTransparent: true,
          title: '',
        }}
      />
      <ScrollView style={styles.screen} contentContainerStyle={{ paddingBottom: 80 }} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <LinearGradient
            colors={[event.heroColor, event.heroAccent]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <Text style={styles.heroOverline}>{event.category}</Text>
          <Text style={styles.heroTitle}>{event.title}</Text>
          <Text style={styles.heroCopy}>{event.tagline}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.metaRow}>
            <View>
              <Text style={styles.metaLabel}>Schedule</Text>
              <Text style={styles.metaValue}>{formatEventDate(event.startTime)}</Text>
            </View>
            <View>
              <Text style={styles.metaLabel}>Venue</Text>
              <Text style={styles.metaValue}>{event.venue}</Text>
              <Text style={styles.metaSub}>{event.city}</Text>
            </View>
          </View>
          <Text style={styles.body}>{event.description}</Text>
        </View>

        <View style={styles.section}>
          <HypeMeter score={event.hypeScore} label="Hype Index" copy={hypeLabelCopy[event.category]} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ticket tiers</Text>
          <TicketTierList
            tiers={event.tiers}
            onSelect={() =>
              router.push({
                pathname: '/pass/[id]',
                params: { id: event.id },
              })
            }
          />
        </View>

        <View style={[styles.section, styles.sectionGhost]}>
          <Text style={styles.sectionTitle}>Access</Text>
          <Text style={styles.body}>QR codes unlock 4 hours before the doors open. Countdown lives inside your pass.</Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  hero: {
    height: 280,
    padding: 24,
    justifyContent: 'flex-end',
    gap: 8,
  },
  heroOverline: {
    color: 'rgba(255,255,255,0.84)',
    letterSpacing: 1,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '700',
    color: '#fff',
  },
  heroCopy: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: 16,
    lineHeight: 22,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    gap: 16,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  metaLabel: {
    color: Colors.light.muted,
    textTransform: 'uppercase',
    fontSize: 12,
    letterSpacing: 1,
  },
  metaValue: {
    marginTop: 6,
    fontSize: 18,
    fontWeight: '600',
    color: Colors.light.text,
  },
  metaSub: {
    color: Colors.light.muted,
  },
  body: {
    color: Colors.light.muted,
    fontSize: 16,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.light.text,
  },
  sectionGhost: {
    backgroundColor: Colors.light.surface,
    borderRadius: 28,
    marginHorizontal: 16,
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

