import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import type { Expense } from '../types';
import { getCategoryConfig, formatAmount } from '../constants/categories';

interface Props {
  expense: Expense | null;
  onHide: () => void;
}

export function SuccessCard({ expense, onHide }: Props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!expense) return;
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.delay(2800),
      Animated.timing(fadeAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => onHide());
  }, [expense]);

  if (!expense) return null;

  const cfg = getCategoryConfig(expense.category);

  return (
    <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
      <Text style={styles.header}>Added successfully! {cfg.emoji}</Text>
      <View style={styles.grid}>
        <View style={styles.item}>
          <Text style={styles.label}>Amount</Text>
          <Text style={styles.value}>{formatAmount(expense.amount, expense.currency)}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Category</Text>
          <Text style={styles.value}>{expense.category}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Description</Text>
          <Text style={styles.value} numberOfLines={1}>{expense.description}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Merchant</Text>
          <Text style={styles.value}>{expense.merchant ?? '—'}</Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#EAF3DE',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 0.5,
    borderColor: '#97C459',
  },
  header: { fontSize: 13, fontWeight: '600', color: '#3B6D11', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  item: { width: '47%' },
  label: { fontSize: 11, color: '#3B6D11' },
  value: { fontSize: 13, fontWeight: '500', color: '#27500A' },
});
