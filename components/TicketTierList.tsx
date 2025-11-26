import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import type { TicketTier } from '@/data/events';

type Props = {
  tiers: TicketTier[];
  onSelect?: (tier: TicketTier) => void;
};

export function TicketTierList({ tiers, onSelect }: Props) {
  return (
    <View style={styles.list}>
      {tiers.map((tier) => (
        <Pressable key={tier.id} style={styles.card} onPress={() => onSelect?.(tier)}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.name}>{tier.name}</Text>
              <Text style={styles.availability}>{tier.availability}</Text>
            </View>
            <Text style={styles.price}>
              {tier.currency} {tier.price}
            </Text>
          </View>
          <View style={styles.perks}>
            {tier.perks.map((perk) => (
              <View key={perk} style={styles.perkRow}>
                <Ionicons name="sparkles-outline" size={16} color={Colors.light.accent} />
                <Text style={styles.perkText}>{perk}</Text>
              </View>
            ))}
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 14,
  },
  card: {
    borderRadius: 24,
    backgroundColor: '#fff',
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
    gap: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.light.text,
  },
  availability: {
    marginTop: 2,
    color: Colors.light.muted,
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.light.text,
  },
  perks: {
    gap: 8,
  },
  perkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  perkText: {
    color: Colors.light.muted,
  },
});

