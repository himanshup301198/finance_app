import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Expense } from '../types';
import { getCategoryConfig, formatAmount } from '../constants/categories';

interface Props {
  expenses: Expense[];
}

export function StatsBar({ expenses }: Props) {
  if (!expenses.length) return null;

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const cats: Record<string, number> = {};
  expenses.forEach(e => (cats[e.category] = (cats[e.category] ?? 0) + 1));
  const topCat = Object.entries(cats).sort((a, b) => b[1] - a[1])[0][0];
  const cfg = getCategoryConfig(topCat);

  return (
    <View style={styles.row}>
      <View style={styles.stat}>
        <Text style={styles.label}>Total spent</Text>
        <Text style={styles.value}>{formatAmount(total, 'INR')}</Text>
      </View>
      <View style={styles.stat}>
        <Text style={styles.label}>Expenses</Text>
        <Text style={styles.value}>{expenses.length}</Text>
      </View>
      <View style={styles.stat}>
        <Text style={styles.label}>Top category</Text>
        <Text style={[styles.value, { fontSize: 22 }]}>{cfg.emoji}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  stat: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  label: { fontSize: 11, color: '#888' },
  value: { fontSize: 16, fontWeight: '600', color: '#111', marginTop: 2 },
});
