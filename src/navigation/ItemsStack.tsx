import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ItemListScreen from '../screens/items/ItemListScreen';
import CreateItemScreen from '../screens/items/CreateItemScreen';

const Stack = createNativeStackNavigator();

export default function ItemsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ItemList"
        component={ItemListScreen}
        options={{ title: 'Items' }}
      />

      <Stack.Screen
        name="CreateItem"
        component={CreateItemScreen}
        options={({ route }) => ({
          title: route.params?.item ? 'Edit Item' : 'Create Item',
        })}
      />
    </Stack.Navigator>
  );
}
