import React from 'react';
import { Text, StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const CustomerCard = ({ item, onPress, onLongPress }: any) => {
  return (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.sub}>{item.email}</Text>
        <Text style={styles.sub}>{item.phone}</Text>
      </View>
      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={[styles.iconButton, styles.updateBtn]}
          onPress={() => onPress?.(item)}
          activeOpacity={0.7}
        >
          <Icon name="pencil" size={20} color="#bacdda" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.iconButton, styles.deleteBtn]}
          onPress={() => onLongPress?.(item)}
          activeOpacity={0.7}
        >
          <Icon name="trash-can-outline" size={22} color="#e1b8be" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CustomerCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#fff',
    marginBottom: 12,
    elevation: 3,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  sub: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  actionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
  },
  updateBtn: {
    borderWidth: 2,
    borderColor: '#bacdda',
    backgroundColor: '#fff',
    marginRight: 8,
  },
  deleteBtn: {
    borderWidth: 2,
    borderColor: '#e1b8be',
    backgroundColor: '#fff',
  },
});
