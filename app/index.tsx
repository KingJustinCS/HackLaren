import { useRouter } from 'expo-router';
import Animated, { FadeInUp, FadeOutDown } from 'react-native-reanimated';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { EventCard } from '@/components/EventCard';
import { FilterChips } from '@/components/FilterChips';
import { type EventFilter, useEventCatalogue } from '@/hooks/useEventCatalogue';

const filters: EventFilter[] = ['All', 'Trending', 'Fan Favorite', 'Chill', 'Niche'];

export default function CatalogueScreen() {
  const router = useRouter();
  const { filter, setFilter, filteredEvents, summary, toggleFavorite } = useEventCatalogue();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.pretitle}>HackLaren · Event Catalogue</Text>
          <Text style={styles.title}>Find gatherings that feel curated for you.</Text>
          <Text style={styles.subtitle}>
            Browse immersive pop-ups, intimate concerts, retreats and more—each verified and ready for QR entry.
          </Text>
        </View>

        <FilterChips filters={filters} active={filter} onSelect={setFilter} />

        <View style={styles.meta}>
          <Text style={styles.metaPrimary}>{filteredEvents.length} events this week</Text>
          <Text style={styles.metaSecondary}>Favorites pinned: {summary.favorites}</Text>
        </View>

        {filteredEvents.map((event) => (
          <Animated.View key={event.id} entering={FadeInUp.delay(80)} exiting={FadeOutDown}>
            <EventCard
              event={event}
              onPress={() =>
                router.push({
                  pathname: '/event/[id]',
                  params: { id: event.id },
                })
              }
              onFavorite={() => toggleFavorite(event.id)}
            />
          </Animated.View>
        ))}


        <View style={styles.footer}>
          <Text style={styles.footerHeadline}>Need a custom drop?</Text>
          <Text style={styles.footerCopy}>Smart recommendations arrive once we learn your categories.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  container: {
    padding: 20,
    paddingBottom: 80,
  },
  hero: {
    paddingVertical: 12,
    gap: 8,
  },
  pretitle: {
    color: Colors.light.muted,
    fontSize: 13,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: Colors.light.text,
    letterSpacing: -0.6,
  },
  subtitle: {
    color: Colors.light.muted,
    fontSize: 16,
    lineHeight: 22,
  },
  meta: {
    marginTop: 8,
    marginBottom: 18,
  },
  metaPrimary: {
    color: Colors.light.text,
    fontWeight: '600',
  },
  metaSecondary: {
    color: Colors.light.muted,
    marginTop: 2,
  },
  footer: {
    marginTop: 16,
    borderRadius: 24,
    padding: 20,
    backgroundColor: Colors.light.surface,
    borderWidth: 1,
    borderColor: Colors.light.border,
    gap: 6,
  },
  footerHeadline: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.light.text,
  },
  footerCopy: {
    color: Colors.light.muted,
  },
});
