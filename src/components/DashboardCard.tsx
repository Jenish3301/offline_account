import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const DashboardCard = ({ title, value, onPress, highlight }: any) => {
  return (
    <TouchableOpacity
      style={[styles.card, highlight && { backgroundColor: '#E8F5E9' }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardValue}>{value}</Text>
    </TouchableOpacity>
  );
};

export default DashboardCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    color: '#555',
  },
  cardValue: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 8,
  },
});
