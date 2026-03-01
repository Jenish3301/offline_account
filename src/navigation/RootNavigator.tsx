import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomersStack from './CustomersStack';
import ItemsStack from './ItemsStack';
import InvoicesStack from './InvoicesStack';
import DashboardScreen from '../screens/DashboardScreen';

const Tab = createBottomTabNavigator();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#1976D2',
          tabBarInactiveTintColor: '#999',
          tabBarStyle: {
            height: 65,
            paddingBottom: 8,
            paddingTop: 5,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
          tabBarIcon: ({ color, size }) => {
            let iconName: string = '';

            if (route.name === 'Dashboard') {
              iconName = 'view-dashboard-outline';
            } else if (route.name === 'Customers') {
              iconName = 'account-group-outline';
            } else if (route.name === 'Items') {
              iconName = 'package-variant-closed';
            } else if (route.name === 'Invoices') {
              iconName = 'file-document-outline';
            }

            return <Icon name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Customers" component={CustomersStack} />
        <Tab.Screen name="Items" component={ItemsStack} />
        <Tab.Screen name="Invoices" component={InvoicesStack} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
