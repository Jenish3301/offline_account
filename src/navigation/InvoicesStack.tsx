import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import InvoiceListScreen from '../screens/invoices/InvoiceListScreen';
import CreateInvoiceScreen from '../screens/invoices/CreateInvoiceScreen';

const Stack = createNativeStackNavigator();

export default function InvoicesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="InvoiceList"
        component={InvoiceListScreen}
        options={{ title: 'Invoices' }}
      />

      <Stack.Screen
        name="CreateInvoice"
        component={CreateInvoiceScreen}
        options={({ route }) => ({
          title: route.params?.invoice ? 'Edit Invoice' : 'Create Invoice',
        })}
      />
    </Stack.Navigator>
  );
}
