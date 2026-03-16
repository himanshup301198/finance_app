import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

interface Props {
  value: string;
  onChange: (text: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

export function ExpenseInput({ value, onChange, onSubmit, loading }: Props) {
  return (
    <View style={styles.card}>
      <TextInput
        style={styles.input}
        placeholder={'e.g. "Spent 850 on lunch at Taj" or "Uber 350"'}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChange}
        multiline
        numberOfLines={2}
        textAlignVertical="top"
        returnKeyType="done"
        blurOnSubmit
        onSubmitEditing={onSubmit}
      />
      <TouchableOpacity
        style={[styles.btn, (!value.trim() || loading) && styles.btnDisabled]}
        onPress={onSubmit}
        disabled={!value.trim() || loading}
        activeOpacity={0.8}
      >
        {loading
          ? <ActivityIndicator color="#fff" size="small" />
          : <Text style={styles.btnText}>Add</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#111',
    borderWidth: 0.5,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 68,
    textAlignVertical: 'top',
    lineHeight: 20,
  },
  btn: {
    backgroundColor: '#185FA5',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 68,
    minWidth: 64,
  },
  btnDisabled: { backgroundColor: '#c0cfe0' },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
