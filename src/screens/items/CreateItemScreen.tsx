import React, { useContext, useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { AppContext } from '../../context/AppContext';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';

export default function CreateItemScreen({ route, navigation }: any) {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('AppContext is not available');
  }
  const { addItem, updateItem } = context;

  const editItem = route.params?.item;

  const [name, setName] = useState('');
  const [rate, setRate] = useState('');
  const [error, setError] = useState({ name: '', rate: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editItem) {
      setName(editItem.name);
      setRate(String(editItem.rate));
    }
  }, [editItem]);

  const handleSave = async () => {
    const trimmedName = name?.trim();
    const numericRate = Number(rate);

    let newErrors = {
      name: '',
      rate: '',
    };
    if (!trimmedName) {
      newErrors.name = 'Item name is required';
    } else if (trimmedName.length < 2) {
      newErrors.name = 'Item name must be at least 2 characters';
    }
    if (!rate || isNaN(numericRate)) {
      newErrors.rate = 'Valid rate is required';
    } else if (numericRate <= 0) {
      newErrors.rate = 'Rate must be greater than 0';
    } else if (numericRate > 10000) {
      newErrors.rate = 'Rate is too large';
    }
    if (newErrors.name || newErrors.rate) {
      setError(newErrors);
      return;
    }
    try {
      setLoading(true);
      const payload = {
        name: trimmedName,
        rate: numericRate,
      };
      if (editItem) {
        await updateItem(editItem.id, payload);
      } else {
        await addItem(payload);
      }
      navigation.goBack();
    } catch (error) {
      console.log('Save Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <AppInput
        label="Item Name"
        placeholder="Enter Item Name"
        value={name}
        onChangeText={setName}
        error={error.name}
      />

      <AppInput
        label="Rate"
        placeholder="Enter Rate"
        keyboardType="numeric"
        value={rate}
        onChangeText={setRate}
        error={error.rate}
      />

      <AppButton
        title={editItem ? 'Update Item' : 'Save Item'}
        onPress={handleSave}
        loading={loading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F8F9FB',
  },
});
