import React, { useCallback, useContext, useMemo, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text } from 'react-native';
import DashboardCard from '../components/DashboardCard';
import LoadingOverlay from '../components/LoadingOverlay';
import { AppContext } from '../context/AppContext';
import { formatCurrency } from '../utils/helpers';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DashboardScreen({ navigation }: any) {
  const { customers, items, invoices, loading } = useContext(AppContext);
  const [refreshing, setRefreshing] = useState(false);

  const stats = useMemo(() => {
    const totalRevenue = invoices.reduce(
      (sum: number, inv: { totalAmount: any }) =>
        sum + Number(inv.totalAmount || 0),
      0,
    );

    return {
      totalCustomers: customers.length,
      totalItems: items.length,
      totalInvoices: invoices.length,
      totalRevenue,
    };
  }, [customers, items, invoices]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  }, []);

  if (loading) {
    return <LoadingOverlay />;
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Dashboard</Text>

        <DashboardCard
          title="Total Customers"
          value={stats.totalCustomers}
          onPress={() => navigation.navigate('Customers')}
        />
        <DashboardCard
          title="Total Items"
          value={stats.totalItems}
          onPress={() => navigation.navigate('Items')}
        />
        <DashboardCard
          title="Total Invoices"
          value={stats.totalInvoices}
          onPress={() => navigation.navigate('Invoices')}
        />
        <DashboardCard
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          highlight
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F4F6F9',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
