import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const EmptyState = ({ message }: { message: string }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

export default EmptyState;

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    color: '#999',
  },
});
