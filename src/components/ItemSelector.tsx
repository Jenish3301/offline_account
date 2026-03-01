import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

const ItemSelector = ({ item, selectedItems, onSelect }: any) => {
  const isSelected = selectedItems.find((i: any) => i.itemId === item.id);

  return (
    <TouchableOpacity
      style={[styles.card, isSelected && { backgroundColor: '#EAF3FF' }]}
      onPress={() => onSelect(item)}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.rate}>₹ {item.rate}</Text>
    </TouchableOpacity>
  );
};

export default ItemSelector;

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
  },
  rate: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
});
