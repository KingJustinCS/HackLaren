import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';

type Props = {
  score: number;
  label: string;
  copy: string;
};

export function HypeMeter({ score, label, copy }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.score}>{score}</Text>
      </View>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${score}%` }]} />
      </View>
      <Text style={styles.copy}>{copy}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    backgroundColor: '#fff',
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: Colors.light.muted,
  },
  score: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.light.text,
  },
  barTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: Colors.light.accentSoft,
  },
  barFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: Colors.light.accent,
  },
  copy: {
    color: Colors.light.muted,
    fontSize: 15,
    lineHeight: 20,
  },
});

