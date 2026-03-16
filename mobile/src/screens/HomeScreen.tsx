import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { ExpenseInput, ExpenseItem, SuccessCard, StatsBar } from '../components';
import { useExpenses } from '../hooks/useExpenses';
import type { Expense } from '../types';

export function HomeScreen() {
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

  useEffect(() => {
    fetchExpenses();
  }, []);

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
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F5F2"
        translucent={false}
      />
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
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#185FA5"
            colors={['#185FA5']}
          />
        }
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

            {expenses.length > 0 && (
              <Text style={styles.sectionTitle}>Recent Expenses</Text>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🧾</Text>
            <Text style={styles.emptyText}>No expenses yet</Text>
            <Text style={styles.emptySubText}>Add your first one above!</Text>
          </View>
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F5F5F2',
  },
  list: {
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 60 : 40,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 13,
    color: '#888',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 56,
  },
  emptyIcon: {
    fontSize: 44,
    marginBottom: 14,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#888',
  },
  emptySubText: {
    fontSize: 13,
    color: '#aaa',
    marginTop: 6,
  },
});
