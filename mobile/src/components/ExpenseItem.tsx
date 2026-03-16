import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import type { Expense } from '../types';
import { getCategoryConfig, formatAmount, timeAgo } from '../constants/categories';

interface Props {
  expense: Expense;
  onDelete: (id: number) => void;
  isDeleting: boolean;
}

export function ExpenseItem({ expense, onDelete, isDeleting }: Props) {
  const cfg = getCategoryConfig(expense.category);

  return (
    <View style={styles.container}>
      <View style={[styles.icon, { backgroundColor: cfg.bg }]}>
        <Text style={styles.emoji}>{cfg.emoji}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.category} numberOfLines={1}>{expense.category}</Text>
          <Text style={styles.amount}>{formatAmount(expense.amount, expense.currency)}</Text>
        </View>
        <Text style={styles.desc} numberOfLines={1}>
          {expense.description}{expense.merchant ? ` · ${expense.merchant}` : ''}
        </Text>
        <Text style={styles.time}>{timeAgo(expense.created_at)}</Text>
      </View>

      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => onDelete(expense.id)}
        disabled={isDeleting}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        {isDeleting
          ? <ActivityIndicator size="small" color="#E24B4A" />
          : <Text style={styles.deleteTxt}>✕</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  emoji: { fontSize: 20 },
  body: { flex: 1, minWidth: 0 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  category: { fontSize: 13, fontWeight: '600', color: '#111', flex: 1, marginRight: 8 },
  amount: { fontSize: 14, fontWeight: '700', color: '#111' },
  desc: { fontSize: 12, color: '#666', marginTop: 2 },
  time: { fontSize: 11, color: '#aaa', marginTop: 3 },
  deleteBtn: { padding: 4, marginLeft: 6, marginTop: 2 },
  deleteTxt: { fontSize: 14, color: '#bbb' },
});
