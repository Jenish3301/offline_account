import React, { useContext, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { AppContext } from '../../context/AppContext';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';

export default function CreateCustomerScreen({ route, navigation }: any) {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('AppContext is not available');
  }
  const { addCustomer, updateCustomer } = context;
  const editCustomer = route.params?.customer;

  const [name, setName] = useState(editCustomer?.name || '');
  const [email, setEmail] = useState(editCustomer?.email || '');
  const [phone, setPhone] = useState(editCustomer?.phone || '');
  const [errors, setErrors] = useState({ name: '', email: '', phone: '' });

  const handleSave = () => {
    let newErrors = {
      name: '',
      email: '',
      phone: '',
    };

    if (!name || name.trim() === '') {
      newErrors.name = 'Customer name is required!';
    } else if (name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters!';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || email.trim() === '') {
      newErrors.email = 'Email is required!';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Invalid email format!';
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phone || phone.trim() === '') {
      newErrors.phone = 'Phone is required!';
    } else if (!phoneRegex.test(phone.trim())) {
      newErrors.phone = 'Phone must be exactly 10 digits!';
    }

    if (newErrors.name || newErrors.email || newErrors.phone) {
      setErrors(newErrors);
      return;
    }
    setErrors({ name: '', email: '', phone: '' });

    const customerData = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
    };

    if (editCustomer) {
      updateCustomer(editCustomer.id, customerData);
    } else {
      addCustomer(customerData);
    }

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <AppInput
        label="Customer Name"
        placeholder="Enter Customer Name"
        value={name}
        onChangeText={setName}
        error={errors.name}
      />
      <AppInput
        label="Email"
        placeholder="Enter Email"
        value={email}
        onChangeText={setEmail}
        error={errors.email}
      />
      <AppInput
        label="Phone"
        placeholder="Enter Phone"
        value={phone}
        onChangeText={setPhone}
        error={errors.phone}
      />
      <AppButton
        title={editCustomer ? 'Update Customer' : 'Save Customer'}
        onPress={handleSave}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
