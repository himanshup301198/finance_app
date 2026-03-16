import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { addExpense as apiAdd, getExpenses, deleteExpense as apiDelete } from '../services/api';
import type { Expense } from '../types';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchExpenses = useCallback(async () => {
    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Could not fetch expenses.');
    }
  }, []);

  const addExpense = useCallback(async (input: string): Promise<Expense | null> => {
    setLoading(true);
    try {
      const expense = await apiAdd(input.trim());
      setExpenses(prev => [expense, ...prev]);
      return expense;
    } catch (err: any) {
      Alert.alert('Could not add expense', err.message || 'Please try again.');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteExpense = useCallback((id: number) => {
    Alert.alert(
      'Delete expense?',
      'This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setDeletingId(id);
            try {
              await apiDelete(id);
              setExpenses(prev => prev.filter(e => e.id !== id));
            } catch {
              Alert.alert('Error', 'Could not delete expense.');
            } finally {
              setDeletingId(null);
            }
          },
        },
      ]
    );
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchExpenses();
    setRefreshing(false);
  }, [fetchExpenses]);

  return {
    expenses,
    loading,
    refreshing,
    deletingId,
    fetchExpenses,
    addExpense,
    deleteExpense,
    onRefresh,
  };
}
