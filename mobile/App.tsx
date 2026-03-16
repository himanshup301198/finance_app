import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  RefreshControl,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { ExpenseInput, ExpenseItem, SuccessCard, StatsBar } from './src/components';
import { useExpenses } from './src/hooks/useExpenses';
import type { Expense } from './src/types';

export default function App() {
  const [input, setInput] = useState('');
  const [successExpense, setSuccessExpense] = useState<Expense | null>(null);

  const {
    expenses,
    loading,
    refreshing,
    deletingId,
    fetchExpenses,
    addExpense,
    deleteExpense,
    onRefresh,
  } = useExpenses();

  useEffect(() => { fetchExpenses(); }, []);

  const handleAdd = async () => {
    if (!input.trim() || loading) return;
    const expense = await addExpense(input.trim());
    if (expense) {
      setSuccessExpense(expense);
      setInput('');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F2" />
      <FlatList
        data={expenses}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <ExpenseItem
            expense={item}
            onDelete={deleteExpense}
            isDeleting={deletingId === item.id}
          />
        )}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#185FA5" />}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <Text style={styles.title}>💰 AI Expense Tracker</Text>
              <Text style={styles.subtitle}>Add expenses in plain English</Text>
            </View>

            <ExpenseInput
              value={input}
              onChange={setInput}
              onSubmit={handleAdd}
              loading={loading}
            />

            <SuccessCard
              expense={successExpense}
              onHide={() => setSuccessExpense(null)}
            />

            <StatsBar expenses={expenses} />

            <Text style={styles.sectionTitle}>Recent Expenses</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🧾</Text>
            <Text style={styles.emptyText}>No expenses yet.</Text>
            <Text style={styles.emptySubText}>Add your first one above!</Text>
          </View>
        }
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F5F2' },
  list: { padding: 16, paddingBottom: 60 },
  header: { alignItems: 'center', paddingVertical: 20 },
  title: { fontSize: 22, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 13, color: '#888', marginTop: 4 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  empty: { alignItems: 'center', paddingVertical: 48 },
  emptyIcon: { fontSize: 40, marginBottom: 12 },
  emptyText: { fontSize: 15, color: '#888' },
  emptySubText: { fontSize: 13, color: '#aaa', marginTop: 4 },
});
