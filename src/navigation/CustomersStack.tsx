import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CustomerListScreen from '../screens/customers/CustomerListScreen';
import CreateCustomerScreen from '../screens/customers/CreateCustomerScreen';

const Stack = createNativeStackNavigator();

export default function CustomersStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="CustomerList"
        component={CustomerListScreen}
        options={{ title: 'Customers' }}
      />

      <Stack.Screen
        name="CreateCustomer"
        component={CreateCustomerScreen}
        options={({ route }) => ({
          title: route.params?.customer ? 'Edit Customer' : 'Create Customer',
        })}
      />
    </Stack.Navigator>
  );
}
